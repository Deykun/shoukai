import { ReferenceConfig } from "@/features/logic/constants";
import { REFERENCE_END } from "../../../constants";

type Params = {
  reference: string;
  references: ReferenceConfig[];
};

export const getTooltipContent = ({
  reference,
  references,
}: Params): { title: string; description?: string; reference: string } => {
  // References can have | modifiers
  const rawReference = reference.includes("|")
    ? `${reference.split("|").at(0)}${REFERENCE_END}`
    : reference;
  const config = references.find(({ value }) => value === rawReference);

  return {
    title: config?.label ?? reference,
    description: config?.description,
    reference,
  };
};
