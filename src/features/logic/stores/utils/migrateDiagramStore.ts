import { ShoukaiShortcut } from "../../nodes/type/schema";
import { NODE_TYPE } from "../../nodes/type/types";
import { type DiagramStore } from "../useDiagramStore";
import { getDefaultStartNode } from "./getDefaultStartNode";

// Shortcut place "middle" became "all"
const migratePlace = (shortcuts: ShoukaiShortcut[] = []): ShoukaiShortcut[] =>
  shortcuts.map((shortcut) =>
    (shortcut.detectionStrategy?.place as string) === "middle"
      ? {
          ...shortcut,
          detectionStrategy: { ...shortcut.detectionStrategy, place: "all" },
        }
      : shortcut,
  );

export const migrateDiagramStore = (
  persisted: unknown,
  version: number,
): DiagramStore => {
  const state = persisted as DiagramStore;

  if (version < 1) {
    // v0 had no default start node, and the error reset saved an empty diagram
    if (!state.nodes?.length) {
      return { ...state, nodes: [getDefaultStartNode()] };
    }

    return {
      ...state,
      nodes: state.nodes.map((node) =>
        node.type === NODE_TYPE.START
          ? {
              ...node,
              data: {
                ...node.data,
                coreShortcuts: migratePlace(node.data.coreShortcuts),
                shortcuts: migratePlace(node.data.shortcuts),
              },
            }
          : node,
      ),
    };
  }

  return state;
};
