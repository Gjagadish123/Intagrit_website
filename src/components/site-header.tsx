"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { PILLARS } from "@/lib/services";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

/**
 * Services dropdown. Opens on hover for pointer users and on click/Enter for
 * everyone else — hover alone would strand keyboard and touch users, since the
 * trigger is also a real link to the index.
 */
function ServicesMenu({ isActive }: { isActive: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Close on navigation — the panel would otherwise survive the route change.
  // Adjusted during render rather than in an effect, so it never paints a frame
  // with the stale menu still open.
  const [routeAtOpen, setRouteAtOpen] = useState(pathname);
  if (routeAtOpen !== pathname) {
    setRouteAtOpen(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-current={isActive ? "page" : undefined}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex cursor-pointer items-center gap-1 text-sm transition-colors duration-300 hover:text-gray-500",
          isActive && "underline decoration-orange decoration-2 underline-offset-[6px]"
        )}
      >
        Services
        <ChevronDown
          className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")}
          strokeWidth={2.5}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Services"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute top-full left-0 z-30 w-[320px] pt-3"
          >
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_12px_40px_rgba(14,17,22,0.12)]">
              {PILLARS.map((p) => (
                <Link
                  key={p.slug}
                  href={`/services/${p.slug}`}
                  role="menuitem"
                  className="group hover:bg-paper block rounded-xl px-3 py-2.5 transition-colors duration-200"
                >
                  <span className="group-hover:text-orange block min-w-0 text-sm leading-snug font-medium tracking-[-0.01em] transition-colors duration-200">
                    {p.title}
                  </span>
                </Link>
              ))}
              <Link
                href="/services"
                role="menuitem"
                className="hover:text-ink mt-1 block border-t border-gray-200 px-3 pt-3 pb-1.5 font-mono text-[10px] tracking-[0.14em] text-gray-600 uppercase transition-colors duration-200"
              >
                All services &amp; engagement models →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Scroll distance before the sticky bar slides in — roughly one header height. */
const STICK_AT = 160;

export function SiteHeader({ sticky = false }: { sticky?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  // ScrollSmoother transforms #smooth-content but leaves the native scrollbar
  // intact, so window.scrollY is still the source of truth here.
  useEffect(() => {
    if (!sticky) return;
    const onScroll = () => setStuck(window.scrollY > STICK_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sticky]);

  // While retracted the bar is fully out of the tab order and the a11y tree,
  // so it never shadows the inline header above it.
  const hidden = sticky && !stuck;

  return (
    <>
      <div
        {...(hidden ? { inert: true, "aria-hidden": true } : {})}
        className={cn(
          "mx-auto w-full max-w-[1440px] p-[clamp(8px,1.2vw,12px)]",
          sticky
            ? "fixed inset-x-0 top-0 z-40 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.25,.1,.25,1)] motion-reduce:transition-none"
            // Above the hero copy (z-20), or the Services menu opens underneath it.
            : "relative z-30",
          hidden && "pointer-events-none -translate-y-full opacity-0"
        )}
      >
        <nav
          aria-label={sticky ? "Main, compact" : "Main"}
          className={cn(
            "flex items-center justify-between rounded-full bg-white p-[5px]",
            sticky
              ? "shadow-[0_6px_24px_rgba(14,17,22,0.10)]"
              : "shadow-[0_1px_2px_rgba(14,17,22,0.05)]"
          )}
        >
          <div className="flex min-w-0 items-center gap-[clamp(12px,1.6vw,24px)]">
            <Link
              href="/"
              aria-label="IntaGrit Technology home"
              className="flex items-center pl-1.5"
            >
              {/* Full lockup — the wordmark is part of the artwork, so no text beside it. */}
              <Image
                src="/logo.webp"
                alt=""
                width={600}
                height={320}
                priority
                className="h-[clamp(44px,3.7vw,52px)] w-auto"
              />
            </Link>
            <div className="ml-1.5 hidden items-center gap-[clamp(14px,1.7vw,24px)] md:flex">
              {NAV_LINKS.map((l) => {
                const isActive = pathname === l.href || pathname.startsWith(`${l.href}/`);
                if (l.href === "/services") {
                  return <ServicesMenu key={l.href} isActive={isActive} />;
                }
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "text-sm transition-colors duration-300 hover:text-gray-500",
                      isActive && "underline decoration-orange decoration-2 underline-offset-[6px]"
                    )}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="hidden items-center gap-[clamp(12px,1.4vw,20px)] md:flex">
            <CtaLink href="/contact" variant="dark" compact>
              Book a discovery call
            </CtaLink>
          </div>
          <button
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="grid size-10 flex-none place-items-center rounded-full bg-ink text-white md:hidden"
          >
            <Menu className="size-[18px]" strokeWidth={2} />
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <div
            className="fixed inset-0 z-50 flex flex-col justify-end"
            data-screen-label="Mobile menu"
          >
            <motion.button
              aria-label="Close menu"
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute inset-0 cursor-default bg-black/60"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="relative m-3 max-h-[calc(100dvh-24px)] overflow-y-auto rounded-2xl bg-white p-5 pb-6"
            >
              <div className="mb-4 flex items-center justify-end">
                <button
                  aria-label="Close menu"
                  onClick={closeMenu}
                  className="grid size-10 place-items-center rounded-full bg-ink text-white"
                >
                  <X className="size-[18px]" strokeWidth={2} />
                </button>
              </div>
              <nav aria-label="Mobile" className="mb-7 flex flex-col gap-1">
                {NAV_LINKS.map((l) => (
                  <div key={l.href}>
                    <Link
                      href={l.href}
                      onClick={closeMenu}
                      className="block px-1 py-2 text-[28px] leading-8 font-medium tracking-[-0.02em]"
                    >
                      {l.label}
                    </Link>
                    {/* Practices sit inline rather than behind an accordion: a short
                        list is cheaper to scan than a tap to reveal. */}
                    {l.href === "/services" && (
                      <ul className="mt-1 mb-2 ml-1 flex flex-col gap-1 border-l border-gray-200 pl-4">
                        {PILLARS.map((p) => (
                          <li key={p.slug}>
                            <Link
                              href={`/services/${p.slug}`}
                              onClick={closeMenu}
                              className="block py-1 text-[15px] leading-snug text-gray-600"
                            >
                              {p.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </nav>
              <CtaLink href="/contact" variant="orange" onClick={closeMenu} className="w-full justify-between">
                Start a project
              </CtaLink>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
