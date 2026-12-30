export const getClaudeSearchUrl = (phrase: string) =>
  `https://claude.ai/new?${phrase ? `q=${phrase}` : ""}`;
