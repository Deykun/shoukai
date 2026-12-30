import { useTranslation } from "react-i18next";
import IconLogo from "@/components/Icons/IconLogo";
import IconSearchType from "@/components/Icons/IconSearchType";
import ButtonIcon from "@/components/UI/ButtonIcon";
import ButtonText from "@/components/UI/ButtonText";
import { cn } from "@/utils/tailwind";
import {
  getDefaultSearchEngineToOpen,
  SEARCH_ENGINE_TO_OPEN_TYPES,
  SEARCH_ENGINES_BY_TYPE,
} from "@/features/logic/nodes/type/schema";
import {
  SearchEngineToOpen,
  searchEngineToOpenSchema,
  SearchEngineToOpenType,
} from "@/features/logic-runner/parsers/openers/types";

type Props = {
  value: SearchEngineToOpen;
  onChange: (value: SearchEngineToOpen) => void;
};

const rowClassName = cn("flex flex-wrap gap-2", "items-center");
const rowLabelClassName = cn(
  "px-2 mb-1",
  "text-xs text-primary-contrast",
  "sm:hidden",
);

export const FlowSelectSearchToOpen = ({ value, onChange }: Props) => {
  const { t } = useTranslation();
  const searchEngines = SEARCH_ENGINES_BY_TYPE[value.type];

  const handleTypeSelect = (type: SearchEngineToOpenType) => {
    if (type === value.type) {
      return;
    }

    // engines differ per type, so a type switch resets engine to that type's default
    onChange(getDefaultSearchEngineToOpen(type));
  };

  const handleSearchEngineSelect = (searchEngine: string) => {
    // parse instead of cast - union guarantees engine belongs to current type
    onChange(
      searchEngineToOpenSchema.parse({ type: value.type, searchEngine }),
    );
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
        <p className={rowLabelClassName}>Type</p>
        <div className={rowClassName}>
          {SEARCH_ENGINE_TO_OPEN_TYPES.map((type, index) =>
            type === value.type ? (
              <ButtonText
                key={type}
                className={cn("h-8", {
                  "!rounded-l-full": index === 0,
                })}
                isActive
              >
                <IconSearchType type={type} />
                <span>{t(`searchToOpen.${type}`)}</span>
              </ButtonText>
            ) : (
              <ButtonIcon
                key={type}
                size="normal"
                label={t(`searchToOpen.${type}`)}
                labelPosition="top"
                onClick={() => handleTypeSelect(type)}
              >
                <IconSearchType type={type} />
              </ButtonIcon>
            ),
          )}
        </div>
      </div>
      <div>
        <p className={rowLabelClassName}>Search engine</p>
        <div className={rowClassName}>
          {/* IconLogo falls back to results icon for defaultSearch, same as SearchEnginePicker */}
          {searchEngines.map((searchEngine, index) =>
            searchEngine === value.searchEngine ? (
              <ButtonText
                key={searchEngine}
                className={cn("h-8", {
                  "!rounded-r-full": index === searchEngines.length - 1,
                })}
                isActive
              >
                <IconLogo id={searchEngine} />
                <span>{t(`search.${searchEngine}`)}</span>
              </ButtonText>
            ) : (
              <ButtonIcon
                key={searchEngine}
                size="normal"
                label={t(`search.${searchEngine}`)}
                labelPosition="top"
                onClick={() => handleSearchEngineSelect(searchEngine)}
              >
                <IconLogo id={searchEngine} />
              </ButtonIcon>
            ),
          )}
        </div>
      </div>
    </div>
  );
};
