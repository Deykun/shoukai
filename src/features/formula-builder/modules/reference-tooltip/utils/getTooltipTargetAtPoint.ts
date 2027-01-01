import { HTML_REFERENCE_DATA_ATTRIBUTE } from "../../../core/constants";

// References are below the textarea with pointer-events: none,
// so they never get pointer events - we hit test by pointer coordinates.
export const getTooltipTargetAtPoint = (
  container: HTMLElement,
  x: number,
  y: number,
) => {
  const elements = container.querySelectorAll<HTMLElement>(
    `[${HTML_REFERENCE_DATA_ATTRIBUTE}]`,
  );

  for (const element of elements) {
    const reference = element.getAttribute(HTML_REFERENCE_DATA_ATTRIBUTE);
    // Wrapped reference has one rect per line
    const referenceRect = Array.from(element.getClientRects()).find(
      ({ left, right, top, bottom }) =>
        x >= left && x <= right && y >= top && y <= bottom,
    );

    if (reference && referenceRect) {
      const builderRect = container.getBoundingClientRect();

      return {
        reference,
        positionBuilder: {
          top: builderRect.top,
          left: builderRect.left + builderRect.width / 2,
        },
        positionReference: {
          top: referenceRect.top,
          left: referenceRect.left + referenceRect.width / 2,
        },
      };
    }
  }

  return null;
};
