"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import AddToCartButton from "./AddToCartButton";

export default function ProductActions({ productId }: { productId: string }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mt-6 space-y-4">
      <div>
        <p className="mb-2 text-sm font-semibold text-navy">Quantity</p>
        <div className="inline-flex items-center rounded-lg ring-1 ring-line">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            disabled={quantity === 1}
            aria-label="Decrease quantity"
            className="flex size-10 items-center justify-center text-navy transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300"
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <span className="w-10 text-center text-sm font-semibold tabular-nums" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(99, value + 1))}
            disabled={quantity === 99}
            aria-label="Increase quantity"
            className="flex size-10 items-center justify-center text-navy transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <AddToCartButton productId={productId} quantity={quantity} size="lg" className="sm:max-w-xs" />
    </div>
  );
}
