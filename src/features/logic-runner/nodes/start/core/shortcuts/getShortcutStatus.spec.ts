import { describe, expect, it } from "vitest";
import { ShoukaiShortcut } from "@/features/logic/nodes/type/schema";
import { getShortcutStatus } from "./getShortcutStatus";

const shortcut: ShoukaiShortcut = {
  id: "1",
  name: "Google",
  triggers: ["g"],
  phrase: "",
  detectionStrategy: { place: "both", shouldRequireSpace: true },
  type: "search-text",
  searchEngine: "google",
};

describe("getShortcutStatus", () => {
  it("activates when trigger is the first word", () => {
    expect(getShortcutStatus("g example", shortcut)).toMatchObject({
      isActive: true,
      phraseToUse: "example",
    });
  });

  it("activates when trigger is the last word", () => {
    expect(getShortcutStatus("example g", shortcut)).toMatchObject({
      isActive: true,
      phraseToUse: "example",
    });
  });

  it("activates with an empty phrase for trigger alone", () => {
    expect(getShortcutStatus("g", shortcut)).toMatchObject({
      isActive: true,
      phraseToUse: "",
    });
    expect(getShortcutStatus(" g ", shortcut)).toMatchObject({
      isActive: true,
      phraseToUse: "",
    });
  });

  it("does not activate when trigger is in the middle or glued to a word", () => {
    expect(getShortcutStatus("an g example", shortcut).isActive).toBe(false);
    expect(getShortcutStatus("gexample", shortcut).isActive).toBe(false);
  });

  it("ignores case of the typed trigger and keeps case of the phrase", () => {
    expect(getShortcutStatus("G Example", shortcut)).toMatchObject({
      isActive: true,
      phraseToUse: "Example",
    });
    expect(getShortcutStatus("Example G", shortcut)).toMatchObject({
      isActive: true,
      phraseToUse: "Example",
    });
    expect(getShortcutStatus("G", shortcut)).toMatchObject({
      isActive: true,
      phraseToUse: "",
    });
  });

  it("matches triggers saved in upper case", () => {
    const upper: ShoukaiShortcut = { ...shortcut, triggers: ["Google"] };

    expect(getShortcutStatus("google Example", upper)).toMatchObject({
      isActive: true,
      phraseToUse: "Example",
    });
    expect(getShortcutStatus("GOOGLE", upper)).toMatchObject({
      isActive: true,
      phraseToUse: "",
    });
  });

  describe("detectionStrategy", () => {
    const withStrategy = (
      detectionStrategy: ShoukaiShortcut["detectionStrategy"],
      triggers = ["g"],
    ): ShoukaiShortcut => ({ ...shortcut, triggers, detectionStrategy });

    it("start: ignores trigger at the end", () => {
      const start = withStrategy({ place: "start", shouldRequireSpace: true });

      expect(getShortcutStatus("g example", start)).toMatchObject({
        isActive: true,
        phraseToUse: "example",
      });
      expect(getShortcutStatus("example g", start).isActive).toBe(false);
    });

    it("end: ignores trigger at the start", () => {
      const end = withStrategy({ place: "end", shouldRequireSpace: true });

      expect(getShortcutStatus("example g", end)).toMatchObject({
        isActive: true,
        phraseToUse: "example",
      });
      expect(getShortcutStatus("g example", end).isActive).toBe(false);
    });

    it("no space required: matches trigger glued to the phrase", () => {
      const start = withStrategy({ place: "start", shouldRequireSpace: false });
      const end = withStrategy({ place: "end", shouldRequireSpace: false }, [
        "?",
      ]);
      const both = withStrategy({ place: "both", shouldRequireSpace: false });

      expect(getShortcutStatus("gexample", start)).toMatchObject({
        isActive: true,
        phraseToUse: "example",
      });
      expect(getShortcutStatus("g example", start)).toMatchObject({
        isActive: true,
        phraseToUse: "example",
      });
      expect(getShortcutStatus("exampleg", start).isActive).toBe(false);

      expect(getShortcutStatus("what is this?", end)).toMatchObject({
        isActive: true,
        phraseToUse: "what is this",
      });
      expect(getShortcutStatus("?what is this", end).isActive).toBe(false);

      expect(getShortcutStatus("exampleg", both)).toMatchObject({
        isActive: true,
        phraseToUse: "example",
      });
      expect(getShortcutStatus("g", both)).toMatchObject({
        isActive: true,
        phraseToUse: "",
      });
    });

    it("no space required: prefers the longest trigger and skips empty ones", () => {
      const start = withStrategy(
        { place: "start", shouldRequireSpace: false },
        ["", "g", "google"],
      );

      expect(getShortcutStatus("google cats", start)).toMatchObject({
        isActive: true,
        phraseToUse: "cats",
      });
      expect(getShortcutStatus("cats", start).isActive).toBe(false);
    });

    it("all: matches a trigger word anywhere in the phrase", () => {
      const all = withStrategy({ place: "all", shouldRequireSpace: true });

      expect(getShortcutStatus("an g example", all)).toMatchObject({
        isActive: true,
        phraseToUse: "an example",
      });
      expect(getShortcutStatus("g example", all)).toMatchObject({
        isActive: true,
        phraseToUse: "example",
      });
      expect(getShortcutStatus("example g", all)).toMatchObject({
        isActive: true,
        phraseToUse: "example",
      });
      expect(getShortcutStatus("An G Example", all)).toMatchObject({
        isActive: true,
        phraseToUse: "An Example",
      });
      expect(getShortcutStatus("angexample", all).isActive).toBe(false);
      expect(getShortcutStatus("gexample", all).isActive).toBe(false);
    });

    it("all, no space required: matches trigger glued anywhere in the phrase", () => {
      const all = withStrategy({ place: "all", shouldRequireSpace: false }, [
        "site:",
      ]);

      expect(getShortcutStatus("site:example.com", all)).toMatchObject({
        isActive: true,
        phraseToUse: "example.com",
      });
      expect(getShortcutStatus("site:example.com phrase", all)).toMatchObject({
        isActive: true,
        phraseToUse: "example.com phrase",
      });
      expect(getShortcutStatus("site: example.com", all)).toMatchObject({
        isActive: true,
        phraseToUse: "example.com",
      });
      expect(
        getShortcutStatus("something site:example.com", all),
      ).toMatchObject({ isActive: true, phraseToUse: "something example.com" });
      expect(
        getShortcutStatus("something site: example.com", all),
      ).toMatchObject({
        isActive: true,
        phraseToUse: "something example.com",
      });
      expect(
        getShortcutStatus("something site:example.com more", all),
      ).toMatchObject({
        isActive: true,
        phraseToUse: "something example.com more",
      });
      expect(getShortcutStatus("something site:", all)).toMatchObject({
        isActive: true,
        phraseToUse: "something",
      });
      expect(getShortcutStatus("SITE:Example.com Phrase", all)).toMatchObject({
        isActive: true,
        phraseToUse: "Example.com Phrase",
      });
      // Lower cased "İ" is longer, the cut still has to be in the right place
      expect(getShortcutStatus("İi Site:Example.com", all)).toMatchObject({
        isActive: true,
        phraseToUse: "İi Example.com",
      });
      expect(getShortcutStatus("something example.com", all).isActive).toBe(
        false,
      );
    });
  });

  it("returns getSearchUrl using {{phrase}} from shortcut", () => {
    const status = getShortcutStatus("g example", {
      ...shortcut,
      phrase: "{{phrase}} wikipedia",
    });

    expect(status.isActive && status.getSearchUrl(status.phraseToUse)).toBe(
      "https://www.google.com/search?q=example wikipedia",
    );
  });
});
