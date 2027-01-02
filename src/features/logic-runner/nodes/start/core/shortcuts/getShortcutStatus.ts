import { escapeRegExp } from "lodash";

import { ShoukaiShortcut } from "@/features/logic/nodes/type/schema";

import { getSearchUrlFromSearchEngine } from "@/features/logic-runner/parsers/openers/actions/getSearchUrlFromSearchEngine";

type Response =
  | {
      isActive: true;
      phraseToUse: string;
      getPhrase: (phrase: string) => string;
      getSearchUrl: (phrase: string) => string;
    }
  | {
      isActive: false;
    };

// Lower cased, so the phrase can be typed in any case
// Longest first, so "google" wins over "g" when space is not required
const getTriggers = (shortcut: ShoukaiShortcut) =>
  shortcut.triggers
    .filter(Boolean)
    .map((trigger) => trigger.toLowerCase())
    .sort((a, b) => b.length - a.length);

const getPhraseWithoutTrigger = (
  searchPhrase: string,
  shortcut: ShoukaiShortcut,
): string | undefined => {
  const { place, shouldRequireSpace } = shortcut.detectionStrategy;
  const words = searchPhrase.trim().split(/\s+/);
  const phrase = words.join(" ");
  // Only for matching, returned phrase keeps its case
  const lowerPhrase = phrase.toLowerCase();
  const triggers = getTriggers(shortcut);

  if (place === "all" && shouldRequireSpace) {
    const triggerIndex = words.findIndex((word) =>
      triggers.includes(word.toLowerCase()),
    );

    return triggerIndex === -1
      ? undefined
      : words.filter((_, index) => index !== triggerIndex).join(" ");
  }

  if (place === "all") {
    // Glued trigger matches anywhere: start, end or inside the phrase
    const match = triggers
      .map((trigger) => ({
        trigger,
        // Index in the original phrase, lower casing can change its length
        index: phrase.search(new RegExp(escapeRegExp(trigger), "i")),
      }))
      .find(({ index }) => index !== -1);

    if (!match) {
      return undefined;
    }

    const before = phrase.slice(0, match.index);
    const after = phrase.slice(match.index + match.trigger.length);

    return `${before}${after}`.replace(/\s+/g, " ").trim();
  }

  const space = shouldRequireSpace ? " " : "";

  if (place !== "end") {
    const trigger = triggers.find((trigger) =>
      lowerPhrase.startsWith(`${trigger}${space}`),
    );
    const phraseToUse = trigger && phrase.slice(trigger.length).trim();

    if (phraseToUse) {
      return phraseToUse;
    }
  }

  if (place !== "start") {
    const trigger = triggers.find((trigger) =>
      lowerPhrase.endsWith(`${space}${trigger}`),
    );
    const phraseToUse = trigger && phrase.slice(0, -trigger.length).trim();

    if (phraseToUse) {
      return phraseToUse;
    }
  }

  return undefined;
};

export const getShortcutStatus = (
  searchPhrase: string,
  shortcut: ShoukaiShortcut,
): Response => {
  // Trigger alone still activates the shortcut, just with an empty phrase
  const isExactTrigger = getTriggers(shortcut).includes(
    searchPhrase.trim().toLowerCase(),
  );
  const phraseToUse = isExactTrigger
    ? ""
    : getPhraseWithoutTrigger(searchPhrase, shortcut);

  if (phraseToUse === undefined) {
    return { isActive: false };
  }

  const { getPhrase, getSearchUrl } = getSearchUrlFromSearchEngine({
    searchEngineToOpen: shortcut,
    phrase: shortcut.phrase,
  });

  return { isActive: true, phraseToUse, getPhrase, getSearchUrl };
};
