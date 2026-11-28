"use client";

import { motion } from "framer-motion";
import { PiBalloon, PiCake, PiCherries, PiCookie, PiFlowerTulip, PiHeart } from "react-icons/pi";
import type { IconType } from "react-icons";
import type { Cake, Category } from "@/lib/cakes";
import { useShop } from "./Providers";
import Reveal from "./Reveal";

const ICONS: Record<string, IconType> = {
  birthday: PiBalloon,
  wedding: PiFlowerTulip,
  anniversary: PiHeart,
  chocolate: PiCookie,
  fruit: PiCherries,
};

const TONES = [
  "bg-blush-100 hover:bg-blush-200 text-cocoa",
  "bg-cream-200 hover:bg-[#F6DFCB] text-cocoa",
  "bg-blush-200 hover:bg-blush-300 text-cocoa",
  "bg-cocoa hover:bg-cocoa-700 text-cream",
  "bg-blush-50 hover:bg-blush-100 text-cocoa",
];

export default function Categories({ categories, cakes }: { categories: Category[]; cakes: Cake[] }) {
  const { category, setCategory } = useShop();

  return (
    <section id="categories" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
      <Reveal className="max-w-2xl">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-cocoa sm:text-5xl">
          Find a cake for the occasion
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-cocoa-700">
          Choose a category and we will show you the cakes our bakers make most for it.
        </p>
      </Reveal>

      <motion.ul
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
      >
        {categories.map((cat, i) => {
          const Icon = ICONS[cat.id] ?? PiCake;
          const count = cakes.filter((c) => c.category === cat.id).length;
          const active = category === cat.id;
          return (
            <motion.li
              key={cat.id}
              variants={{
                hidden: { opacity: 0, scale: 0.92, y: 20 },
                show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <a
                href="#cakes"
                onClick={() => setCategory(cat.id)}
                aria-current={active ? "true" : undefined}
                className={`group flex h-full min-h-[210px] flex-col justify-between rounded-[28px] p-6 transition-colors duration-300 ${TONES[i % TONES.length]} ${
                  active ? "ring-2 ring-rose ring-offset-2 ring-offset-cream" : ""
                }`}
              >
                <Icon className="text-4xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" aria-hidden />
                <div>
                  <h3 className="font-display text-2xl font-semibold">{cat.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-80">{cat.blurb}</p>
                  <p className="mt-4 text-sm font-semibold">
                    {count} {count === 1 ? "cake" : "cakes"}
                  </p>
                </div>
              </a>
            </motion.li>
          );
        })}
      </motion.ul>
    </section>
  );
}
