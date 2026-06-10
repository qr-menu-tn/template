import { lazy, Suspense, useMemo, useState } from "react";
import { Header } from "./Header";
import { CategoryNav } from "./CategoryNav";
import { MenuItemCard } from "./MenuItemCard";
import { categories, menuItems, type MenuItem } from "@/data/menu";
import { useLang } from "@/i18n/useLang";

const ItemModal = lazy(() => import("./ItemModal").then(m => ({ default: m.ItemModal })));

export function MenuView() {
  const { lang, t } = useLang();
  const [active, setActive] = useState(categories[0].id);
  const [selected, setSelected] = useState<MenuItem | null>(null);

  const handleSelect = (id: string) => {
    setActive(id);
    const el = document.getElementById(`cat-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const grouped = useMemo(
    () => categories.map((c) => ({ cat: c, items: menuItems.filter((i) => i.category === c.id) })),
    [],
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <CategoryNav active={active} onSelect={handleSelect} />

      <main className="mx-auto max-w-2xl px-4 py-5">
        <p className="text-sm text-muted-foreground mb-5">{t("scanWelcome")}</p>

        {grouped.map(({ cat, items }) => (
          <section key={cat.id} id={`cat-${cat.id}`} className="mb-8 scroll-mt-32">
            <h2 className="text-xl font-semibold text-primary mb-3 px-1">{cat.name[lang]}</h2>
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <MenuItemCard key={item.id} item={item} onOpen={setSelected} />
              ))}
            </div>
          </section>
        ))}

        <footer className="text-center py-8 text-xs text-muted-foreground">
          {t("poweredBy")}
        </footer>
      </main>

      <Suspense fallback={null}>
        <ItemModal item={selected} onClose={() => setSelected(null)} />
      </Suspense>
    </div>
  );
}
