import clsx from "clsx";
import { useEffect } from "react";

import Logo from "@/components/Logo/Logo";

import useSearchStore from "@/features/search/stores/searchStore";

import ModalAsContentWrapper from "@/components/UI/ModalAsContentWrapper";

import SearchBar from "@/features/search/components/SearchBar";
import SearchResultsSummary from "@/features/search/components/SearchResultsSummary";
import SearchLogic from "@/features/search/components/SearchLogic/SearchLogic";
import SearchNoText from "@/features/search/components/SearchNoText/SearchNoText";
import SearchProgress from "../components/SearchProgress/SearchProgress";
import SearchResults from "@/features/search/components/SearchResults/SearchResults";
import GoToSearchEngine from "@/features/search/components/GoToSearchEngine";
import SearchSettings from "@/features/search/components/SearchSettings/SearchSettings";
import SidebarWikipedia from "@/features/wikipedia/components/SidebarWikipedia";
import { cn } from "@/utils/tailwind";
import ActiveShortcutHint from "@/features/logic-runner-preview/components/ActiveShortcutHint";

const SearchPage = () => {
  const searchPhrase = useSearchStore((state) => state.searchPhrase);

  useEffect(() => {
    const defaultTitle = "shoukai - personalized search";

    if (searchPhrase) {
      document.title = `“${searchPhrase}” - ${defaultTitle}`;
    } else {
      document.title = defaultTitle;
    }
  }, [searchPhrase]);

  return (
    <>
      <SearchSettings />
      <ModalAsContentWrapper>
        <div
          className={clsx(
            "max-w-screen-md mx-auto p-4 duration-300 ease-in-out",
            {
              "mt-[200px]": searchPhrase.length === 0,
              "mt-[50px]": searchPhrase.length > 0,
            },
          )}
        >
          <Logo />
          <div className="relative">
            <SearchBar />
            <ActiveShortcutHint />
          </div>
          <main className="mt-10">
            <div
              className={cn(
                "flex gap-5",
                "flex-col sm:flex-row",
                "sm:justify-between items-center",
              )}
            >
              <SearchResultsSummary />
              <SearchNoText className="sm:ml-auto" />
            </div>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div
                className={cn("col-span-1 sm:col-span-2", "order-2 sm:order-1")}
              >
                <SearchProgress />
                <SearchResults />
                <SearchLogic />
              </div>
              <aside
                className={cn(
                  "col-span-1",
                  "order-1 sm:order-2",
                  "flex gap-5",
                  "flex-col-reverse sm:flex-col",
                )}
              >
                <SidebarWikipedia />
                <GoToSearchEngine />
              </aside>
            </div>
          </main>
        </div>
      </ModalAsContentWrapper>
    </>
  );
};

export default SearchPage;
