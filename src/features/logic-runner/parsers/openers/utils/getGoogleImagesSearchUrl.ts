export const getGoogleImagesSearchUrl = (phrase: string) =>
  `https://www.google.com/search?${phrase ? `q=${phrase}&` : ""}tbm=isch`;
