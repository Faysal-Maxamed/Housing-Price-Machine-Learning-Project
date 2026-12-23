"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/houses", label: "Houses" },
  { href: "/predict", label: "Predict" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggle, mounted } = useTheme();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => setReady(true), []);
  useEffect(() => setOpen(false), [pathname]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/houses?q=${encodeURIComponent(q)}` : "/houses");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <Logo />

        <nav className="hidden items-center gap-7 text-[15px] font-medium text-ink lg:flex">
          {links.map((link) => {
            const active = ready && (link.href === "/" ? pathname === "/" : pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition hover:text-primary ${active ? "font-semibold text-primary" : "text-ink/80"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <form
            onSubmit={onSearch}
            className="flex h-10 items-center rounded-full border border-line bg-paper px-3"
          >
            <button type="submit" aria-label="Search houses" className="grid h-8 w-8 place-items-center text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3-3" />
              </svg>
            </button>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              className="w-16 bg-transparent text-sm text-ink outline-none placeholder:text-muted sm:w-32"
            />
          </form>
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle theme"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-ink"
          >
            {mounted && theme === "dark" ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12 4a8 8 0 1 0 8 8 6.5 6.5 0 0 1-8-8z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            )}
          </button>
          <Link
            href="/contact"
            className="hidden rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white sm:inline-flex"
          >
            Contact us
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink lg:hidden"
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-4 bg-ink" />
              <span className="block h-0.5 w-4 bg-ink" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-line bg-card px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-xl px-3 py-2.5 text-ink hover:bg-paper">
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="rounded-xl px-3 py-2.5 text-primary">
              Contact us
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
