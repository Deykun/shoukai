import { describe, expect, it } from "vitest";
import {
  getBingSearchUrl,
  getDuckDuckGoSearchUrl,
  getGoogleImagesSearchUrl,
  getGoogleMapsSearchUrl,
  getGoogleSearchUrl,
  getSearchUrlGetterBySearchEngine,
  getYandexSearchUrl,
} from "./search";

describe("search urls", () => {
  it("builds url with phrase", () => {
    expect(getBingSearchUrl("cats")).toBe("https://www.bing.com/search?q=cats");
    expect(getDuckDuckGoSearchUrl("cats")).toBe(
      "https://duckduckgo.com/?q=cats",
    );
    expect(getGoogleSearchUrl("cats")).toBe(
      "https://www.google.com/search?q=cats",
    );
    expect(getGoogleImagesSearchUrl("cats")).toBe(
      "https://www.google.com/search?q=cats&tbm=isch",
    );
    expect(getGoogleMapsSearchUrl("warsaw")).toBe(
      "https://www.google.com/maps/search/warsaw",
    );
    expect(getYandexSearchUrl("cats")).toBe(
      "https://yandex.com/search/?text=cats",
    );
  });

  it("encodes phrase", () => {
    expect(getGoogleSearchUrl("black cats")).toBe(
      "https://www.google.com/search?q=black%20cats",
    );
  });

  it("skips query param for empty phrase but keeps ?", () => {
    expect(getBingSearchUrl("")).toBe("https://www.bing.com/search?");
    expect(getDuckDuckGoSearchUrl("")).toBe("https://duckduckgo.com/?");
    expect(getGoogleSearchUrl("")).toBe("https://www.google.com/search?");
    expect(getGoogleImagesSearchUrl("")).toBe(
      "https://www.google.com/search?tbm=isch",
    );
    expect(getYandexSearchUrl("")).toBe("https://yandex.com/search/?");
  });

  it("appends shoukaiKey", () => {
    expect(getGoogleSearchUrl("cats", "abc")).toBe(
      "https://www.google.com/search?q=cats&shoukaiKey=abc",
    );
    expect(getGoogleImagesSearchUrl("cats", "abc")).toBe(
      "https://www.google.com/search?q=cats&tbm=isch&shoukaiKey=abc",
    );
  });
});

describe("getSearchUrlGetterBySearchEngine", () => {
  it("returns getter for engine", () => {
    expect(getSearchUrlGetterBySearchEngine("bing")).toBe(getBingSearchUrl);
    expect(getSearchUrlGetterBySearchEngine("duckduckgo")).toBe(
      getDuckDuckGoSearchUrl,
    );
    expect(getSearchUrlGetterBySearchEngine("google")).toBe(getGoogleSearchUrl);
    expect(getSearchUrlGetterBySearchEngine("yandex")).toBe(getYandexSearchUrl);
  });

  it("falls back to google for default", () => {
    expect(getSearchUrlGetterBySearchEngine("default")).toBe(
      getGoogleSearchUrl,
    );
  });
});
