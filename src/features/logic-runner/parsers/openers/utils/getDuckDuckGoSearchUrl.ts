export const getDuckDuckGoSearchUrl = (phrase: string) =>
  `https://duckduckgo.com/?${phrase ? `q=${phrase}` : ""}`;
