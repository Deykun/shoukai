import { NodeProps, Position } from "@xyflow/react";
import NodePanel from "../../shared/NodePanel";
import NodeHeader from "../../shared/NodeHeader";
import NodeOptions from "../../shared/NodeOptions";
import NodeStartContent from "./NodeStartContent";
import { NodeHandle } from "../../shared/NodeHandle";
import { TypeNode } from "./setup";
import NodeHandlesWrapper from "../../shared/NodeHandlesWrapper";
import { NodeShortcutsHandles } from "./core/NodeShortcutsHandles";
import { updateNode } from "@/features/logic/stores/actions/nodeDataUpdates";
import { generateId } from "@/utils/ids";
import { ShoukaiShortcut } from "../schema";
import { executeNode } from "@/features/logic-runner/nodes/start/execute";
import { useEffect } from "react";
import { runnerContextStart } from "@/features/logic-runner/stores/useRunnerContextStore";

type Props = NodeProps<TypeNode>;

declare global {
  interface Window {
    executeNode: (phrase: string) => void;
  }
}

const getNewShortcut = (): ShoukaiShortcut => ({
  type: "search-text",
  searchEngine: "defaultSearch",
  id: generateId(),
  name: "New shortcut",
  phrase: "{{phrase}}",
  triggers: ["new"],
  detectionStrategy: { place: "both", shouldRequireSpace: true },
});

export function NodeStart({ id, type, selected, data }: Props) {
  useEffect(() => {
    window.executeNode = (phrase: string) => {
      runnerContextStart(phrase);
      executeNode({
        runType: "test",
        nodeId: id,
        data,
      });
    };
  });

  return (
    <NodePanel nodeId={id} isSelected={selected}>
      <NodeOptions isSelected={selected} onEdit={() => console.log("edit")} />
      <NodeHeader
        id={id}
        isSelected={selected}
        type={type}
        label={data.label}
      />
      <NodeStartContent id={id} data={data} />
      <NodeShortcutsHandles
        nodeId={id}
        label="Core shortcuts"
        isCollapsible
        initIsCollapsed={true}
        shortcuts={data.coreShortcuts}
        onChange={(shortcutId, patch) =>
          updateNode(id, {
            coreShortcuts: data.coreShortcuts.map((item) =>
              item.id === shortcutId
                ? ({ ...item, ...patch } as ShoukaiShortcut)
                : item,
            ),
          })
        }
        onAdd={() =>
          updateNode(id, {
            coreShortcuts: [...data.coreShortcuts, getNewShortcut()],
          })
        }
        onRemove={(shortcutId) =>
          updateNode(id, {
            coreShortcuts: data.coreShortcuts.filter(
              (item) => item.id !== shortcutId,
            ),
          })
        }
      />
      <NodeShortcutsHandles
        nodeId={id}
        label="Shortcuts"
        about="If a phrase starts or ends with a keyword, the shortcut is activated and the default flow is stopped. For example, typing 'g' will open Google with the phrase and skip the entire flow."
        isCollapsible
        shortcuts={data.shortcuts}
        onChange={(shortcutId, patch) =>
          updateNode(id, {
            shortcuts: data.shortcuts.map((item) =>
              item.id === shortcutId
                ? ({ ...item, ...patch } as ShoukaiShortcut)
                : item,
            ),
          })
        }
        onAdd={() =>
          updateNode(id, {
            shortcuts: [...data.shortcuts, getNewShortcut()],
          })
        }
        onRemove={(shortcutId) =>
          updateNode(id, {
            shortcuts: data.shortcuts.filter((item) => item.id !== shortcutId),
          })
        }
      />
      <NodeHandlesWrapper label="Default">
        <NodeHandle
          nodeId={id}
          handleId="success"
          variant="horizontal"
          type="source"
          position={Position.Right}
        >
          New search
        </NodeHandle>
      </NodeHandlesWrapper>
    </NodePanel>
  );
}
