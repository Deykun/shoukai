import IconPlus from "@/components/Icons/IconPlus";
import ButtonText from "@/components/UI/ButtonText";
import { NodeHandleShortcut } from "../../../shared/NodeHandleShortcut";
import NodeHandlesWrapper from "../../../shared/NodeHandlesWrapper";
import { ShoukaiShortcut } from "../../schema";

type Props = {
  nodeId: string;
  label: string;
  about?: string;
  isCollapsible?: boolean;
  initIsCollapsed?: boolean;
  shortcuts: ShoukaiShortcut[];
  onChange: (shortcutId: string, patch: Partial<ShoukaiShortcut>) => void;
  onAdd: () => void;
  onRemove: (shortcutId: string) => void;
};

export const NodeShortcutsHandles = ({
  nodeId,
  label,
  about,
  isCollapsible,
  initIsCollapsed,
  shortcuts,
  onChange,
  onAdd,
  onRemove,
}: Props) => {
  return (
    <NodeHandlesWrapper
      label={label}
      about={about}
      isCollapsible={isCollapsible}
      initIsCollapsed={initIsCollapsed}
      afterChildren={
        <ButtonText wrapperClassName="ml-auto" size="small" onClick={onAdd}>
          <IconPlus />
          <span>Add shortcut</span>
        </ButtonText>
      }
    >
      {shortcuts.map((shortcut) => (
        <NodeHandleShortcut
          nodeId={nodeId}
          key={shortcut.id}
          shortcut={shortcut}
          onChange={(patch) => onChange(shortcut.id, patch)}
          onRemove={() => onRemove(shortcut.id)}
        />
      ))}
    </NodeHandlesWrapper>
  );
};
