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

const getPhraseWithoutTrigger = (
  searchPhrase: string,
  shortcut: ShoukaiShortcut,
): string | undefined => {
  const { place, shouldRequireSpace } = shortcut.detectionStrategy;
  const words = searchPhrase.trim().split(/\s+/);
  const phrase = words.join(" ");
  // Longest first, so "google" wins over "g" when space is not required
  const triggers = shortcut.triggers
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  if (place === "middle" && shouldRequireSpace) {
    const triggerIndex = words.findIndex(
      (word, index) =>
        index > 0 && index < words.length - 1 && triggers.includes(word),
    );

    return triggerIndex === -1
      ? undefined
      : words.filter((_, index) => index !== triggerIndex).join(" ");
  }

  if (place === "middle") {
    // Glued trigger still needs text on both sides, otherwise it is start/end
    const match = triggers
      .map((trigger) => ({ trigger, index: phrase.indexOf(trigger, 1) }))
      .find(
        ({ trigger, index }) =>
          index !== -1 && index + trigger.length < phrase.length,
      );

    if (!match) {
      return undefined;
    }

    const before = phrase.slice(0, match.index);
    const after = phrase.slice(match.index + match.trigger.length);

    return `${before}${after}`.replace(/\s+/g, " ");
  }

  const space = shouldRequireSpace ? " " : "";

  if (place !== "end") {
    const trigger = triggers.find((trigger) =>
      phrase.startsWith(`${trigger}${space}`),
    );
    const phraseToUse = trigger && phrase.slice(trigger.length).trim();

    if (phraseToUse) {
      return phraseToUse;
    }
  }

  if (place !== "start") {
    const trigger = triggers.find((trigger) =>
      phrase.endsWith(`${space}${trigger}`),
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
  const isExactTrigger = shortcut.triggers
    .filter(Boolean)
    .includes(searchPhrase.trim());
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
