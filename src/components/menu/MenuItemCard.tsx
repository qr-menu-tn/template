import { formatPrice, type MenuItem } from "@/data/menu";
import { useLang } from "@/i18n/useLang";
import { ItemTag } from "./ItemTag";

interface Props {
  item: MenuItem;
  onOpen: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onOpen }: Props) {
  const { lang } = useLang();
  return (
    <button
      onClick={() => onOpen(item)}
      className="group w-full text-start bg-card rounded-2xl p-3 border border-border shadow-soft hover:shadow-card transition-all flex gap-3 items-stretch"
    >
      <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-[color:var(--cream)] to-[color:var(--crema)] flex items-center justify-center text-4xl">
        <span aria-hidden>{item.emoji}</span>
      </div>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-foreground leading-tight">{item.name[lang]}</h3>
          <span className="text-sm font-bold text-primary whitespace-nowrap">{formatPrice(item.price, lang)}</span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{item.description[lang]}</p>
        <div className="mt-auto pt-2 flex flex-wrap gap-1">
          {item.tags.map((t) => <ItemTag key={t} tag={t} />)}
        </div>
      </div>
    </button>
  );
}
