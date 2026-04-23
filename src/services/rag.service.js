import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
import { MemoryVectorStore } from 'langchain/vectorstores/memory';
import { OllamaEmbeddings } from '@langchain/community/embeddings/ollama';
import { Document } from 'langchain/document';
import { CONFIG } from '../config/index.js';

const { CHUNK_SIZE, CHUNK_OVERLAP, OLLAMA_EMBEDDING_MODEL, OLLAMA_BASE_URL, MAX_CHUNKS_PER_FILE } = CONFIG;

/**
 * RAG Service
 * Handles document chunking, embedding, and retrieval.
 */

/**
 * Builds an in-memory vector store from a list of files.
 * @param {Array} files - List of { filePath, content }
 * @returns {Promise<MemoryVectorStore>}
 */
export const buildVectorStore = async (files) => {
  const embeddings = new OllamaEmbeddings({
    model: OLLAMA_EMBEDDING_MODEL,
    baseUrl: OLLAMA_BASE_URL,
  });

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: CHUNK_SIZE,
    chunkOverlap: CHUNK_OVERLAP,
  });

  const startTime = Date.now();
  console.log('Building embeddings...');

  const docs = [];
  for (const file of files) {
    // Attach metadata BEFORE splitting
    const doc = new Document({
      pageContent: file.content,
      metadata: { filePath: file.filePath },
    });
    
    const splitDocs = await splitter.splitDocuments([doc]);
    docs.push(...splitDocs);
  }

  const vectorStore = await MemoryVectorStore.fromDocuments(docs, embeddings);
  
  const duration = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log(`Vector store built with ${docs.length} chunks in ${duration}s.`);

  return vectorStore;
};

/**
 * Retrieves relevant context chunks for a query.
 * Implements diversity rules: Max 2 chunks per file, prioritize top-ranked.
 * @param {string} query - User query.
 * @param {MemoryVectorStore} vectorStore - The vector store.
 * @param {number} k - Number of chunks to retrieve.
 * @returns {Promise<string>} - Formatted context string.
 */
export const retrieveContext = async (query, vectorStore, k = CONFIG.TOP_K) => {
  // Retrieve more chunks than needed to apply diversity filtering
  const results = await vectorStore.similaritySearch(query, k * 2);
  
  const refinedResults = [];
  const fileCounts = {};
  const topFilesPreserved = new Set();

  // 1. Prioritization: Ensure at least 1 chunk per top-ranked file is preserved
  for (const doc of results) {
    const filePath = doc.metadata.filePath;
    if (!topFilesPreserved.has(filePath)) {
      refinedResults.push(doc);
      fileCounts[filePath] = 1;
      topFilesPreserved.add(filePath);
    }
    if (refinedResults.length >= k) break;
  }

  // 2. Constraint: Fill remaining slots while respecting max 2 chunks per file
  if (refinedResults.length < k) {
    for (const doc of results) {
      const filePath = doc.metadata.filePath;
      
      if (refinedResults.some(r => r === doc)) continue;

      if ((fileCounts[filePath] || 0) < CONFIG.MAX_CHUNKS_PER_FILE) {
        refinedResults.push(doc);
        fileCounts[filePath] = (fileCounts[filePath] || 0) + 1;
      }
      
      if (refinedResults.length >= k) break;
    }
  }

  // 3. Format into a context string

  if (refinedResults.length === 0) {
    return "";
  }

  return refinedResults
  .map(d => `[${d.metadata.filePath}]\n${d.pageContent.slice(0, 800)}`)
  .join('\n\n');
};
