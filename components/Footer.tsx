import { site } from "@/lib/content";
import { ThemeButton } from "./ThemeButton";

export function Footer() {
  return (
    <footer className="col split foot">
      <span>© 2026 {site.name}</span>
      <ThemeButton />
    </footer>
  );
}
