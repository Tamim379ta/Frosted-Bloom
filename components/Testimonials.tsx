import { PiStarFill } from "react-icons/pi";
import Reveal from "./Reveal";

const FEATURED = {
  quote:
    "Our wedding cake was the first thing guests asked about. Three tiers, every flower handmade, and it tasted even better than it looked. Frosted Bloom made our day feel finished.",
  name: "Maliha Rahman",
  where: "Uttara, wedding cake",
};

const OTHERS = [
  {
    quote: "I ordered the Midnight Ganache for my husband's birthday. It was gone in an hour and my phone has not stopped buzzing with requests for the baker.",
    name: "Nusrat Jahan",
    where: "Dhanmondi, birthday",
  },
  {
    quote: "They made my daughter's cake eggless without a single compromise on flavour. It arrived on time, perfectly intact.",
    name: "Tanvir Ahmed",
    where: "Gulshan, birthday",
  },
];

function Stars() {
  return (
    <div className="flex gap-1 text-[#E8B04A]" aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <PiStarFill key={i} aria-hidden />
      ))}
    </div>
  );
}

function Person({ name, where, dark }: { name: string; where: string; dark?: boolean }) {
  return (
    <div className="mt-6 flex items-center gap-3">
      <span
        className={`grid h-11 w-11 place-items-center rounded-full font-display text-lg font-semibold ${
          dark ? "bg-blush-200 text-cocoa" : "bg-cocoa text-cream"
        }`}
        aria-hidden
      >
        {name[0]}
      </span>
      <div>
        <p className="font-semibold">{name}</p>
        <p className={`text-sm ${dark ? "text-cream/70" : "text-cocoa-500"}`}>{where}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-blush-100/70 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-cocoa sm:text-5xl">
            Kind words from the tables we have served
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal from="left">
            <figure className="flex h-full flex-col justify-between rounded-[32px] bg-cocoa p-8 text-cream sm:p-10">
              <div>
                <Stars />
                <blockquote className="mt-6 font-display text-2xl leading-snug sm:text-3xl">{FEATURED.quote}</blockquote>
              </div>
              <figcaption>
                <Person name={FEATURED.name} where={FEATURED.where} dark />
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid gap-6">
            {OTHERS.map((t, i) => (
              <Reveal key={t.name} from="right" delay={0.1 + i * 0.12}>
                <figure className="h-full rounded-[28px] bg-cream-100 p-7 ring-1 ring-cocoa/10">
                  <Stars />
                  <blockquote className="mt-4 leading-relaxed text-cocoa-700">{t.quote}</blockquote>
                  <figcaption className="text-cocoa">
                    <Person name={t.name} where={t.where} />
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
