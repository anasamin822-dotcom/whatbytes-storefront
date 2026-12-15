import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { formatPrice, getProduct, products } from "@/lib/products";
import StarRating from "@/components/StarRating";
import ProductActions from "@/components/ProductActions";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) return { title: "Product not found | Whatbytes Store" };

  return {
    title: `${product.name} | Whatbytes Store`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand-dark"
      >
        <ChevronLeft className="size-4" aria-hidden />
        Back to products
      </Link>

      <div className="mt-4 grid gap-6 rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(16,38,68,0.06)] ring-1 ring-line sm:p-6 lg:grid-cols-2 lg:gap-10 lg:p-8">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
            {product.brand}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{product.name}</h1>

          <div className="mt-2">
            <StarRating value={product.rating} reviews={product.reviews} />
          </div>

          <p className="mt-4 text-3xl font-extrabold text-navy">{formatPrice(product.price)}</p>
          <p className="mt-3 leading-relaxed text-slate-600">{product.description}</p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {product.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full bg-brand-tint px-3 py-1 text-xs font-medium text-brand-dark"
              >
                {highlight}
              </li>
            ))}
          </ul>

          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4 text-sm">
            <div>
              <dt className="text-slate-500">Category</dt>
              <dd className="mt-0.5 font-semibold text-navy">
                <Link
                  href={`/?category=${product.category.toLowerCase()}`}
                  className="transition-colors hover:text-brand"
                >
                  {product.category}
                </Link>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Brand</dt>
              <dd className="mt-0.5 font-semibold text-navy">{product.brand}</dd>
            </div>
          </dl>

          <ProductActions productId={product.id} />
        </div>
      </div>
    </div>
  );
}
