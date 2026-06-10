import { createFileRoute } from "@tanstack/react-router";
import { LangProvider } from "@/i18n/useLang";
import { MenuView } from "@/components/menu/MenuView";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Café · Menu" },
      { name: "description", content: "Carte digitale du café — scannez, découvrez, savourez." },
      { property: "og:title", content: "Maison Café · Menu" },
      { property: "og:description", content: "Specialty coffee menu — scan, browse, enjoy." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LangProvider>
      <MenuView />
    </LangProvider>
  );
}
