export const getChatGPTSearchUrl = (phrase: string) =>
  `https://chatgpt.com/?${phrase ? `q=${phrase}` : ""}`;
