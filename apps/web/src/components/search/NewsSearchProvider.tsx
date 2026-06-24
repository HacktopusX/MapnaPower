"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const NewsSearchPanel = dynamic(
  () => import("./NewsSearchPanel").then((mod) => mod.NewsSearchPanel),
  { ssr: false },
);

type NewsSearchContextValue = {
  isOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
};

const NewsSearchContext = createContext<NewsSearchContextValue | null>(null);

export function NewsSearchProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openSearch = useCallback(() => setIsOpen(true), []);
  const closeSearch = useCallback(() => setIsOpen(false), []);
  const toggleSearch = useCallback(() => setIsOpen((open) => !open), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        toggleSearch();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [toggleSearch]);

  const value = useMemo(
    () => ({ isOpen, openSearch, closeSearch, toggleSearch }),
    [closeSearch, isOpen, openSearch, toggleSearch],
  );

  return (
    <NewsSearchContext.Provider value={value}>
      {children}
      {isOpen ? <NewsSearchPanel isOpen={isOpen} onClose={closeSearch} /> : null}
    </NewsSearchContext.Provider>
  );
}

export function useNewsSearch(): NewsSearchContextValue {
  const context = useContext(NewsSearchContext);
  if (!context) {
    throw new Error("useNewsSearch must be used within NewsSearchProvider");
  }
  return context;
}

export function useOptionalNewsSearch(): NewsSearchContextValue | null {
  return useContext(NewsSearchContext);
}
