import Link from "next/link";
import { CATEGORIES } from "@/lib/products";

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    path: "M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1Z",
  },
  {
    label: "X",
    href: "https://x.com",
    path: "M17.5 6h2.2l-4.8 5.5L20.5 18h-4.1l-3.2-4.2L9.5 18H7.3l5.1-5.9L7 6h4.2l2.9 3.9L17.5 6Zm-.8 10.7h1.2L10.7 7.2H9.4l7.3 9.5Z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    path: "M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Zm0 5.6a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4ZM15.9 8.2a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0ZM8.5 6.5h7A2 2 0 0 1 17.5 8.5v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm0 1.2a.8.8 0 0 0-.8.8v7c0 .4.4.8.8.8h7c.4 0 .8-.4.8-.8v-7a.8.8 0 0 0-.8-.8h-7Z",
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-navy text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h2 className="text-base font-semibold text-white">Categories</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                All products
              </Link>
            </li>
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link
                  href={`/?category=${category.toLowerCase()}`}
                  className="transition-colors hover:text-white"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-white">About us</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Whatbytes Store sells a short list of things we actually use: audio gear, everyday
            clothing and pieces for the home. Every product ships with a two year warranty and
            returns are free for 30 days.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-white">Follow us</h2>
          <div className="mt-4 flex gap-3">
            {socials.map(({ label, href, path }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
                  <path d={path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Whatbytes Store. All rights reserved.</p>
          <p className="text-slate-400">Built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
