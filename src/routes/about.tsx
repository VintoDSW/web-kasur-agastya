import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import craft from "@/assets/about-craft.jpg";
import heritage from "@/assets/about-heritage.jpg";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Maison" },
      { name: "description", content: "Three generations of Florentine craft, devoted to a single object: the bed." },
    ],
  }),
  component: About,
});

function About() {
  const t = useT();
  return (
    <div className="bg-bone pt-32">
      <section className="mx-auto max-w-5xl px-6 pb-24 lg:px-12">
        <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{t("about.eyebrow")}</p>
        <h1 className="mt-6 font-serif text-5xl leading-[1.05] md:text-7xl">
          {t("about.title.l1")}<br />{t("about.title.l2")}
        </h1>
      </section>

      <section className="bg-mist py-28 lg:py-40">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <p className="font-serif text-xl leading-relaxed first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-none first-letter:text-gold md:text-2xl">
            {t("about.lead")}
          </p>
        </div>
      </section>

      <section className="py-28 lg:py-40">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-12">
          <motion.img
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            src={craft}
            alt="Artisan hand-stitching a Maison mattress"
            className="aspect-[4/5] w-full object-cover"
            loading="lazy"
          />
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{t("about.craft.eyebrow")}</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">{t("about.craft.title")}</h2>
            <p className="mt-8 text-base leading-relaxed text-ink/80">{t("about.craft.p1")}</p>
            <p className="mt-6 text-base leading-relaxed text-ink/80">{t("about.craft.p2")}</p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-28 lg:py-40">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-12">
          <div className="order-2 lg:order-1">
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{t("about.heritage.eyebrow")}</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">{t("about.heritage.title")}</h2>
            <p className="mt-8 text-base leading-relaxed text-ink/80">{t("about.heritage.p1")}</p>
            <p className="mt-6 text-base leading-relaxed text-ink/80">{t("about.heritage.p2")}</p>
          </div>
          <motion.img
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            src={heritage}
            alt="Dark heritage bedroom interior"
            className="order-1 aspect-[4/5] w-full object-cover lg:order-2"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
