import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Repository Ingestion Service
 * Responsible for fetching and filtering files from a GitHub repository.
 */

import { CONFIG } from '../config/index.js';

/**
 * Repository Ingestion Service
 * Responsible for fetching and filtering files from a GitHub repository.
 */

// Configuration constants from CONFIG
const { 
  MAX_TOTAL_FILES, 
  MAX_FILE_SIZE, 
  INCLUDED_EXTENSIONS, 
  EXCLUDED_DIRS, 
  EXCLUDED_FILES, 
  BINARY_EXTENSIONS 
} = CONFIG;

/**
 * Validates and parses a GitHub repository URL.
 * @param {string} url - The GitHub repository URL.
 * @returns {Object} - { owner, repo }
 */
export const parseRepoUrl = (url) => {
  try {
    const regex = /github\.com\/([^/]+)\/([^/]+)/;
    const match = url.match(regex);
    if (!match) throw new Error('Invalid GitHub URL format');
    
    const owner = match[1];
    const repo = match[2].replace('.git', '');
    
    return { owner, repo };
  } catch (error) {
    throw new Error(`URL Parsing Error: ${error.message}`);
  }
};

/**
 * Recursively fetches all files from a repository.
 * @param {string} owner - Repository owner.
 * @param {string} repo - Repository name.
 * @returns {Promise<Array>} - List of file objects { filePath, content }
 */
export const fetchRepoFiles = async (owner, repo) => {
  const token = process.env.GITHUB_TOKEN;
  const headers = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'GitAI-Assistant',
  };

  if (token) {
    headers.Authorization = `token ${token}`;
  } else {
    console.warn('WARNING: GITHUB_TOKEN not found in .env. API rate limits will be strictly applied.');
  }

  let filesDiscovered = 0;
  let filesFiltered = 0;
  let filesSkipped = 0;
  const result = [];

  const fetchContents = async (path = '') => {
    if (result.length >= MAX_TOTAL_FILES) return;

    try {
      const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
      const response = await axios.get(url, { headers });

      const items = Array.isArray(response.data) ? response.data : [response.data];

      for (const item of items) {
        if (result.length >= MAX_TOTAL_FILES) break;

        if (item.type === 'dir') {
          if (EXCLUDED_DIRS.includes(item.name)) continue;
          await fetchContents(item.path);
        } else if (item.type === 'file') {
          filesDiscovered++;

          // 1. Extension Filtering
          const isIncluded = INCLUDED_EXTENSIONS.some(ext => item.name.endsWith(ext));
          const isBinary = BINARY_EXTENSIONS.some(ext => item.name.endsWith(ext));
          const isExcludedFile = EXCLUDED_FILES.includes(item.name);
          const isMinified = item.name.includes('.min.');

          if (!isIncluded || isBinary || isExcludedFile || isMinified) {
            filesSkipped++;
            continue;
          }

          // 2. Size Guard
          if (item.size > MAX_FILE_SIZE) {
            console.log(`Skipping large file: ${item.path} (${(item.size / 1024).toFixed(2)} KB)`);
            filesSkipped++;
            continue;
          }

          // 3. Fetch File Content
          try {
            const fileResponse = await axios.get(item.download_url);
            const content = typeof fileResponse.data === 'object' 
              ? JSON.stringify(fileResponse.data, null, 2) 
              : fileResponse.data;

            result.push({
              filePath: item.path,
              content: content.toString(),
            });
            filesFiltered++;
          } catch (fileError) {
            console.error(`Failed to fetch file content: ${item.path}`, fileError.message);
            filesSkipped++;
          }
        }
      }
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('GitHub API Rate Limit Exceeded. Please provide a GITHUB_TOKEN or wait.');
      }
      if (error.response?.status === 404) {
        throw new Error(`Repository or path not found: ${owner}/${repo}/${path}`);
      }
      console.error(`Error fetching path ${path}:`, error.message);
    }
  };

  await fetchContents();

  // Mandatory Logging
  console.log('--- Ingestion Summary ---');
  console.log(`Total files discovered: ${filesDiscovered}`);
  console.log(`Total files after filtering: ${filesFiltered}`);
  console.log(`Skipped files count: ${filesSkipped}`);
  
  if (result.length >= MAX_TOTAL_FILES) {
    console.warn(`NOTICE: Repository limit of ${MAX_TOTAL_FILES} files reached. Ingestion truncated.`);
  }

  return result;
};
