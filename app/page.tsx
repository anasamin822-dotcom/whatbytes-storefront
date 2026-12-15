import { Suspense } from "react";
import Catalog from "@/components/Catalog";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="h-8 w-56 animate-pulse rounded-md bg-slate-200" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-72 animate-pulse rounded-2xl bg-white ring-1 ring-line" />
            ))}
          </div>
        </div>
      }
    >
      <Catalog />
    </Suspense>
  );
}
