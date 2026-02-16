export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  content?: string;
}

export interface RAGContext {
  context: string;
  sources: Array<{ title: string; url: string }>;
}
