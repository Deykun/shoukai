export const getYandexSearchUrl = (phrase: string) =>
  `https://yandex.com/search/?${phrase ? `text=${phrase}` : ""}`;
