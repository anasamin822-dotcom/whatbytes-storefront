"use client";

import Link from "next/link";
import { Suspense } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart";
import SearchField from "./SearchField";

function CartButton() {
  const { itemCount } = useCart();

  return (
    <Link
      href="/cart"
      className="flex shrink-0 items-center gap-2 rounded-lg bg-navy px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy/85 sm:px-4"
    >
      <ShoppingCart className="size-[18px]" aria-hidden />
      <span className="hidden sm:inline">Cart</span>
      <span
        className="min-w-5 rounded-full bg-white px-1.5 text-center text-xs font-bold leading-5 text-navy"
        aria-label={`${itemCount} items in cart`}
      >
        {itemCount}
      </span>
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-brand shadow-[0_1px_0_rgba(255,255,255,0.08),0_6px_16px_-12px_rgba(0,43,95,0.6)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:gap-6">
        <Link
          href="/"
          className="shrink-0 text-xl font-extrabold tracking-tight text-white transition-opacity hover:opacity-90 sm:text-2xl"
        >
          Whatbytes
        </Link>

        <div className="min-w-0 flex-1">
          <Suspense fallback={<div className="h-11 rounded-lg bg-white/15" />}>
            <SearchField />
          </Suspense>
        </div>

        <CartButton />
      </div>
    </header>
  );
}
