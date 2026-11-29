import type { SearchEngineToOpenType } from "@/features/logic-runner/parsers/openers/types";

// search type icon glyph on soft green circle - yellow kept dark (gold) to stay readable
export const COLOR_BY_SEARCH_TYPE: Record<SearchEngineToOpenType, string> = {
  "search-text": "#b88a00",
  "search-image": "#e02985",
  "search-location": "#1b78bb",
  "ask-chatbot": "#7d33cc",
};
