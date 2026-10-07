"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const links = [
  { label: "INDEX", href: "#top" },
  { label: "WORK", href: "#work" },
  { label: "SYSTEMS", href: "#systems" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

/**
 * Operating-system header: transparent at rest, white + hairline border
 * after ~50px of scroll. Mobile opens a full-screen index panel instead
 * of a conventional hamburger dropdown.
 */
export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      window.dispatchEvent(new Event("lenis:stop"));
      document.body.style.overflow = "hidden";
    } else {
      window.dispatchEvent(new Event("lenis:start"));
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header
        className={cn("nav", (scrolled || open) && "is-scrolled", open && "is-open")}
      >
        <div className="flex h-14 items-center justify-between px-4 md:px-6">
          <div className="flex items-baseline gap-4">
            <a
              href="#top"
              className="text-[15px] font-bold tracking-[-0.03em] md:text-[17px]"
            >
              ZUNAID HASAN
            </a>
            <span className="label hidden opacity-50 md:inline">SYS/001</span>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="label transition-opacity duration-150 hover:opacity-50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <span className="label hidden sm:inline">
              ONLINE <span aria-hidden>●</span>
            </span>
            <button
              type="button"
              className="label md:hidden"
              aria-expanded={open}
              aria-controls="site-index"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "CLOSE ×" : "MENU +"}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-index"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-[90] flex flex-col bg-white pt-14 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.05 + i * 0.05,
                    ease: "easeOut",
                  }}
                  className="flex items-baseline justify-between border-t border-black px-4 py-5 text-4xl font-bold tracking-[-0.04em] last:border-b"
                >
                  {link.label}
                  <span className="label opacity-50">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <div className="flex items-center justify-between border-t border-black px-4 py-4">
              <span className="label">DHAKA / BD</span>
              <span className="label">SYS_STATUS: ONLINE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
