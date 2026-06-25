import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import type { Product } from "@/lib/products";
import { useT, useLang } from "@/lib/i18n";

export function ProductCard({ product }: { product: Product }) {
  const t = useT();
  const { lang } = useLang();
  const factor = lang === "id" ? 16000 : 1;
  const currency = (n: number) =>
    lang === "id"
      ? n.toLocaleString("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })
      : n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  return (
    <Link
      to="/product/$id"
      params={{ id: product.id }}
      className="group block"
    >
      <div className="aspect-[4/5] overflow-hidden bg-mist">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl text-ink">{product.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{product.tagline}</p>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={i < Math.round(product.rating) ? "fill-gold text-gold" : "text-black/15"}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">{product.rating} · {product.reviews} {t("pdp.reviews")}</span>
          </div>
        </div>
        <p className="font-serif text-lg text-ink whitespace-nowrap">{currency(product.price * factor)}</p>
      </div>
    </Link>
  );
}
