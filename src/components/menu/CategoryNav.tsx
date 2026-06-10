import { categories } from "@/data/menu";
import { useLang } from "@/i18n/useLang";

interface Props {
  active: string;
  onSelect: (id: string) => void;
}

export function CategoryNav({ active, onSelect }: Props) {
  const { lang } = useLang();
  return (
    <nav className="sticky top-[64px] z-20 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-2xl px-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hidden py-3">
          {categories.map((c) => {
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => onSelect(c.id)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-soft"
                    : "bg-card text-foreground/70 border-border hover:border-accent"
                }`}
              >
                {c.name[lang]}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
