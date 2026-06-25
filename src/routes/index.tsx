import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Moon, ShieldCheck, Truck } from "lucide-react";
import heroBed from "@/assets/hero-bed.jpg";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison — Hand-built luxury mattresses" },
      { name: "description", content: "Hand-built mattresses, crafted in Italy. Discover the Maison collection." },
    ],
  }),
  component: Index,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: i * 0.1 },
  }),
} as const;

function Index() {
  const t = useT();
  return (
    <>
      {/* HERO */}
      <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink text-bone">
        <img
          src={heroBed}
          alt="Luxury bed in a darkened bedroom"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-transparent" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 lg:px-12 lg:pb-32">
          <motion.p
            initial="hidden" animate="show" custom={0} variants={fadeUp}
            className="text-[11px] uppercase tracking-[0.32em] text-gold"
          >
            {t("hero.eyebrow")}
          </motion.p>
          <motion.h1
            initial="hidden" animate="show" custom={1} variants={fadeUp}
            className="mt-6 max-w-3xl font-serif text-5xl leading-[1.05] text-bone md:text-7xl lg:text-8xl"
          >
            {t("hero.title.l1")}<br />{t("hero.title.l2")}
          </motion.h1>
          <motion.p
            initial="hidden" animate="show" custom={2} variants={fadeUp}
            className="mt-8 max-w-md text-base leading-relaxed text-bone/70"
          >
            {t("hero.body")}
          </motion.p>
          <motion.div
            initial="hidden" animate="show" custom={3} variants={fadeUp}
            className="mt-12 flex flex-wrap items-center gap-6"
          >
            <Link
              to="/catalog"
              className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs uppercase tracking-[0.22em] text-ink shimmer-on-hover hover:bg-gold-soft transition-colors"
            >
              {t("hero.cta.shop")}
            </Link>
            <Link
              to="/about"
              className="border-b border-bone/40 pb-1 text-xs uppercase tracking-[0.22em] text-bone/80 hover:text-bone hover:border-bone"
            >
              {t("hero.cta.craft")}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="bg-bone py-28 lg:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid gap-16 md:grid-cols-3">
            {[
              { Icon: Moon, title: t("vp.trial.title"), body: t("vp.trial.body") },
              { Icon: ShieldCheck, title: t("vp.warranty.title"), body: t("vp.warranty.body") },
              { Icon: Truck, title: t("vp.delivery.title"), body: t("vp.delivery.body") },
            ].map(({ Icon, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-black/10 pt-10"
              >
                <Icon size={28} strokeWidth={1} className="text-gold" />
                <h3 className="mt-8 font-serif text-2xl">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-mist py-28 lg:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{t("feat.eyebrow")}</p>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">{t("feat.title")}</h2>
            </div>
            <Link to="/catalog" className="border-b border-ink pb-1 text-xs uppercase tracking-[0.22em]">
              {t("feat.viewAll")}
            </Link>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-bone py-28 lg:py-40">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-12">
          <p className="font-serif text-3xl italic leading-snug md:text-4xl">
            {t("quote.body")}
          </p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.32em] text-muted-foreground">
            {t("quote.author")}
          </p>
        </div>
      </section>
    </>
  );
}
