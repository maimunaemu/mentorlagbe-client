"use client";

import { Toaster } from "sonner";
import { useTheme } from "@/components/ui/ThemeProvider";

export function ToastProvider({ children }) {
  const { theme } = useTheme();
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        theme={theme}
        richColors
        closeButton
        duration={4500}
      />
    </>
  );
}
