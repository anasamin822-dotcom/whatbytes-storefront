"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import {
  PRICE_CEILING,
  PRICE_FLOOR,
  filterProducts,
  parsePriceRange,
  products,
} from "@/lib/products";
import FilterPanel from "./FilterPanel";
import ProductCard from "./ProductCard";

export default function Catalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") ?? "all";
  const brand = searchParams.get("brand") ?? "all";
  const query = searchParams.get("q") ?? "";
  const { min, max } = parsePriceRange(searchParams.get("price"));

  const update = useCallback(
    (changes: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(changes)) {
        if (!value || value === "all") params.delete(key);
        else params.set(key, value);
      }

      const next = params.toString();
      router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const results = useMemo(
    () => filterProducts({ category, brand, query, min, max }),
    [category, brand, query, min, max],
  );

  const activeCount =
    (category !== "all" ? 1 : 0) +
    (brand !== "all" ? 1 : 0) +
    (max < PRICE_CEILING ? 1 : 0);

  const clearAll = () => {
    const params = new URLSearchParams(searchParams.toString());
    ["category", "brand", "price"].forEach((key) => params.delete(key));
    const next = params.toString();
    router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <FilterPanel
            category={category}
            brand={brand}
            maxPrice={max}
            activeCount={activeCount}
            onCategory={(value) => update({ category: value })}
            onBrand={(value) => update({ brand: value })}
            onMaxPrice={(value) =>
              update({
                price:
                  value >= PRICE_CEILING ? null : `${PRICE_FLOOR}-${value}`,
              })
            }
            onClear={clearAll}
          />
        </div>

        <section aria-labelledby="product-listing">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h1 id="product-listing" className="text-2xl font-extrabold sm:text-3xl">
              Product Listing
            </h1>
            <p className="text-sm text-slate-500">
              {results.length} of {products.length} products
              {query ? ` for “${query}”` : ""}
            </p>
          </div>

          {results.length > 0 ? (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-line bg-white px-6 py-16 text-center">
              <SearchX className="mx-auto size-10 text-slate-300" aria-hidden />
              <h2 className="mt-4 text-lg font-semibold">No products found</h2>
              <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
                {query
                  ? `Nothing matches “${query}” with the current filters. Try another search or clear the filters.`
                  : "No products match these filters. Try widening the price range or picking another category."}
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-5 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
