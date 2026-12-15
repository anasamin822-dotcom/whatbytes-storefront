import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(16,38,68,0.06)] ring-1 ring-line transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(16,38,68,0.35)]">
      <Link
        href={`/product/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 30vw"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1">
          <h3 className="text-[15px] font-semibold leading-snug">
            <Link
              href={`/product/${product.id}`}
              className="transition-colors hover:text-brand"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-lg font-bold text-navy">{formatPrice(product.price)}</p>
        </div>

        <AddToCartButton productId={product.id} />
      </div>
    </article>
  );
}
