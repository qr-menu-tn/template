import { useLang } from "@/i18n/useLang";
import { shop, type Lang } from "@/data/menu";

const LANGS: Lang[] = ["fr", "en", "ar"];

export function Header() {
  const { lang, setLang } = useLang();
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-background/85 border-b border-border">
      <div className="mx-auto max-w-2xl px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-lg font-semibold text-primary truncate">{shop.name}</h1>
          <p className="text-[11px] text-muted-foreground truncate">{shop.tagline[lang]}</p>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-secondary p-1 shrink-0">
          {LANGS.map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full transition-all ${
                lang === l
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-secondary-foreground/70 hover:text-secondary-foreground"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
