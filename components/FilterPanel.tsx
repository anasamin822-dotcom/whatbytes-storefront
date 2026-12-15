"use client";

import { useEffect, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { BRANDS, CATEGORIES, PRICE_CEILING, PRICE_FLOOR, formatPrice } from "@/lib/products";

type FilterPanelProps = {
  category: string;
  brand: string;
  maxPrice: number;
  activeCount: number;
  onCategory: (category: string) => void;
  onBrand: (brand: string) => void;
  onMaxPrice: (value: number) => void;
  onClear: () => void;
};

function Radio({
  name,
  label,
  checked,
  onChange,
  tone,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
  tone: "light" | "dark";
}) {
  const ring = tone === "light" ? "border-white/55" : "border-slate-300";
  const dot = tone === "light" ? "bg-white" : "bg-brand";
  const text = tone === "light" ? "text-white/85" : "text-slate-600";

  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          checked ? (tone === "light" ? "border-white" : "border-brand") : ring
        }`}
      >
        <span
          className={`size-2 rounded-full transition-opacity ${dot} ${checked ? "opacity-100" : "opacity-0"}`}
        />
      </span>
      <span className={`${checked ? "font-semibold" : ""} ${tone === "light" ? "text-white" : text}`}>
        {label}
      </span>
    </label>
  );
}

export default function FilterPanel({
  category,
  brand,
  maxPrice,
  activeCount,
  onCategory,
  onBrand,
  onMaxPrice,
  onClear,
}: FilterPanelProps) {
  const [open, setOpen] = useState(false);
  const [sliderValue, setSliderValue] = useState(maxPrice);
  const [seenMaxPrice, setSeenMaxPrice] = useState(maxPrice);

  if (maxPrice !== seenMaxPrice) {
    setSeenMaxPrice(maxPrice);
    setSliderValue(maxPrice);
  }

  useEffect(() => {
    if (sliderValue === maxPrice) return;

    const timer = setTimeout(() => onMaxPrice(sliderValue), 200);
    return () => clearTimeout(timer);
  }, [sliderValue, maxPrice, onMaxPrice]);

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white lg:hidden"
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal className="size-4" aria-hidden />
          Filters
          {activeCount > 0 && (
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">{activeCount}</span>
          )}
        </span>
        <ChevronDown
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      <div className={`${open ? "block" : "hidden"} space-y-4 lg:block`}>
        <section className="rounded-2xl bg-brand p-5 text-white shadow-[0_10px_30px_-20px_rgba(0,43,95,0.8)]">
          <h2 className="hidden text-lg font-bold text-white lg:block">Filters</h2>

          <fieldset className="mt-0 lg:mt-4">
            <legend className="mb-2.5 text-sm font-semibold">Category</legend>
            <div className="space-y-2.5">
              <Radio
                name="category"
                label="All"
                tone="light"
                checked={category === "all"}
                onChange={() => onCategory("all")}
              />
              {CATEGORIES.map((item) => (
                <Radio
                  key={item}
                  name="category"
                  label={item}
                  tone="light"
                  checked={category === item.toLowerCase()}
                  onChange={() => onCategory(item.toLowerCase())}
                />
              ))}
            </div>
          </fieldset>

          <div className="mt-5">
            <div className="flex items-baseline justify-between">
              <label htmlFor="max-price" className="text-sm font-semibold">
                Price
              </label>
              <span className="text-xs text-white/75">Up to {formatPrice(sliderValue)}</span>
            </div>
            <input
              id="max-price"
              type="range"
              min={PRICE_FLOOR}
              max={PRICE_CEILING}
              step={10}
              value={sliderValue}
              onChange={(event) => setSliderValue(Number(event.target.value))}
              className="price-slider mt-4"
              aria-valuetext={`Up to ${formatPrice(sliderValue)}`}
            />
            <div className="mt-2 flex justify-between text-xs text-white/70">
              <span>{formatPrice(PRICE_FLOOR)}</span>
              <span>{formatPrice(PRICE_CEILING)}</span>
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 ring-1 ring-line">
          <h2 className="text-base font-bold">Brand</h2>
          <div className="mt-3 space-y-2.5">
            <Radio
              name="brand"
              label="All brands"
              tone="dark"
              checked={brand === "all"}
              onChange={() => onBrand("all")}
            />
            {BRANDS.map((item) => (
              <Radio
                key={item}
                name="brand"
                label={item}
                tone="dark"
                checked={brand === item.toLowerCase()}
                onChange={() => onBrand(item.toLowerCase())}
              />
            ))}
          </div>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="mt-4 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
            >
              Clear filters
            </button>
          )}
        </section>
      </div>
    </div>
  );
}
