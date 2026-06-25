import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { useT, useLang } from "@/lib/i18n";

export function Navbar() {
  const t = useT();
  const { lang, setLang } = useLang();
  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/catalog", label: t("nav.catalog") },
    { to: "/about", label: t("nav.about") },
  ] as const;

  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0)", "rgba(255,255,255,0.95)"]);
  const border = useTransform(scrollY, [0, 80], ["rgba(0,0,0,0)", "rgba(0,0,0,0.06)"]);
  const open = useCart((s) => s.open);
  const count = useCart((s) => s.count());
  const [mobile, setMobile] = useState(false);

  const LangToggle = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center gap-1 text-[11px] uppercase tracking-[0.22em] ${className}`}>
      <button
        onClick={() => setLang("en")}
        className={lang === "en" ? "text-ink" : "text-ink/40 hover:text-ink"}
        aria-label="English"
      >
        EN
      </button>
      <span className="text-ink/30">/</span>
      <button
        onClick={() => setLang("id")}
        className={lang === "id" ? "text-ink" : "text-ink/40 hover:text-ink"}
        aria-label="Bahasa Indonesia"
      >
        ID
      </button>
    </div>
  );

  return (
    <motion.header
      style={{ backgroundColor: bg, borderColor: border }}
      className="fixed inset-x-0 top-0 z-50 backdrop-blur-md border-b transition-colors"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link to="/" className="font-serif text-2xl tracking-wide text-ink">
          Maison<span className="text-gold">.</span>
        </Link>

        <nav className="hidden items-center gap-12 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[11px] uppercase tracking-[0.22em] text-ink/80 hover:text-ink transition-colors"
              activeProps={{ className: "text-ink" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <LangToggle className="hidden md:flex" />
          <button aria-label="Account" className="hidden text-ink/80 hover:text-ink md:block">
            <User size={18} strokeWidth={1.5} />
          </button>
          <button
            aria-label="Cart"
            onClick={open}
            className="relative text-ink/80 hover:text-ink"
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-medium text-ink">
                {count}
              </span>
            )}
          </button>
          <button
            className="md:hidden text-ink"
            aria-label="Menu"
            onClick={() => setMobile((m) => !m)}
          >
            {mobile ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobile && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-black/5 bg-bone"
        >
          <div className="flex flex-col px-6 py-6">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMobile(false)}
                className="py-3 text-sm uppercase tracking-[0.22em] text-ink"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-4 border-t border-black/5 pt-4">
              <LangToggle />
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
