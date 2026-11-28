"use client";

import { AnimatePresence, motion } from "framer-motion";
import { formatPrice, type Cake, type Category } from "@/lib/cakes";
import CakeArt from "./CakeArt";
import { useShop } from "./Providers";
import Reveal from "./Reveal";

export default function FeaturedCakes({ cakes, categories }: { cakes: Cake[]; categories: Category[] }) {
  const { category, setCategory, selectCake } = useShop();
  const visible = category === "all" ? cakes : cakes.filter((c) => c.category === category);
  const filters = [{ id: "all", name: "All cakes" }, ...categories.map((c) => ({ id: c.id, name: c.name }))];

  return (
    <section id="cakes" className="bg-cream-200/60 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-cocoa sm:text-5xl">
              Cakes people ask for by name
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-cocoa-700">
              Every cake can be made eggless, resized or recoloured. Start with one you like and we will adjust it.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter cakes by category">
            {filters.map((f) => {
              const active = category === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCategory(f.id)}
                  aria-pressed={active}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active ? "text-cream" : "bg-cream-100 text-cocoa-700 ring-1 ring-cocoa/10 hover:bg-blush-100"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-cocoa"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{f.name}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((cake) => (
              <motion.article
                key={cake.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-cream-100 ring-1 ring-cocoa/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_50px_-24px_rgba(75,46,36,0.4)] hover:ring-rose/40">
                  <div className="relative overflow-hidden bg-gradient-to-b from-blush-100 to-blush-50 px-10 pb-2 pt-8">
                    {cake.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-cocoa px-3 py-1 text-xs font-semibold text-cream">
                        {cake.badge}
                      </span>
                    )}
                    <CakeArt
                      look={cake.look}
                      title={`${cake.name} cake`}
                      className="mx-auto w-full max-w-[250px] origin-bottom transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-110"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-semibold text-cocoa">{cake.name}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-cocoa-700">{cake.description}</p>
                    <div className="mt-6 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-display text-2xl font-semibold text-cocoa">{formatPrice(cake.price)}</p>
                        <p className="text-sm text-cocoa-500">Serves {cake.serves}</p>
                      </div>
                      <a
                        href="#order"
                        onClick={() => selectCake(cake.id)}
                        className="rounded-full border border-cocoa/25 px-5 py-2.5 text-sm font-semibold text-cocoa transition-colors duration-300 group-hover:border-cocoa group-hover:bg-cocoa group-hover:text-cream"
                      >
                        Order this cake
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
