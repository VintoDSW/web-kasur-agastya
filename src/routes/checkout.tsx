import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-store";
import { useT, useLang } from "@/lib/i18n";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Maison" },
      { name: "description", content: "Complete your Maison order." },
    ],
  }),
  component: Checkout,
});

function Field({ label, type = "text", ...rest }: { label: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{label}</span>
      <input
        type={type}
        {...rest}
        className="mt-3 w-full border-0 border-b border-black/15 bg-transparent py-3 text-base text-ink focus:border-gold focus:outline-none transition-colors"
      />
    </label>
  );
}

function Checkout() {
  const t = useT();
  const { lang } = useLang();
  const { items, subtotal } = useCart();
  const factor = lang === "id" ? 16000 : 1;
  const currency = (n: number) =>
    lang === "id"
      ? n.toLocaleString("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })
      : n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const sub = subtotal() * factor;
  const total = sub;

  return (
    <div className="bg-bone pt-32">
      <div className="mx-auto max-w-7xl px-6 pb-32 lg:px-12">
        <p className="text-[11px] uppercase tracking-[0.32em] text-gold">{t("co.eyebrow")}</p>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl">{t("co.title")}</h1>

        {items.length === 0 ? (
          <div className="mt-20 text-center">
            <p className="font-serif text-2xl">{t("co.empty")}</p>
            <Link to="/catalog" className="mt-6 inline-block border-b border-gold pb-1 text-xs uppercase tracking-[0.22em]">
              {t("co.explore")}
            </Link>
          </div>
        ) : (
          <div className="mt-16 grid gap-20 lg:grid-cols-[1fr_420px]">
            <form className="space-y-16" onSubmit={(e) => e.preventDefault()}>
              <section>
                <h2 className="font-serif text-2xl">{t("co.contact")}</h2>
                <div className="mt-8 grid gap-8">
                  <Field label={t("co.email")} type="email" placeholder="your@email.com" />
                  <Field label={t("co.phone")} type="tel" placeholder={lang === "id" ? "+62 812 0000 0000" : "+1 555 0100"} />
                </div>
              </section>

              <section>
                <h2 className="font-serif text-2xl">{t("co.delivery")}</h2>
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <Field label={t("co.firstName")} />
                  <Field label={t("co.lastName")} />
                  <div className="sm:col-span-2"><Field label={t("co.address")} /></div>
                  <Field label={t("co.city")} />
                  <Field label={t("co.postal")} />
                  <div className="sm:col-span-2"><Field label={t("co.country")} defaultValue={lang === "id" ? "Indonesia" : "United States"} /></div>
                </div>
              </section>

              <section>
                <h2 className="font-serif text-2xl">{t("co.payment")}</h2>
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div className="sm:col-span-2"><Field label={t("co.card")} placeholder="•••• •••• •••• ••••" /></div>
                  <Field label={t("co.exp")} placeholder="MM / YY" />
                  <Field label={t("co.cvc")} placeholder="•••" />
                </div>
              </section>

              <button className="w-full bg-gold py-5 text-xs uppercase tracking-[0.32em] text-ink shimmer-on-hover transition-colors hover:bg-gold-soft">
                {t("co.place")} — {currency(total)}
              </button>
            </form>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="border border-black/10 bg-mist p-10">
                <h2 className="font-serif text-2xl">{t("co.summary")}</h2>
                <ul className="mt-8 space-y-6 border-b border-black/10 pb-8">
                  {items.map((i) => (
                    <li key={i.product.id + i.size} className="flex gap-4">
                      <img src={i.product.image} alt="" className="h-20 w-16 object-cover bg-bone" />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-base truncate">{i.product.name}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          {i.size} · {t("co.qty")} {i.qty}
                        </p>
                      </div>
                      <p className="text-sm whitespace-nowrap">{currency(i.product.price * i.qty * factor)}</p>
                    </li>
                  ))}
                </ul>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between"><dt className="text-muted-foreground">{t("co.subtotal")}</dt><dd>{currency(sub)}</dd></div>
                  <div className="flex justify-between"><dt className="text-muted-foreground">{t("co.shipping")}</dt><dd>{t("co.complimentary")}</dd></div>
                </dl>
                <div className="mt-6 flex items-baseline justify-between border-t border-black/10 pt-6">
                  <span className="text-[11px] uppercase tracking-[0.22em]">{t("co.total")}</span>
                  <span className="font-serif text-3xl">{currency(total)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
