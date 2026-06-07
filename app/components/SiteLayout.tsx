import { ThemeLayoutWrapper } from "./ThemeLayoutWrapper";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return <ThemeLayoutWrapper>{children}</ThemeLayoutWrapper>;
}
