"use client";

import React from "react";
import { ChakraProvider } from "@chakra-ui/react";
import {
  ColorModeProvider,
  type ColorModeProviderProps,
} from "@/components/ui/ColorMode";
import { RefineThemes } from "@/theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export function AppProviders({
  children,
  ...props
}: React.PropsWithChildren<ColorModeProviderProps>) {
  return (
    <ChakraProvider value={RefineThemes.Default}>
      <QueryClientProvider client={queryClient}>
        <ColorModeProvider {...props}>{children}</ColorModeProvider>
      </QueryClientProvider>
    </ChakraProvider>
  );
}
