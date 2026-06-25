import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { findProduct, reviews, type Size } from "@/lib/products";
import { useCart } from "@/lib/cart-store";
import { useT, useLang } from "@/lib/i18n";

import type { Product } from "@/lib/products";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }): { product: Product } => {
    const product = findProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Maison` },
          { name: "description", content: loaderData.product.tagline },
          { property: "og:title", content: `${loaderData.product.name} — Maison` },
          { property: "og:description", content: loaderData.product.tagline },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  notFoundComponent: NotFound,
  component: PDP,
});

function NotFound() {
  const t = useT();
  return (
    <div className="grid min-h-screen place-items-center px-6">
      <div className="text-center">
        <h1 className="font-serif text-4xl">{t("pdp.notFound")}</h1>
        <Link to="/catalog" className="mt-6 inline-block border-b border-gold pb-1 text-xs uppercase tracking-[0.22em]">
          {t("pdp.backCatalog")}
        </Link>
      </div>
    </div>
  );
}

function PDP() {
  const t = useT();
  const { lang } = useLang();
  const factor = lang === "id" ? 16000 : 1;
  const currency = (n: number) =>
    lang === "id"
      ? n.toLocaleString("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })
      : n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  const { product } = Route.useLoaderData() as { product: Product };
  const [selectedSize, setSelectedSize] = useState<Size>(product.sizes[product.sizes.length - 1]);
  const [activeImage, setActiveImage] = useState(product.gallery[0]);
  const add = useCart((s) => s.add);
  const productReviews = reviews.filter((r) => r.product === product.name).concat(reviews).slice(0, 4);

  return (
    <div className="bg-bone pt-28">
      <section className="mx-auto max-w-7xl px-6 lg:px-12">
        <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          <Link to="/">{t("nav.home")}</Link>
          <ChevronRight size={12} />
          <Link to="/catalog">{t("nav.catalog")}</Link>
          <ChevronRight size={12} />
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex gap-4">
              <div className="hidden flex-col gap-3 sm:flex">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    className={`h-20 w-16 overflow-hidden bg-mist ${activeImage === img ? "ring-1 ring-gold" : "opacity-60 hover:opacity-100"}`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <motion.div
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="aspect-[4/5] flex-1 overflow-hidden bg-mist"
              >
                <img src={activeImage} alt={product.name} className="h-full w-full object-cover" />
              </motion.div>
            </div>
          </div>

          <div className="lg:py-8">
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{t("pdp.eyebrow")}</p>
            <h1 className="mt-4 font-serif text-5xl md:text-6xl">{product.name}</h1>
            <p className="mt-4 text-base text-muted-foreground">{product.tagline}</p>

            <a href="#reviews" className="mt-6 inline-flex items-center gap-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < Math.round(product.rating) ? "fill-gold text-gold" : "text-black/15"} />
                ))}
              </div>
              <span className="text-xs text-muted-foreground underline-offset-4 hover:underline">
                {product.rating} · {product.reviews} {t("pdp.reviews")}
              </span>
            </a>

            <p className="mt-10 font-serif text-3xl">{currency(product.price * factor)}</p>

            <div className="mt-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{t("pdp.size")}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[88px] border px-5 py-3 text-xs uppercase tracking-[0.22em] transition-colors ${
                      selectedSize === s
                        ? "border-ink bg-ink text-bone"
                        : "border-black/15 text-ink hover:border-ink"
                    }`}
                  >
                    {t(`size.${s}` as const)}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => add(product, selectedSize)}
              className="mt-10 w-full bg-gold py-5 text-xs uppercase tracking-[0.32em] text-ink shimmer-on-hover transition-colors hover:bg-gold-soft"
            >
              {t("pdp.addToCart")} — {currency(product.price * factor)}
            </button>

            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              {t("pdp.perks")}
            </p>

            <p className="mt-12 text-sm leading-relaxed text-ink/80">{product.description}</p>
          </div>
        </div>
      </section>

      <section className="mt-32 bg-mist py-28 lg:py-40">
        <div className="mx-auto max-w-5xl px-6 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{t("pdp.inside.eyebrow")}</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">{t("pdp.inside.title")}</h2>

          <Accordion type="single" collapsible defaultValue="0" className="mt-16">
            {product.layers.map((layer, i) => (
              <AccordionItem key={i} value={String(i)} className="border-b border-black/10">
                <AccordionTrigger className="py-8 text-left hover:no-underline">
                  <div className="flex items-baseline gap-6">
                    <span className="font-serif text-2xl text-gold">0{i + 1}</span>
                    <span className="font-serif text-2xl">{layer.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="pb-6 pl-14 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {layer.body}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="reviews" className="bg-bone py-28 lg:py-40 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{t("pdp.reviews.eyebrow")}</p>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">{t("pdp.reviews.title")}</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <span className="text-sm">{product.rating} · {product.reviews} {t("pdp.reviews")}</span>
            </div>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {productReviews.map((r, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="border border-black/8 bg-bone p-10"
              >
                <div className="flex">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} size={12} className="fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="mt-6 font-serif text-xl italic leading-snug text-ink">
                  "{r.body}"
                </blockquote>
                <figcaption className="mt-8 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  {r.name} · {r.product}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
