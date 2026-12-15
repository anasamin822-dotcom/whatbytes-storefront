"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchField() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlTerm = searchParams.get("q") ?? "";
  const [term, setTerm] = useState(urlTerm);
  const [seenUrlTerm, setSeenUrlTerm] = useState(urlTerm);

  if (urlTerm !== seenUrlTerm) {
    setSeenUrlTerm(urlTerm);
    setTerm(urlTerm);
  }

  useEffect(() => {
    const value = term.trim();
    if (value === urlTerm.trim()) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(pathname === "/" ? searchParams.toString() : "");

      if (value) params.set("q", value);
      else params.delete("q");

      const query = params.toString();
      router.replace(query ? `/?${query}` : "/", { scroll: false });
    }, 250);

    return () => clearTimeout(timer);
  }, [term, urlTerm, pathname, router, searchParams]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams(pathname === "/" ? searchParams.toString() : "");
    const value = term.trim();

    if (value) params.set("q", value);
    else params.delete("q");

    const query = params.toString();
    router.replace(query ? `/?${query}` : "/", { scroll: false });
  }

  return (
    <form role="search" onSubmit={submit} className="relative mx-auto w-full max-w-xl">
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
        aria-hidden
      />
      <input
        type="search"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="Search for products..."
        aria-label="Search for products"
        className="h-11 w-full rounded-full border border-white/0 bg-white pl-10 pr-3 text-sm text-navy placeholder:text-slate-400 transition-shadow focus:border-white/40 focus:shadow-[0_0_0_4px_rgba(255,255,255,0.18)] focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
      />
    </form>
  );
}
