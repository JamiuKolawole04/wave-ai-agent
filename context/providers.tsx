"use client";

import { ReactNode } from "react";
import { Toaster } from "sonner";

import QueryProvider from "./query-provider";
import { ThemeProvider } from "./theme-provider";

interface Props {
  children: ReactNode;
}

export const Providers = ({ children }: Readonly<Props>) => {
  return (
    <QueryProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {children}
      </ThemeProvider>
      <Toaster position="top-center" duration={3000} richColors />
    </QueryProvider>
  );
};
