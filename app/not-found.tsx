import Link from "next/link";
import { PackageSearch } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center">
      <PackageSearch className="size-12 text-slate-300" aria-hidden />
      <h1 className="mt-5 text-3xl font-extrabold">Page not found</h1>
      <p className="mt-2 max-w-md text-slate-600">
        The page you were looking for does not exist, or the product is no longer in the store.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Back to the store
      </Link>
    </div>
  );
}
