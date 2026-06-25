import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-store";
import { useT, useLang } from "@/lib/i18n";

export function CartDrawer() {
  const { isOpen, close, items, remove, updateQty, subtotal } = useCart();
  const t = useT();
  const { lang } = useLang();
  const currency = (n: number) =>
    lang === "id"
      ? n.toLocaleString("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })
      : n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const factor = lang === "id" ? 16000 : 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm"
            onClick={close}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: [0.22, 1, 0.36, 1], duration: 0.5 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-bone"
          >
            <div className="flex items-center justify-between border-b border-black/5 px-8 py-6">
              <h3 className="font-serif text-xl">{t("cart.title")}</h3>
              <button onClick={close} aria-label="Close cart" className="text-ink/70 hover:text-ink">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-2xl">{t("cart.empty.title")}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{t("cart.empty.body")}</p>
                  <Link
                    to="/catalog"
                    onClick={close}
                    className="mt-8 inline-block border-b border-gold pb-1 text-xs uppercase tracking-[0.22em] text-ink"
                  >
                    {t("co.explore")}
                  </Link>
                </div>
              ) : (
                <ul className="space-y-8">
                  {items.map((i) => (
                    <li key={i.product.id + i.size} className="flex gap-5">
                      <img src={i.product.image} alt={i.product.name} className="h-28 w-24 object-cover bg-mist" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="font-serif text-lg truncate">{i.product.name}</h4>
                            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                              {i.size}
                            </p>
                          </div>
                          <p className="text-sm">{currency(i.product.price * i.qty * factor)}</p>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center border border-black/10">
                            <button
                              className="px-2 py-1 text-ink/70 hover:text-ink"
                              onClick={() => updateQty(i.product.id, i.size, i.qty - 1)}
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-3 text-sm">{i.qty}</span>
                            <button
                              className="px-2 py-1 text-ink/70 hover:text-ink"
                              onClick={() => updateQty(i.product.id, i.size, i.qty + 1)}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            onClick={() => remove(i.product.id, i.size)}
                            className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground hover:text-ink"
                          >
                            {t("cart.remove")}
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-black/5 px-8 py-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-[0.18em] text-muted-foreground">{t("co.subtotal")}</span>
                  <span className="font-serif text-2xl">{currency(subtotal() * factor)}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {t("cart.taxes")}
                </p>
                <Link
                  to="/checkout"
                  onClick={close}
                  className="mt-6 block bg-gold py-4 text-center text-xs uppercase tracking-[0.22em] text-ink shimmer-on-hover hover:bg-gold-soft transition-colors"
                >
                  {t("cart.checkout")}
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
