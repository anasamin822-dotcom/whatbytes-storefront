"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice, getProduct } from "@/lib/products";

export default function CartView() {
  const { lines, itemCount, subtotal, setQuantity, remove, ready } = useCart();

  const items = lines.flatMap((line) => {
    const product = getProduct(line.id);
    return product ? [{ ...line, product }] : [];
  });

  if (!ready) {
    return (
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {Array.from({ length: 2 }, (_, index) => (
            <div key={index} className="h-28 animate-pulse rounded-2xl bg-white ring-1 ring-line" />
          ))}
        </div>
        <div className="h-56 animate-pulse rounded-2xl bg-white ring-1 ring-line" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-white px-6 py-20 text-center">
        <ShoppingBag className="mx-auto size-10 text-slate-300" aria-hidden />
        <h2 className="mt-4 text-lg font-semibold">Your cart is empty</h2>
        <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
          Add a few products and they will show up here. Your cart is saved on this device.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
      <ul className="space-y-3">
        {items.map(({ product, quantity }) => (
          <li
            key={product.id}
            className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(16,38,68,0.06)] ring-1 ring-line sm:flex-row sm:items-center"
          >
            <Link
              href={`/product/${product.id}`}
              className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-slate-100"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="80px"
                className="object-cover"
              />
            </Link>

            <div className="min-w-0 flex-1">
              <h2 className="truncate font-semibold">
                <Link href={`/product/${product.id}`} className="transition-colors hover:text-brand">
                  {product.name}
                </Link>
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                {product.brand} · {formatPrice(product.price)} each
              </p>

              <div className="mt-3 flex items-center gap-4">
                <div className="inline-flex items-center rounded-lg ring-1 ring-line">
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity - 1)}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="flex size-9 items-center justify-center text-navy transition-colors hover:bg-slate-50"
                  >
                    <Minus className="size-4" aria-hidden />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity + 1)}
                    disabled={quantity === 99}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="flex size-9 items-center justify-center text-navy transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300"
                  >
                    <Plus className="size-4" aria-hidden />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => remove(product.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-red-600"
                >
                  <Trash2 className="size-4" aria-hidden />
                  Remove
                </button>
              </div>
            </div>

            <p className="text-lg font-bold text-navy sm:text-right">
              {formatPrice(product.price * quantity)}
            </p>
          </li>
        ))}
      </ul>

      <aside className="rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(16,38,68,0.06)] ring-1 ring-line lg:sticky lg:top-24">
        <h2 className="text-base font-bold">Price summary</h2>

        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Subtotal ({itemCount} items)</dt>
            <dd className="font-semibold text-navy">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Shipping</dt>
            <dd className="font-semibold text-emerald-600">Free</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-base">
            <dt className="font-semibold text-navy">Total</dt>
            <dd className="font-extrabold text-navy">{formatPrice(subtotal)}</dd>
          </div>
        </dl>

        <Link
          href="/"
          className="mt-5 flex h-11 w-full items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
