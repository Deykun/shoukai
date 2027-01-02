import { useTranslation } from "react-i18next";

import IconLogo from "@/components/Icons/IconLogo";
import IconSearchType from "@/components/Icons/IconSearchType";

import { COLOR_BY_SEARCH_TYPE } from "@/features/logic/styles";
import useSearchSettingsStore from "@/features/search/stores/searchSettingsStore";
import { cn } from "@/utils/tailwind";

import useGetActiveShortcut from "../hooks/useGetActiveShortcut";

type Props = {
  activeShortcut: NonNullable<ReturnType<typeof useGetActiveShortcut>>;
};

const ActiveShortcutHintContent = ({ activeShortcut }: Props) => {
  const defaultEngines = useSearchSettingsStore(
    (state) => state.defaultEngines,
  );

  const { t } = useTranslation();

  const { shortcut, phrase } = activeShortcut;
  const color = COLOR_BY_SEARCH_TYPE[shortcut.type];
  // Same fallback as the real run, so the icon is the engine that opens
  const searchEngine =
    shortcut.searchEngine === "defaultSearch"
      ? defaultEngines[shortcut.type]
      : shortcut.searchEngine;

  return (
    <div className={cn("flex flex-col gap-1", "py-2 px-3", "text-xs")}>
      <p className="flex items-center gap-1.5">
        <span
          className={cn(
            "flex items-center justify-center",
            "size-5 flex-shrink-0",
            "rounded-full",
          )}
          style={{
            backgroundColor: `color-mix(in srgb, ${color} 18%, #f5f9ef)`,
            color: `color-mix(in srgb, ${color}, black 25%)`,
          }}
          title={t(`searchToOpen.${shortcut.type}`)}
        >
          <IconSearchType type={shortcut.type} className="size-3" />
        </span>
        <span
          className="ml-auto pl-3 flex-shrink-0"
          title={t(`search.${searchEngine}`)}
        >
          <IconLogo id={searchEngine} className="size-4" />
        </span>
        <strong className="font-[500] text-right overflow-hidden whitespace-nowrap">
          {shortcut.name}
        </strong>
      </p>
      {/* Cut off, as the message is narrower than the text while its width transitions */}
      <p className="overflow-hidden whitespace-nowrap" title={phrase}>
        {phrase ? (
          <>
            <span className="opacity-50">{t("search.willOpenWithPhrase")}</span>{" "}
            <span className="font-[500]">{phrase}</span>
          </>
        ) : (
          <span className="opacity-50">{t("search.willOpen")}</span>
        )}
      </p>
    </div>
  );
};

export default ActiveShortcutHintContent;
