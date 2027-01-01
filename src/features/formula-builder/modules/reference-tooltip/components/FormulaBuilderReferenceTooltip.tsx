import { ReferenceConfig } from "@/features/logic/constants";
import { cn } from "@/utils/tailwind";
import { createPortal } from "react-dom";
import { useFormulaBuilderReferenceTooltip } from "../hooks/useFormulaBuilderReferenceTooltip";

type Props = {
  references: ReferenceConfig[];
};

export const FormulaBuilderReferenceTooltip = ({ references }: Props) => {
  const { ref, positionReference, content } = useFormulaBuilderReferenceTooltip(
    {
      references,
    },
  );

  return (
    <>
      <span ref={ref} className="hidden" />
      {positionReference &&
        content &&
        createPortal(
          <span
            className={cn(
              "fixed z-50",
              "-translate-x-1/2 -translate-y-full -mt-2",
              "starting:-translate-y-[calc(100%+8px)]",
              "transition-transform duration-200 ease-out",
              "pointer-events-none",
              "flex flex-col items-start text-left",
              "py-1 px-3",
              "bg-white",
              "rounded-[8px] shadow-md",
              "border-[#f5f9ef] border",
              "text-[12px]",
            )}
            style={positionReference}
          >
            <strong>{content.title}</strong>
            {content.description && <small>{content.description}</small>}
          </span>,
          document.body,
        )}
    </>
  );
};
