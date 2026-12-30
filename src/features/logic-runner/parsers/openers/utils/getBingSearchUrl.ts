export const getBingSearchUrl = (phrase: string) =>
  `https://www.bing.com/search?${phrase ? `q=${phrase}` : ""}`;
