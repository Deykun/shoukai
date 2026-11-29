import IconInputBoth from "@/components/Icons/IconInputBoth";
import IconInputEnd from "@/components/Icons/IconInputEnd";
import IconInputMiddle from "@/components/Icons/IconInputMiddle";
import IconInputStart from "@/components/Icons/IconInputStart";
import ButtonIcon from "@/components/UI/ButtonIcon";
import ButtonText from "@/components/UI/ButtonText";
import Checkbox from "@/components/UI/Checkbox";
import { ShoukaiShortcut } from "@/features/logic/nodes/type/schema";
import { cn } from "@/utils/tailwind";

type Props = {
  value: ShoukaiShortcut["detectionStrategy"];
  onChange: (value: ShoukaiShortcut["detectionStrategy"]) => void;
};

const PLACES = [
  "start",
  "end",
  "both",
  "middle",
] as const satisfies readonly ShoukaiShortcut["detectionStrategy"]["place"][];

const ICON_BY_PLACE: Record<
  (typeof PLACES)[number],
  ({ className }: { className?: string }) => JSX.Element
> = {
  start: IconInputStart,
  end: IconInputEnd,
  both: IconInputBoth,
  middle: IconInputMiddle,
};

const rowClassName = cn("flex flex-wrap gap-2", "items-center");
const rowLabelClassName = cn(
  "px-2 mb-1",
  "text-xs text-primary-contrast",
  "sm:hidden",
);

export const FlowSelectShortcutStrategy = ({ value, onChange }: Props) => {
  const isSpaceLocked = value.place === "middle";

  const handlePlaceSelect = (place: (typeof PLACES)[number]) => {
    // middle always requires space, otherwise it would match inside words
    onChange(
      place === "middle"
        ? { place, shouldRequireSpace: true }
        : { place, shouldRequireSpace: value.shouldRequireSpace },
    );
  };

  const handleShouldRequireSpaceChange = (shouldRequireSpace: boolean) => {
    if (value.place === "middle") {
      return;
    }

    onChange({ place: value.place, shouldRequireSpace });
  };

  return (
    <div
      className={cn(
        "flex gap-2 justify-between flex-wrap",
        "flex items-center w-full",
        "p-2 w-full",
        "bg-white",
        "rounded-[24px] shadow-md",
        "border-[#f5f9ef] border",
        "mx-auto font-[500] text-[18px]",
        "hover:border-[#f5f9ef] hover:shadow-lg",
        "duration-500",
      )}
    >
      <div>
        <p className={rowLabelClassName}>Place</p>
        <div className={rowClassName}>
          {PLACES.map((place) => {
            const Icon = ICON_BY_PLACE[place];

            return place === value.place ? (
              <ButtonText key={place} className="h-8 capitalize" isActive>
                <Icon />
                <span>{place}</span>
              </ButtonText>
            ) : (
              <ButtonIcon
                key={place}
                size="normal"
                className="capitalize"
                label={place}
                labelPosition="top"
                onClick={() => handlePlaceSelect(place)}
              >
                <Icon />
              </ButtonIcon>
            );
          })}
        </div>
      </div>
      <div className={rowClassName}>
        <Checkbox
          isActive={value.shouldRequireSpace}
          isDisabled={isSpaceLocked}
          onChange={handleShouldRequireSpaceChange}
        />
        <label
          className={cn("pr-2 text-xs font-[600] text-[#005b46]", {
            "cursor-pointer": !isSpaceLocked,
            "cursor-not-allowed opacity-50": isSpaceLocked,
          })}
          onClick={() =>
            handleShouldRequireSpaceChange(!value.shouldRequireSpace)
          }
        >
          Require space
        </label>
      </div>
    </div>
  );
};
