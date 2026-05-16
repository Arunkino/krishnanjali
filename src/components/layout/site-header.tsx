"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

type NavChild = { href: string; label: string; description?: string };
type NavItem = { href: string; label: string; children?: NavChild[] };

const primaryNav: NavItem[] = [
  {
    href: "/academy",
    label: "Academy",
    children: [
      { href: "/academy#legacy", label: "Our Legacy", description: "Since 1993" },
      { href: "/academy/director", label: "The Guru", description: "Smt. Preethy Sajeevan" },
      { href: "/academy/art-forms", label: "Art Forms", description: "Six classical traditions" },
      { href: "/academy/branches", label: "Branches", description: "Five homes across Kerala" },
      { href: "/academy/gallery", label: "Gallery", description: "Moments on stage" },
      { href: "/academy/admissions", label: "Admissions", description: "Begin your journey" },
    ],
  },
  { href: "/academy/director", label: "The Guru" },
  { href: "/academy/branches", label: "Branches" },
  {
    href: "/collections",
    label: "Collections",
    children: [
      { href: "/collections/costumes", label: "Costumes", description: "Stage costumes & sarees" },
      { href: "/collections/jewellery", label: "Jewellery", description: "Temple ornaments" },
      { href: "/collections/bridal", label: "Bridal", description: "Wedding ensembles" },
      { href: "/collections/rental", label: "Rental", description: "Hire for performance" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

const drawerNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/academy", label: "Academy" },
  { href: "/academy#legacy", label: "Our Legacy" },
  { href: "/academy/director", label: "Preethy Sajeevan" },
  { href: "/academy/art-forms", label: "Art Forms" },
  { href: "/academy/branches", label: "Branches" },
  { href: "/academy/gallery", label: "Gallery" },
  { href: "/academy/admissions", label: "Admissions" },
  { href: "/collections", label: "Collections" },
  { href: "/collections/costumes", label: "Costumes" },
  { href: "/collections/jewellery", label: "Jewellery" },
  { href: "/collections/bridal", label: "Bridal" },
  { href: "/collections/rental", label: "Rental" },
  { href: "/contact", label: "Contact" },
];

function DesktopNavItem({
  item,
  isActive,
  openKey,
  setOpenKey,
  reduce,
}: {
  item: NavItem;
  isActive: (href: string) => boolean;
  openKey: string | null;
  setOpenKey: (k: string | null) => void;
  reduce: boolean | null;
}) {
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const hasChildren = !!item.children?.length;
  const open = hasChildren && openKey === item.href;
  const active = isActive(item.href);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenKey(null), 120);
  };

  const openNow = () => {
    cancelClose();
    setOpenKey(item.href);
  };

  useEffect(() => () => cancelClose(), []);

  // Close on Escape when focus is inside this group
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && open) {
      setOpenKey(null);
      (containerRef.current?.querySelector("a") as HTMLElement | null)?.focus();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={hasChildren ? openNow : undefined}
      onMouseLeave={hasChildren ? scheduleClose : undefined}
      onFocus={hasChildren ? openNow : undefined}
      onBlur={
        hasChildren
          ? (e) => {
              if (!containerRef.current?.contains(e.relatedTarget as Node)) {
                scheduleClose();
              }
            }
          : undefined
      }
      onKeyDown={onKeyDown}
    >
      <Link
        href={item.href}
        aria-haspopup={hasChildren ? "menu" : undefined}
        aria-expanded={hasChildren ? open : undefined}
        className={cn(
          "inline-flex items-center gap-1.5 px-4 py-2 text-sm uppercase tracking-[0.15em] transition-colors",
          active ? "text-gold-300" : "text-gold-100/80 hover:text-gold-200",
        )}
      >
        {item.label}
        {hasChildren && (
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-300",
              open && "rotate-180",
            )}
            strokeWidth={2}
            aria-hidden="true"
          />
        )}
      </Link>

      {hasChildren && (
        <AnimatePresence>
          {open && (
            <motion.div
              role="menu"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[280px]",
              )}
            >
              <div
                className={cn(
                  "relative bg-maroon-900/97 backdrop-blur-md",
                  "border border-gold-500/25 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.55)]",
                )}
              >
                {/* Corner accents */}
                <span aria-hidden="true" className="absolute top-0 left-0 h-3 w-3 border-t border-l border-gold-400/70" />
                <span aria-hidden="true" className="absolute top-0 right-0 h-3 w-3 border-t border-r border-gold-400/70" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-gold-400/70" />
                <span aria-hidden="true" className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-gold-400/70" />

                <ul className="divide-y divide-gold-500/12 py-1.5">
                  {item.children!.map((child) => {
                    const childActive = isActive(child.href);
                    return (
                      <li key={child.href} role="none">
                        <Link
                          href={child.href}
                          role="menuitem"
                          className={cn(
                            "group flex flex-col px-5 py-3 transition-colors border-l-2",
                            childActive
                              ? "border-gold-300 bg-gold-400/[0.06]"
                              : "border-transparent hover:bg-gold-400/[0.04] hover:border-gold-400/60",
                          )}
                        >
                          <span
                            className={cn(
                              "text-[12px] tracking-[0.22em] uppercase",
                              childActive
                                ? "text-gold-300"
                                : "text-gold-100/90 group-hover:text-gold-200",
                            )}
                          >
                            {child.label}
                          </span>
                          {child.description && (
                            <span
                              className={cn(
                                "mt-1 font-display italic text-[13px] leading-snug",
                                childActive ? "text-gold-100/80" : "text-gold-100/55 group-hover:text-gold-100/75",
                              )}
                            >
                              {child.description}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > 80);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenKey(null);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.includes("#")) {
      const base = href.split("#")[0];
      return pathname === base;
    }
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background,backdrop-filter,border-color,box-shadow] duration-300",
          scrolled
            ? "bg-maroon-900/95 backdrop-blur-md border-b border-gold-500/20 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.4)]"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10 h-16 md:h-20">
          <Link
            href="/"
            className="font-display text-2xl md:text-3xl tracking-wide text-gold-300 hover:text-gold-200 transition-colors"
            aria-label="Krishnanjali home"
          >
            Krishnanjali
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {primaryNav.map((item) => (
              <DesktopNavItem
                key={item.href + ":" + item.label}
                item={item}
                isActive={isActive}
                openKey={openKey}
                setOpenKey={setOpenKey}
                reduce={reduce}
              />
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="md:hidden inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/40 text-gold-300 hover:bg-gold-400/10"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: [0.32, 0.72, 0, 1], duration: 0.42 }}
              className="fixed inset-y-0 right-0 z-50 w-[86%] max-w-sm bg-maroon-900 border-l border-gold-500/20 shadow-2xl md:hidden flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-gold-500/20">
                <span className="font-display text-xl text-gold-300">Krishnanjali</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/40 text-gold-300 hover:bg-gold-400/10"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-2 py-4" aria-label="Mobile">
                <ul className="flex flex-col divide-y divide-gold-500/15">
                  {drawerNav.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "block min-h-12 px-4 py-3 text-base tracking-wide border-l-2 transition-colors",
                            active
                              ? "border-gold-300 text-gold-300 bg-gold-400/5"
                              : "border-transparent text-gold-100 hover:text-gold-300 hover:bg-gold-400/5",
                          )}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="px-6 py-5 border-t border-gold-500/20 text-xs text-gold-100/60 tracking-wide">
                Est. 1993 · Kunnamkulam, Kerala
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
