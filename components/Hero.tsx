"use client";

import { motion, type Variants } from "framer-motion";
import { PiCheckCircleFill } from "react-icons/pi";
import { Plate, Tier, ToppingArt, getLayout } from "./CakeArt";
import type { CakeLook } from "@/lib/cakes";

const HERO_LOOK: CakeLook = {
  tiers: 3,
  sponge: "#FBE3C8",
  frosting: "#FFF8F0",
  drip: "#F2A9BA",
  topping: "flowers",
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const PERKS = ["Baked to order", "Eggless on request", "Delivery across Dhaka"];

export default function Hero() {
  const { boxes, topY, cx } = getLayout(HERO_LOOK.tiers);

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-28">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-xl">
          <motion.h1
            variants={item}
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-cocoa sm:text-6xl lg:text-7xl"
          >
            Cakes baked slowly and frosted by hand.
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-md text-lg leading-relaxed text-cocoa-700">
            Small-batch cakes for birthdays, weddings and the days in between. Every order is baked fresh in Dhaka, the
            morning you need it.
          </motion.p>
          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#cakes"
              className="rounded-full bg-cocoa px-7 py-3.5 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-cocoa-700"
            >
              See our cakes
            </a>
            <a
              href="#order"
              className="rounded-full border border-cocoa/25 bg-cream-100 px-7 py-3.5 font-semibold text-cocoa transition hover:-translate-y-0.5 hover:border-cocoa/50"
            >
              Design your own
            </a>
          </motion.div>
          <motion.ul variants={item} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-cocoa-700">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <PiCheckCircleFill className="text-rose" aria-hidden />
                {perk}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-[6%] rounded-full bg-blush-100"
          />
          <div className="absolute inset-0 rounded-full border border-blush-200" aria-hidden />
          <svg viewBox="0 0 240 230" className="relative w-full" role="img" aria-label="A three-tier blush cake decorated with sugar flowers">
            <Plate />
            {boxes.map((box, i) => (
              <motion.g
                key={i}
                initial={{ y: -150, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.22, type: "spring", stiffness: 130, damping: 13 }}
              >
                <Tier box={box} look={HERO_LOOK} index={i} />
              </motion.g>
            ))}
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + boxes.length * 0.22 + 0.15, type: "spring", stiffness: 200, damping: 12 }}
              style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}
            >
              <ToppingArt kind={HERO_LOOK.topping} cx={cx} y={topY + 1} />
            </motion.g>
          </svg>
        </div>
      </div>
    </section>
  );
}
