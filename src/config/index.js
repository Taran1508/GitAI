export const CONFIG = {
  // RAG Settings
  CHUNK_SIZE: 600,
  CHUNK_OVERLAP: 100,
  TOP_K: 5,
  MAX_CHUNKS_PER_FILE: 2,
  
  // Limits
  MAX_TOTAL_FILES: 1000,
  MAX_FILE_SIZE: 200 * 1024, // 200KB
  MAX_CONTEXT_TOKENS: 4000,
  
  // Models
  OLLAMA_MODEL: 'llama3',
  OLLAMA_EMBEDDING_MODEL: 'nomic-embed-text',
  OLLAMA_BASE_URL: 'http://localhost:11434',
  
  // Filtering
  INCLUDED_EXTENSIONS: [
    '.js', '.ts', '.py', '.md', '.json',
    '.java', '.go', '.rs', '.cpp', '.c', '.cs'
  ],
  EXCLUDED_DIRS: ['node_modules', 'dist', 'build', '.git'],
  EXCLUDED_FILES: ['package-lock.json', 'yarn.lock'],
  BINARY_EXTENSIONS: ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico']
};
