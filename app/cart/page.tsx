import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "Your cart | Whatbytes Store",
  description: "Review the products in your cart, update quantities and check the total.",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-extrabold sm:text-3xl">Your cart</h1>
      <div className="mt-5">
        <CartView />
      </div>
    </div>
  );
}
