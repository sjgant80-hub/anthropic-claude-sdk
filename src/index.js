/**
 * anthropic-claude-sdk · sovereign wrapper for Anthropic Claude
 * AI/LLM
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://docs.anthropic.com/en/api/getting-started
 * Homepage: https://anthropic.com
 */

export class AnthropicClaude {
  constructor({ apiKey, baseURL = 'https://anthropic.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      'Authorization': apiKey ? 'Bearer ' + apiKey : '',
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://docs.anthropic.com/en/api/getting-started. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('anthropic-claude ' + res.status);
    return res.json();
  }
}

export default AnthropicClaude;

// Metadata
export const meta = {
  "name": "Anthropic Claude",
  "category": "AI/LLM",
  "homepage": "https://anthropic.com",
  "docs_url": "https://docs.anthropic.com/en/api/getting-started",
  "endpoints_count": 0
};
