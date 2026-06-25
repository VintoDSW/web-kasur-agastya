import { useT } from "@/lib/i18n";

export function Footer() {
  const t = useT();
  const cols = [
    { title: t("footer.shop"), items: [t("footer.catalog"), "The Aurelia", "The Noctis", "The Lumen"] },
    { title: t("footer.maison"), items: [t("footer.about"), t("footer.craft"), t("footer.journal"), t("footer.contact")] },
  ];
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="grid gap-16 md:grid-cols-4">
          <div>
            <div className="font-serif text-2xl">
              Maison<span className="text-gold">.</span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-bone/60">
              {t("footer.tagline")}
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] uppercase tracking-[0.22em] text-bone">{col.title}</h4>
              <ul className="mt-6 space-y-3 text-sm text-bone/60">
                {col.items.map((i) => (
                  <li key={i} className="hover:text-gold transition-colors cursor-pointer">{i}</li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.22em]">{t("footer.newsletter")}</h4>
            <p className="mt-6 text-sm text-bone/60">
              {t("footer.newsletter.body")}
            </p>
            <form className="mt-6 flex border-b border-bone/30">
              <input
                type="email"
                placeholder={t("footer.email")}
                className="flex-1 bg-transparent py-2 text-sm text-bone placeholder:text-bone/40 focus:outline-none"
              />
              <button className="px-3 text-xs uppercase tracking-[0.22em] text-gold">→</button>
            </form>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-bone/10 pt-8 text-xs text-bone/40 md:flex-row">
          <p>© {new Date().getFullYear()} Maison. {t("footer.rights")}</p>
          <p>{t("footer.crafted")}</p>
        </div>
      </div>
    </footer>
  );
}
