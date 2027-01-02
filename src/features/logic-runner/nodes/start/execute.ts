import { TypeNodeData } from "@/features/logic/nodes/type/start/setup";
import { RunType } from "../../types";
import {
  setPartialHandleState,
  useRunnerContextStore,
} from "../../stores/useRunnerContextStore";
import { ShoukaiShortcut } from "@/features/logic/nodes/type/schema";
import { getShortcutStatus } from "./core/shortcuts/getShortcutStatus";
import { getShortcutLivePhrase } from "./core/shortcuts/getShortcutLivePhrase";

type Params = {
  runType: RunType;
  nodeId: string;
  data: TypeNodeData;
};

export const executeNode = ({ nodeId, data }: Params) => {
  const searchPhrase = useRunnerContextStore.getState().global.phrase;

  const shortcuts: ShoukaiShortcut[] = [
    ...data.coreShortcuts,
    ...data.shortcuts,
  ];

  let hasShortcutActive = false;
  let urlToOpen = "";

  shortcuts.forEach((shortcut) => {
    const shortcutStatus = getShortcutStatus(searchPhrase, shortcut);

    // First active wins, the rest is halted
    if (shortcutStatus.isActive && !hasShortcutActive) {
      // Open URL
      setPartialHandleState({
        nodeId,
        handleId: shortcut.id,
        status: "active",
      });

      hasShortcutActive = true;

      const livePhrase = getShortcutLivePhrase({
        shortcut,
        phraseToUse: shortcutStatus.phraseToUse,
      });

      urlToOpen = shortcutStatus.getSearchUrl(livePhrase);
    } else {
      // Inform that halted
      setPartialHandleState({
        nodeId,
        handleId: shortcut.id,
        status: "rejected",
      });
    }
  });

  setPartialHandleState({
    nodeId,
    handleId: "success",
    status: hasShortcutActive ? "rejected" : "active",
  });

  return {
    hasShortcutActive,
    urlToOpen,
  };
};
