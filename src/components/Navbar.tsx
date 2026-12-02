"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { getLenis } from "@/components/motion/lenis-store";

const navLinks = [
  { title: "Hôtels", href: "/hotels" },
  { title: "Tables", href: "/gastronomie" },
  { title: "Spas", href: "/spas" },
  { title: "Ftour", href: "/ftour" },
  { title: "Magazine", href: "/articles" },
  { title: "Galerie", href: "/galerie" },
];

const menuExtras = [
  { title: "Guides", href: "/guides" },
  { title: "Interviews", href: "/interviews" },
  { title: "Notre histoire", href: "/histoire" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Solid after a little scroll; tucks away while reading down, returns on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setScrolled(y > 24);
        setHidden(y > 320 && y > last + 2);
        if (y < last - 2) setHidden(false);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Menu open: stop scrolling, focus first link, Escape closes.
  useEffect(() => {
    const lenis = getLenis();
    if (!open) {
      lenis?.start();
      document.body.style.overflow = "";
      return;
    }
    lenis?.stop();
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[var(--z-nav)] transition-[transform,background-color,border-color] duration-500 ease-[var(--ease-out)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "border-b border-line bg-ink/95" : "border-b border-transparent bg-transparent"}`}
      >
        <nav
          aria-label="Navigation principale"
          className="mx-auto flex h-[var(--nav-h)] max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10"
        >
          <Link
            href="/"
            className="relative z-[var(--z-raised)] font-display text-[1.2rem] leading-none tracking-[-0.01em] text-bone"
          >
            Hôtel de Luxe <span className="text-clay">Marrakech</span>
          </Link>

          <ul className="hidden items-center gap-8 xl:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`link-line text-[0.95rem] transition-colors ${
                    isActive(link.href)
                      ? "text-bone [background-size:100%_1px]"
                      : "text-mist hover:text-bone"
                  }`}
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="link-line hidden text-[0.95rem] text-mist hover:text-bone xl:inline"
            >
              Contact
            </Link>
            <Link
              href="/reservation"
              className="btn btn-primary hidden !min-h-[42px] !px-5 text-sm sm:inline-flex xl:ml-4"
            >
              Réserver
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="relative z-[var(--z-raised)] inline-flex h-11 w-11 items-center justify-center text-bone transition-transform active:scale-95 xl:hidden"
            >
              <span className="sr-only">
                {open ? "Fermer le menu" : "Ouvrir le menu"}
              </span>
              <Icon name={open ? "close" : "menu"} size={26} />
            </button>
          </div>
        </nav>
      </header>
      <div
        id="menu-mobile"
        inert={!open}
        className={`fixed inset-0 z-[var(--z-menu)] flex flex-col bg-ink px-5 pb-10 pt-[calc(var(--nav-h)+2rem)] transition-[opacity,visibility] duration-300 ease-[var(--ease-out)] md:px-10 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((link, i) => (
            <li
              key={link.href}
              className="transition-[transform,opacity] duration-500 ease-[var(--ease-out)]"
              style={{
                transitionDelay: open ? `${60 + i * 40}ms` : "0ms",
                transform: open ? "none" : "translateY(16px)",
                opacity: open ? 1 : 0,
              }}
            >
              <Link
                ref={i === 0 ? firstLinkRef : undefined}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`block py-1.5 font-display text-[clamp(2.2rem,9vw,3.5rem)] leading-[1.1] ${
                  isActive(link.href) ? "text-clay" : "text-bone"
                }`}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-auto grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-6 text-mist">
          {menuExtras.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="inline-block py-1 hover:text-bone"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/reservation"
          onClick={() => setOpen(false)}
          className="btn btn-primary mt-8 w-full sm:hidden"
        >
          Réserver un séjour
        </Link>
      </div>
    </>
  );
}
