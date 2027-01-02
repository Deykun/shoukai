import { useLayoutEffect, useRef } from "react";

// CSS cannot transition to max-content, so the natural width is measured and set in px
export default function useResizeMessage<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  // No deps, any render may change the content and its natural width
  useLayoutEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    // No width set yet means the message just appeared, it pops up from zero
    const isFirstResize = !element.style.width;
    // Read from the DOM, so a resize in the middle of a transition continues from where it is
    const widthFrom = isFirstResize ? 0 : element.getBoundingClientRect().width;

    element.style.transition = "none";
    element.style.width = "max-content";
    // Ceil, a missing fraction of a pixel would cut off the text
    const widthTo = Math.ceil(element.getBoundingClientRect().width);

    element.style.width = `${widthFrom}px`;
    // Reflow, otherwise the browser would not see the starting width
    element.getBoundingClientRect();

    element.style.transition = "";
    element.style.width = `${widthTo}px`;
  });

  return ref;
}
