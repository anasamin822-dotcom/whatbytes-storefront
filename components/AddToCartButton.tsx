"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart";

type AddToCartButtonProps = {
  productId: string;
  quantity?: number;
  size?: "sm" | "lg";
  className?: string;
};

export default function AddToCartButton({
  productId,
  quantity = 1,
  size = "sm",
  className = "",
}: AddToCartButtonProps) {
  const { add } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    add(productId, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  const sizing =
    size === "lg"
      ? "h-12 gap-2 text-base"
      : "h-10 gap-2 text-sm";

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex w-full items-center justify-center rounded-lg bg-brand font-semibold text-white transition-all duration-200 hover:bg-brand-dark active:scale-[0.99] ${sizing} ${className}`}
    >
      {justAdded ? (
        <>
          <Check className="size-4" aria-hidden />
          Added to cart
        </>
      ) : (
        <>
          <ShoppingCart className="size-4" aria-hidden />
          Add to Cart
        </>
      )}
    </button>
  );
}
