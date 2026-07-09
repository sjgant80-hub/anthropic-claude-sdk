/**
 * anthropic-claude-sdk TypeScript declarations
 */
export interface AnthropicClaudeOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class AnthropicClaude {
  constructor(options?: AnthropicClaudeOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default AnthropicClaude;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
