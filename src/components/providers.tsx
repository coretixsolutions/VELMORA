"use client";
import { ThemeProvider } from "@/components/theme-provider";
import { StoreProvider } from "@/lib/store";

export function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider><StoreProvider>{children}</StoreProvider></ThemeProvider>;
}
