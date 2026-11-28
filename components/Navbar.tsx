"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { PiCakeFill, PiList, PiX } from "react-icons/pi";

const LINKS = [
  { href: "#categories", label: "Occasions" },
  { href: "#cakes", label: "Cakes" },
  { href: "#order", label: "Custom order" },
  { href: "#reviews", label: "Reviews" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  function goTo(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    window.setTimeout(() => {
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", href);
    }, 320);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-cream/85 shadow-[0_1px_0_rgba(75,46,36,0.08)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-[3px] origin-left bg-rose" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 font-display text-2xl font-semibold italic text-cocoa">
          <PiCakeFill className="text-rose" aria-hidden />
          Frosted Bloom
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-[15px] font-medium text-cocoa-700 transition-colors hover:text-rose-600">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#order"
              className="rounded-full bg-cocoa px-5 py-2.5 text-[15px] font-semibold text-cream transition hover:bg-cocoa-700"
            >
              Order a cake
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center rounded-full text-2xl text-cocoa md:hidden"
        >
          {open ? <PiX /> : <PiList />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden px-5 pb-5 md:hidden"
          >
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => goTo(e, link.href)}
                  className="block border-b border-cocoa/10 py-3.5 font-display text-xl text-cocoa"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="#order"
                onClick={(e) => goTo(e, "#order")}
                className="block rounded-full bg-cocoa py-3.5 text-center font-semibold text-cream"
              >
                Order a cake
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}