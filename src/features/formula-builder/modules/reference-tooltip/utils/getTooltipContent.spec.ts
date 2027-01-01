import { describe, expect, it } from "vitest";
import { ReferenceConfig } from "@/features/logic/constants";
import { getTooltipContent } from "./getTooltipContent";

const references: ReferenceConfig[] = [
  {
    value: "{{phrase}}",
    label: "Phrase",
    description: "Search phrase",
    type: "string",
  },
  { value: "{{count}}", label: "Count", type: "number" },
];

describe("getTooltipContent", () => {
  it("should use label as title and config description for known reference", () => {
    expect(getTooltipContent({ reference: "{{phrase}}", references })).toEqual({
      title: "Phrase",
      description: "Search phrase",
      reference: "{{phrase}}",
    });
  });

  it("should not have description when config has none", () => {
    expect(getTooltipContent({ reference: "{{count}}", references })).toEqual({
      title: "Count",
      description: undefined,
      reference: "{{count}}",
    });
  });

  it("should find config for reference with modifiers", () => {
    expect(
      getTooltipContent({ reference: "{{phrase|raw}}", references }),
    ).toEqual({
      title: "Phrase",
      description: "Search phrase",
      reference: "{{phrase|raw}}",
    });
  });

  it("should use reference as title without description for unknown reference", () => {
    expect(getTooltipContent({ reference: "{{unknown}}", references })).toEqual(
      {
        title: "{{unknown}}",
        description: undefined,
        reference: "{{unknown}}",
      },
    );
  });
});
