import { describe, expect, it } from "vitest";
import { getTooltipTargetAtPoint } from "./getTooltipTargetAtPoint";

const rect = (left: number, top: number, width: number, height: number) => ({
  left,
  top,
  width,
  height,
  right: left + width,
  bottom: top + height,
});

const container = {
  querySelectorAll: () => [
    {
      getAttribute: () => "{{phrase}}",
      // Wrapped: end of line 1 + start of line 2
      getClientRects: () => [rect(150, 0, 50, 20), rect(0, 20, 30, 20)],
    },
  ],
  getBoundingClientRect: () => rect(0, 0, 200, 40),
} as unknown as HTMLElement;

describe("getTooltipTargetAtPoint", () => {
  it("should hit the second line of wrapped reference", () => {
    expect(getTooltipTargetAtPoint(container, 10, 30)).toMatchObject({
      reference: "{{phrase}}",
      positionReference: { top: 20, left: 15 },
    });
  });

  it("should not hit the gap between wrapped lines", () => {
    expect(getTooltipTargetAtPoint(container, 100, 30)).toBeNull();
  });
});
