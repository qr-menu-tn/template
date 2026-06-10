import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "@/data/menu";

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  dir: "ltr" | "rtl";
  t: (key: keyof typeof STRINGS) => string;
}

const STRINGS = {
  menu: { fr: "Menu", en: "Menu", ar: "القائمة" },
  search: { fr: "Rechercher…", en: "Search…", ar: "بحث…" },
  close: { fr: "Fermer", en: "Close", ar: "إغلاق" },
  details: { fr: "Détails", en: "Details", ar: "التفاصيل" },
  all: { fr: "Tout", en: "All", ar: "الكل" },
  scanWelcome: {
    fr: "Bienvenue, découvrez notre carte",
    en: "Welcome, explore our menu",
    ar: "أهلًا بكم، تصفحوا قائمتنا",
  },
  poweredBy: {
    fr: "© 2026 qrmenu. Tous droits réservés.",
    en: "© 2026 qrmenu. All rights reserved.",
    ar: "© 2026 qrmenu. جميع الحقوق محفوظة.",
  },
} as const;

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("qrmenu_lang")) as Lang | null;
    if (saved && ["fr", "en", "ar"].includes(saved)) setLangState(saved);
  }, []);

  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("qrmenu_lang", l); } catch {}
  };

  const t = (key: keyof typeof STRINGS) => STRINGS[key][lang];

  return <Ctx.Provider value={{ lang, setLang, dir, t }}>{children}</Ctx.Provider>;
}

export const useLang = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
};
