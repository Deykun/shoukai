import { cn } from "@/utils/tailwind";

import useGetActiveShortcut from "../hooks/useGetActiveShortcut";
import useResizeMessage from "../hooks/useResizeMessage";

import ActiveShortcutHintContent from "./ActiveShortcutHintContent";

type Props = {
  className?: string;
};

const ActiveShortcutHint = ({ className }: Props) => {
  const activeShortcut = useGetActiveShortcut();
  const ref = useResizeMessage<HTMLDivElement>();

  if (!activeShortcut) {
    return null;
  }

  return (
    <div
      ref={ref}
      className={cn(
        "left-1/2 -translate-x-1/2 z-10",
        // Not fixed on small screens, the mobile keyboard pushes the top of the viewport off the screen
        // Above the search bar, vertically centered over the logo
        "absolute bottom-full mb-10 sm:mb-12",
        "md:fixed md:top-5 md:bottom-auto md:mb-0",
        // Height with the phrase line, otherwise the name jumps up when the phrase appears
        "min-h-14",
        // w-max, otherwise left-1/2 caps the width at half of the viewport
        "w-max max-w-[min(400px,calc(100vw-2rem))]",
        // No padding here, it would not let the width start from zero
        "bg-white rounded-2xl overflow-hidden",
        // The width itself is set by useResizeMessage
        "transition-[width] duration-300 ease-out motion-reduce:transition-none",
        className,
      )}
    >
      <ActiveShortcutHintContent activeShortcut={activeShortcut} />
    </div>
  );
};

export default ActiveShortcutHint;
