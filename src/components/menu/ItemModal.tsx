import { useEffect } from "react";
import { formatPrice, type MenuItem } from "@/data/menu";
import { useLang } from "@/i18n/useLang";
import { ItemTag } from "./ItemTag";

interface Props {
  item: MenuItem | null;
  onClose: () => void;
}

export function ItemModal({ item, onClose }: Props) {
  const { lang, t } = useLang();

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/40 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="bg-card w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-card animate-in slide-in-from-bottom-8 sm:zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto w-10 h-1 rounded-full bg-border sm:hidden mb-4" />
        <div className="w-full aspect-[5/3] rounded-2xl bg-gradient-to-br from-[color:var(--cream)] to-[color:var(--crema)] flex items-center justify-center text-7xl mb-4">
          <span aria-hidden>{item.emoji}</span>
        </div>
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-2xl font-semibold text-primary leading-tight">{item.name[lang]}</h2>
          <span className="text-lg font-bold text-primary whitespace-nowrap">{formatPrice(item.price, lang)}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {item.tags.map((tg) => <ItemTag key={tg} tag={tg} />)}
        </div>
        <p className="mt-4 text-sm text-foreground/80 leading-relaxed">{item.description[lang]}</p>
        <button
          onClick={onClose}
          className="mt-6 w-full bg-primary text-primary-foreground rounded-full py-3 font-medium shadow-soft hover:opacity-90 transition"
        >
          {t("close")}
        </button>
      </div>
    </div>
  );
}
