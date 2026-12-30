export const getGoogleSearchUrl = (phrase: string) =>
  `https://www.google.com/search?${phrase ? `q=${phrase}` : ""}`;
