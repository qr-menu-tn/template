import { tagLabels, type TagKey } from "@/data/menu";
import { useLang } from "@/i18n/useLang";

const styles: Record<TagKey, string> = {
  bestseller: "bg-accent/25 text-primary",
  vegan: "bg-emerald-100 text-emerald-800",
  iced: "bg-sky-100 text-sky-800",
  hot: "bg-orange-100 text-orange-800",
  new: "bg-primary text-primary-foreground",
  signature: "bg-[color:var(--crema)] text-primary",
};

export function ItemTag({ tag }: { tag: TagKey }) {
  const { lang } = useLang();
  return (
    <span className={`inline-flex items-center text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${styles[tag]}`}>
      {tagLabels[tag][lang]}
    </span>
  );
}
