import { useTranslation } from "react-i18next";

import ButtonText from "@/components/UI/ButtonText";

import IconSearchCamera from "@/components/Icons/IconSearchCamera";
import IconSearchMap from "@/components/Icons/IconSearchMap";

import useSearchStore from "@/features/search/stores/searchStore";
import { getDefaultSearchUrl } from "@/features/logic-runner/parsers/openers/actions/getDefaultSearchUrl";
import useSearchSettingsStore from "../../stores/searchSettingsStore";
import { cn } from "@/utils/tailwind";

type Props = {
  className?: string;
};

const SearchNoText = ({ className = "" }: Props) => {
  const searchPhrase = useSearchStore((state) => state.searchPhrase);
  const searchPhraseDraft = useSearchStore((state) => state.searchPhraseDraft);
  const searchPhraseToUse = searchPhraseDraft || searchPhrase;
  const metaResults = useSearchStore((state) => state.meta.results);
  const defaultEngines = useSearchSettingsStore(
    (store) => store.defaultEngines,
  );

  const { t } = useTranslation();

  if (!searchPhraseToUse) {
    return null;
  }

  return (
    <section className={cn("flex flex-row justify-end gap-2", className)}>
      <ButtonText
        href={getDefaultSearchUrl("search-image", searchPhraseToUse)}
        rel="noreferrer noopener"
        isPromoted={metaResults.some(({ tag }) => tag === "image")}
        label={t(`search.${defaultEngines["search-image"]}`)}
        labelPosition="bottom"
      >
        <IconSearchCamera />
        <span>{t("search.typeImage")}</span>
      </ButtonText>
      <ButtonText
        href={getDefaultSearchUrl("search-location", searchPhraseToUse)}
        rel="noreferrer noopener"
        isPromoted={metaResults.some(({ tag }) => tag === "location")}
        label={t(`search.${defaultEngines["search-location"]}`)}
        labelPosition="bottom"
      >
        <IconSearchMap />
        <span>{t("search.typeMap")}</span>
      </ButtonText>
    </section>
  );
};

export default SearchNoText;
