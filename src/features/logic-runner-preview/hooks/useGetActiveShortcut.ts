import { useMemo } from "react";

import { NODE_TYPE } from "@/features/logic/nodes/type/types";
import useDiagramStore from "@/features/logic/stores/useDiagramStore";
import { getShortcutLivePhrase } from "@/features/logic-runner/nodes/start/core/shortcuts/getShortcutLivePhrase";
import { getShortcutStatus } from "@/features/logic-runner/nodes/start/core/shortcuts/getShortcutStatus";
import useSearchStore from "@/features/search/stores/searchStore";

export default function useGetActiveShortcut() {
  const searchPhraseDraft = useSearchStore((state) => state.searchPhraseDraft);
  const startNode = useDiagramStore((state) =>
    state.nodes.find((node) => node.type === NODE_TYPE.START),
  );

  return useMemo(() => {
    if (!startNode) {
      return undefined;
    }

    // First active wins, same as the real start node execute
    for (const shortcut of [
      ...startNode.data.coreShortcuts,
      ...startNode.data.shortcuts,
    ]) {
      const shortcutStatus = getShortcutStatus(searchPhraseDraft, shortcut);

      if (shortcutStatus.isActive) {
        const livePhrase = getShortcutLivePhrase({
          shortcut,
          phraseToUse: shortcutStatus.phraseToUse,
          global: { phrase: searchPhraseDraft },
        });

        return {
          shortcut,
          phrase: shortcutStatus.getPhrase(livePhrase).trim(),
        };
      }
    }

    return undefined;
  }, [searchPhraseDraft, startNode]);
}
