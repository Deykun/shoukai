import { ReferenceConfig } from "@/features/logic/constants";
import { isEqual } from "lodash";
import { useEffect, useRef, useState } from "react";
import { getTooltipContent } from "../utils/getTooltipContent";
import { getTooltipTargetAtPoint } from "../utils/getTooltipTargetAtPoint";

type Params = {
  references: ReferenceConfig[];
};

export const useFormulaBuilderReferenceTooltip = ({ references }: Params) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [tooltipTarget, setTooltipTarget] = useState<{
    reference: string;
    positionBuilder: { top: number; left: number };
    positionReference: { top: number; left: number };
  } | null>(null);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;

    const handlePointerMove = ({ clientX, clientY }: PointerEvent) => {
      const target = getTooltipTargetAtPoint(parent, clientX, clientY);

      // Same target keeps the same state, so moving over it doesn't rerender
      setTooltipTarget((previous) =>
        isEqual(previous, target) ? previous : target,
      );
    };

    const handlePointerLeave = () => setTooltipTarget(null);

    // Pointer move fires only while the pointer is over the parent
    parent.addEventListener("pointermove", handlePointerMove);
    parent.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      parent.removeEventListener("pointermove", handlePointerMove);
      parent.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return {
    ref,
    positionBuilder: tooltipTarget?.positionBuilder ?? null,
    positionReference: tooltipTarget?.positionReference ?? null,
    content: tooltipTarget
      ? getTooltipContent({ reference: tooltipTarget.reference, references })
      : null,
  };
};
