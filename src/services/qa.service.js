import { ChatOllama } from '@langchain/ollama';
import { PromptTemplate } from '@langchain/core/prompts';
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from '@langchain/core/output_parsers';
import { CONFIG } from '../config/index.js';
import { BASE_SYSTEM_PROMPT } from '../config/prompt.js';
import { START_PROMPT, SUMMARY_PROMPT } from '../config/prompts.special.js';
import { retrieveContext } from './rag.service.js';

const { OLLAMA_MODEL, OLLAMA_BASE_URL, MAX_CONTEXT_TOKENS } = CONFIG;

/**
 * QA Service
 * Handles prompt routing, context formatting, and LLM query execution.
 */

/**
 * Truncates context to fit within token limits.
 * @param {string} context - The formatted context.
 * @returns {string}
 */
const truncateContext = (context) => {
  // Rough estimate: 1 token ~= 4 characters for code-heavy text
  const charLimit = MAX_CONTEXT_TOKENS * 4;
  if (context.length > charLimit) {
    console.warn(`Context exceeds token limit. Truncating...`);
    return context.substring(0, charLimit);
  }
  return context;
};

/**
 * Detects the appropriate prompt template based on query keywords.
 * @param {string} query - User query.
 * @returns {string} - The chosen prompt template string.
 */
const routePrompt = (query) => {
  const normalized = query.toLowerCase();
  
  if (['start', 'begin', 'onboard'].some(k => normalized.includes(k))) {
    return START_PROMPT;
  }
  
  if (['explain', 'overview', 'summary'].some(k => normalized.includes(k))) {
    return SUMMARY_PROMPT;
  }
  
  return BASE_SYSTEM_PROMPT;
};

/**
 * Processes a user question and returns an AI-generated answer.
 * @param {string} question - The user question.
 * @param {MemoryVectorStore} vectorStore - The vector store.
 * @returns {Promise<string>}
 */
export const askQuestion = async (question, vectorStore) => {
  const startTime = Date.now();
  
  // 1. Retrieve Context
  const formattedContext = await retrieveContext(question, vectorStore);
  
  // 2. No-Context Fallback
  if (!formattedContext || formattedContext.trim() === "") {
    return "I could not find this in the repository.";
  }
  
  // 3. Truncate Context
  const context = truncateContext(formattedContext);
  
  // 4. Route Prompt
  const templateStr = routePrompt(question);
  
  // 5. Build LCEL Chain (LangChain Expression Language)
  const model = new ChatOllama({
    model: OLLAMA_MODEL,
    baseUrl: OLLAMA_BASE_URL,
  });
  
  const prompt = PromptTemplate.fromTemplate(templateStr);
  const parser = new StringOutputParser();
  
  const chain = RunnableSequence.from([
    {
      context: () => context,
      question: () => question,
    },
    prompt,
    model,
    parser,
  ]);
  
  // 6. Execute Chain
  const result = await chain.invoke({});
  
  const duration = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log(`Query processed in ${duration}s.`);
  
  return result;
};
