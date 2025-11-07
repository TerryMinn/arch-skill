import { createContext, useContext, useEffect, useState } from "react";
import { SearchLinksCommandMenu } from "../search-links-command-menu";

type SearchContextType = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const SearchContext = createContext<SearchContextType | null>(null);

type SearchProviderProps = {
  children: React.ReactNode;
};

export function SearchLinksProvider({ children }: SearchProviderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <SearchContext value={{ open, setOpen }}>
      {children}
      <SearchLinksCommandMenu />
    </SearchContext>
  );
}

export const useSearchLinks = () => {
  const searchContext = useContext(SearchContext);

  if (!searchContext) {
    throw new Error("useSearchLinks has to be used within SearchProvider");
  }

  return searchContext;
};
