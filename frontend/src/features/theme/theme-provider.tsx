import { useTheme } from "@heroui/react";
import { createContext, use, type ReactNode } from "react";

type ThemeContextValue = ReturnType<typeof useTheme>;

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useAppTheme() {
  const context = use(ThemeContext);
  if (context === null) {
    throw new Error("useAppTheme must be used inside <ThemeProvider>");
  }
  return context;
}

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider(props: ThemeProviderProps) {
  const theme = useTheme("system");

  return <ThemeContext value={theme}>{props.children}</ThemeContext>;
}
