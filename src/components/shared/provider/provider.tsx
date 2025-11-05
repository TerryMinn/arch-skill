"use client";
import React from "react";
import {
  QueryClient,
  QueryClientProvider,
  isServer,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "./theme.provider";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";
import { CommingSoonProvider } from "./comming-soon.provider";
import { SearchLinksProvider } from "./search-links.provider";

type ProviderProps = {
  children: React.ReactNode;
};

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
  if (isServer) {
    return makeQueryClient();
  } else {
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
  }
}

const Provider = ({ children }: ProviderProps) => {
  const queryClient = getQueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <CommingSoonProvider>
        <ThemeProvider>
          <SearchLinksProvider>
            <NextTopLoader color="gray" />
            {children}
            <Toaster closeButton />
          </SearchLinksProvider>
        </ThemeProvider>
      </CommingSoonProvider>
    </QueryClientProvider>
  );
};

export default Provider;
