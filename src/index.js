import inquirer from 'inquirer';
import dotenv from 'dotenv';
import { parseRepoUrl, fetchRepoFiles } from './services/repo.service.js';
import { buildVectorStore } from './services/rag.service.js';
import { askQuestion } from './services/qa.service.js';

dotenv.config();

/**
 * GitAI CLI Entry Point
 */
async function main() {
  console.log('\n🚀 Welcome to GitAI - Your AI Repository Assistant\n');

  try {
    // 1. Get Repository URL
    const { repoUrl } = await inquirer.prompt([
      {
        type: 'input',
        name: 'repoUrl',
        message: 'Enter the GitHub repository URL:',
        validate: (input) => input.includes('github.com') || 'Please enter a valid GitHub URL',
      },
    ]);

    const { owner, repo } = parseRepoUrl(repoUrl);

    // 2. Fetch Repository
    console.log(`\n📂 Fetching repository: ${owner}/${repo}...`);
    const files = await fetchRepoFiles(owner, repo);

    if (files.length === 0) {
      console.error('❌ No relevant files found in the repository. Exiting.');
      return;
    }

    // 3. Process & Build Vector Store
    console.log(`\n⚙️  Processing ${files.length} files...`);
    const vectorStore = await buildVectorStore(files);

    console.log('\n✅ Ready for questions! (Type "exit" to quit)');

    // 4. Interactive Loop
    let keepRunning = true;
    while (keepRunning) {
      const { question } = await inquirer.prompt([
        {
          type: 'input',
          name: 'question',
          message: '\nAsk a question about the repo:',
        },
      ]);

      if (question.toLowerCase() === 'exit' || question.toLowerCase() === 'quit') {
        keepRunning = false;
        console.log('\n👋 Goodbye!\n');
        break;
      }

      try {
        console.log('\n🤖 Thinking...');
        const answer = await askQuestion(question, vectorStore);
        console.log(`\n📝 Answer:\n${answer}\n`);
        console.log('-----------------------------------');
      } catch (err) {
        console.error(`\n❌ Error: ${err.message}`);
      }
    }
  } catch (error) {
    console.error(`\n❌ Fatal Error: ${error.message}`);
    process.exit(1);
  }
}

main();
