"use client";

import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import NextTopLoader from "nextjs-toploader";
import type { ReactNode } from "react";

import { getQueryClient } from "@/lib/query/get-query-client";
import {
  carbonCssVariablesResolver,
  carbonTheme,
} from "@/modules/ui/theme/carbon-theme";

export function AppProviders({ children }: { children: ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <MantineProvider
      theme={carbonTheme}
      cssVariablesResolver={carbonCssVariablesResolver}
      defaultColorScheme="light"
    >
      <NextTopLoader
        color="var(--mantine-primary-color-filled)"
        height={2}
        shadow={false}
        showSpinner={false}
        showForHashAnchor={false}
      />
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </MantineProvider>
  );
}
