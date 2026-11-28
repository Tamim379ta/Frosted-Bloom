"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PiCheckCircleFill } from "react-icons/pi";
import type { Cake, Category } from "@/lib/cakes";
import { useShop } from "./Providers";
import Reveal from "./Reveal";

const FLAVOURS = ["Vanilla", "Chocolate", "Red velvet", "Strawberry", "Lemon", "Salted caramel", "Coffee"];
const SIZES = [
  { value: "1 kg", note: "Serves 8-10" },
  { value: "2 kg", note: "Serves 16-20" },
  { value: "3 kg or more", note: "Serves 25+" },
  { value: "Tiered", note: "Weddings and events" },
];
const STEPS = [
  { title: "Tell us your idea", text: "Share the occasion, flavour, size and any colours or designs you have in mind." },
  { title: "We confirm within a day", text: "A baker replies with a design sketch, a final price and a delivery slot." },
  { title: "Pick up or get it delivered", text: "Your cake is baked the morning you need it and delivered fresh." },
];

type Summary = { name: string; date: string; flavour: string; size: string };

const inputClass =
  "mt-2 w-full rounded-2xl border border-cocoa/15 bg-cream-100 px-4 py-3 text-cocoa placeholder:text-cocoa-300 transition focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/30";

function Field({ label, error, children, htmlFor }: { label: string; error?: string; children: React.ReactNode; htmlFor: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-cocoa">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-sm text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function OrderForm({ cakes, categories }: { cakes: Cake[]; categories: Category[] }) {
  const { selectedCake } = useShop();
  const [minDate, setMinDate] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<Summary | null>(null);

  useEffect(() => {
    setMinDate(new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10));
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Record<string, string> = {};

    if (!v.name?.trim()) next.name = "Enter your name so we know who to confirm with.";
    if (!/^(\+?88)?01[3-9]\d{8}$/.test((v.phone ?? "").replace(/[\s-]/g, ""))) {
      next.phone = "Enter a Bangladeshi mobile number, like 01712 345678.";
    }
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) next.email = "Check the email address, it looks incomplete.";
    if (!v.date) next.date = "Pick the day you need the cake. We need two days' notice.";

    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setDone({
      name: v.name.trim(),
      date: new Date(v.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
      flavour: v.flavour,
      size: v.size,
    });
    form.reset();
  }

  return (
    <section id="order" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal from="left">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-cocoa sm:text-5xl">
            Dreaming of something different?
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-cocoa-700">
            Tell us what you have in mind and we will bake it. Custom orders need at least two days' notice.
          </p>
          <ol className="mt-10 space-y-7">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blush-200 font-display font-semibold text-cocoa">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-cocoa">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-cocoa-700">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal from="right" delay={0.1}>
          <div className="rounded-[32px] bg-blush-50 p-6 ring-1 ring-blush-200 sm:p-9">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center"
                  role="status"
                >
                  <PiCheckCircleFill className="mx-auto text-6xl text-rose" aria-hidden />
                  <h3 className="mt-5 font-display text-3xl font-semibold text-cocoa">Request received, {done.name}</h3>
                  <p className="mx-auto mt-3 max-w-sm leading-relaxed text-cocoa-700">
                    We will reply within one day with a design sketch and price for your {done.size.toLowerCase()}{" "}
                    {done.flavour.toLowerCase()} cake, needed on {done.date}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDone(null)}
                    className="mt-8 rounded-full bg-cocoa px-6 py-3 font-semibold text-cream transition hover:bg-cocoa-700"
                  >
                    Start another order
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <Field label="Your name" htmlFor="name" error={errors.name}>
                    <input id="name" name="name" autoComplete="name" className={inputClass} placeholder="Nusrat Jahan" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
                  </Field>
                  <Field label="Mobile number" htmlFor="phone" error={errors.phone}>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} placeholder="01712 345678" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Email (optional)" htmlFor="email" error={errors.email}>
                      <input id="email" name="email" type="email" autoComplete="email" className={inputClass} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
                    </Field>
                  </div>

                  <Field label="Occasion" htmlFor="occasion">
                    <select id="occasion" name="occasion" className={inputClass} defaultValue={categories[0]?.name}>
                      {categories.map((c) => (
                        <option key={c.id}>{c.name}</option>
                      ))}
                      <option>Something else</option>
                    </select>
                  </Field>
                  <Field label="Start from" htmlFor="inspiration">
                    <select id="inspiration" name="inspiration" key={selectedCake ?? "none"} className={inputClass} defaultValue={selectedCake ?? "none"}>
                      <option value="none">A fresh design</option>
                      {cakes.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Flavour" htmlFor="flavour">
                    <select id="flavour" name="flavour" className={inputClass} defaultValue="Vanilla">
                      {FLAVOURS.map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Needed on" htmlFor="date" error={errors.date}>
                    <input id="date" name="date" type="date" min={minDate} className={inputClass} aria-invalid={!!errors.date} aria-describedby={errors.date ? "date-error" : undefined} />
                  </Field>

                  <fieldset className="sm:col-span-2">
                    <legend className="text-sm font-semibold text-cocoa">Size</legend>
                    <div className="mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
                      {SIZES.map((s, i) => (
                        <label key={s.value} className="cursor-pointer">
                          <input type="radio" name="size" value={s.value} defaultChecked={i === 0} className="peer sr-only" />
                          <span className="block rounded-2xl border border-cocoa/15 bg-cream-100 px-3 py-3 text-center transition peer-checked:border-cocoa peer-checked:bg-cocoa peer-checked:text-cream peer-focus-visible:ring-2 peer-focus-visible:ring-rose">
                            <span className="block text-sm font-semibold">{s.value}</span>
                            <span className="block text-xs opacity-75">{s.note}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="sm:col-span-2">
                    <Field label="Message on the cake (optional)" htmlFor="message">
                      <input id="message" name="message" className={inputClass} placeholder="Happy birthday, Mimi" />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Design ideas and allergies" htmlFor="notes">
                      <textarea id="notes" name="notes" rows={4} className={inputClass} placeholder="Colours, themes, reference photos, nut allergies, eggless..." />
                    </Field>
                  </div>

                  <button
                    type="submit"
                    className="rounded-full bg-cocoa px-7 py-4 font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-cocoa-700 sm:col-span-2"
                  >
                    Request my custom cake
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
