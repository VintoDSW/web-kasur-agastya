import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { products, type Firmness, type Size } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/catalog")({
  head: () => ({
    meta: [
      { title: "Catalog — Maison" },
      { name: "description", content: "Browse the full Maison mattress collection." },
    ],
  }),
  component: Catalog,
});

const sizes: Size[] = ["Single", "Queen", "King"];
const firmnesses: Firmness[] = ["Soft", "Medium", "Firm"];

function Catalog() {
  const t = useT();
  const [sizeFilter, setSizeFilter] = useState<Size[]>([]);
  const [firmFilter, setFirmFilter] = useState<Firmness[]>([]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const sizeOk = sizeFilter.length === 0 || sizeFilter.some((s) => p.sizes.includes(s));
      const firmOk = firmFilter.length === 0 || firmFilter.includes(p.firmness);
      return sizeOk && firmOk;
    });
  }, [sizeFilter, firmFilter]);

  const toggle = <T,>(arr: T[], set: (v: T[]) => void, v: T) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return (
    <div className="bg-bone pt-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="border-b border-black/10 pb-12">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{t("catalog.eyebrow")}</p>
          <h1 className="mt-4 font-serif text-5xl md:text-6xl">{t("catalog.title")}</h1>
        </div>

        <div className="grid gap-16 py-16 lg:grid-cols-[240px_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Accordion type="multiple" defaultValue={["size", "firmness"]} className="w-full">
              <AccordionItem value="size" className="border-b border-black/10">
                <AccordionTrigger className="text-[11px] uppercase tracking-[0.22em] hover:no-underline">
                  {t("catalog.size")}
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-3 pt-2">
                    {sizes.map((s) => (
                      <li key={s}>
                        <label className="flex cursor-pointer items-center gap-3 text-sm">
                          <CheckBox checked={sizeFilter.includes(s)} onChange={() => toggle(sizeFilter, setSizeFilter, s)} />
                          {t(`size.${s}` as const)}
                        </label>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="firmness" className="border-b border-black/10">
                <AccordionTrigger className="text-[11px] uppercase tracking-[0.22em] hover:no-underline">
                  {t("catalog.firmness")}
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-3 pt-2">
                    {firmnesses.map((f) => (
                      <li key={f}>
                        <label className="flex cursor-pointer items-center gap-3 text-sm">
                          <CheckBox checked={firmFilter.includes(f)} onChange={() => toggle(firmFilter, setFirmFilter, f)} />
                          {t(`firm.${f}` as const)}
                        </label>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {(sizeFilter.length > 0 || firmFilter.length > 0) && (
              <button
                onClick={() => { setSizeFilter([]); setFirmFilter([]); }}
                className="mt-6 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-ink"
              >
                {t("catalog.clear")}
              </button>
            )}
          </aside>

          <div>
            <p className="mb-10 text-xs uppercase tracking-[0.22em] text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? t("catalog.piece") : t("catalog.pieces")}
            </p>
            <motion.div
              layout
              className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3"
            >
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </motion.div>
            {filtered.length === 0 && (
              <p className="py-16 text-center font-serif text-2xl text-muted-foreground">
                {t("catalog.empty")}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckBox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <span
      onClick={onChange}
      className={`grid h-4 w-4 place-items-center border transition-colors ${
        checked ? "border-gold bg-gold" : "border-black/30 bg-transparent"
      }`}
      role="checkbox"
      aria-checked={checked}
    >
      {checked && <span className="block h-1.5 w-1.5 bg-ink" />}
    </span>
  );
}
