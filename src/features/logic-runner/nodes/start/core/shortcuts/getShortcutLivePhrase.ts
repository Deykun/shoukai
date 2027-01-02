import { ShoukaiShortcut } from "@/features/logic/nodes/type/schema";

import { resolveReferences } from "@/features/logic-runner/stores/actions/resolveReferences";
import { RunnerContextStoreState } from "@/features/logic-runner/stores/useRunnerContextStore";

type Params = {
  shortcut: ShoukaiShortcut;
  phraseToUse: string;
  global?: RunnerContextStoreState["global"];
};

// Shared by the real run and the draft preview, so both resolve the same phrase
export const getShortcutLivePhrase = ({
  shortcut,
  phraseToUse,
  global,
}: Params) =>
  resolveReferences(
    shortcut.phrase.includes("|raw") ? shortcut.phrase : phraseToUse,
    global,
  );
