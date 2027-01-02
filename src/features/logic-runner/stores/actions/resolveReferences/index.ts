import { getReferencesInString } from "../../../../formula-builder/utils/references/getReferencesInString";
import { getReferenceWithoutBrackets } from "@/features/formula-builder/utils/references/getReferenceWithoutBrackets";
import { useRunnerContextStore } from "../../useRunnerContextStore";
import { isKeyOf } from "@/utils/object";

export const resolveReferences = (
  template: string,
  // Preview passes its own, so a draft never touches the real run
  global = useRunnerContextStore.getState().global,
): string => {
  const references = getReferencesInString(template);
  if (references.length === 0) {
    return template;
  }

  let response = template;

  references.forEach((reference) => {
    const referenceWithoutBrackets = getReferenceWithoutBrackets(reference);
    const [variablePath, ...modifiers] = referenceWithoutBrackets.split("|");

    if (isKeyOf(global, variablePath)) {
      const value = global[variablePath];

      if (typeof value === "string" || typeof value === "number") {
        let valueToUse = String(value);

        if (modifiers.includes("uppercase")) {
          valueToUse = valueToUse.toUpperCase();
        }

        if (modifiers.includes("onlyNumber")) {
          // First number in text, "126,21" -> "126.21"
          const [firstNumber = ""] = valueToUse.match(/\d+(?:[.,]\d+)?/) ?? [];
          valueToUse = firstNumber.replace(",", ".");
        }

        response = response.replaceAll(reference, () => valueToUse);
      } else {
        response = response.replaceAll(reference, "");
      }
    }
  });

  // getReferenceWithoutBrackets();

  return response.trim();
};
