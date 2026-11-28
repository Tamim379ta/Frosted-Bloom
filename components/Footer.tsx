import { PiCakeFill, PiClock, PiFacebookLogo, PiInstagramLogo, PiMapPin, PiPhone, PiWhatsappLogo } from "react-icons/pi";

const EXPLORE = [
  { href: "#categories", label: "Occasions" },
  { href: "#cakes", label: "Featured cakes" },
  { href: "#order", label: "Custom orders" },
  { href: "#reviews", label: "Reviews" },
];

const SOCIAL = [
  { href: "https://instagram.com", label: "Instagram", Icon: PiInstagramLogo },
  { href: "https://facebook.com", label: "Facebook", Icon: PiFacebookLogo },
  { href: "https://wa.me/8801700000000", label: "WhatsApp", Icon: PiWhatsappLogo },
];

export default function Footer() {
  return (
    <footer className="bg-cocoa text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2 font-display text-3xl font-semibold italic">
            <PiCakeFill className="text-blush-300" aria-hidden />
            Frosted Bloom
          </a>
          <p className="mt-4 max-w-xs leading-relaxed text-cream/75">
            Small-batch cakes baked fresh in Dhaka for every kind of celebration.
          </p>
          <ul className="mt-6 flex gap-3">
            {SOCIAL.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-xl transition hover:-translate-y-0.5 hover:bg-blush-300 hover:text-cocoa"
                >
                  <Icon aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold">Visit the bakery</h3>
          <ul className="mt-5 space-y-4 text-cream/75">
            <li className="flex gap-3">
              <PiMapPin className="mt-1 shrink-0 text-lg text-blush-300" aria-hidden />
              House 12, Road 45, Gulshan 2, Dhaka 1212
            </li>
            <li className="flex gap-3">
              <PiClock className="mt-1 shrink-0 text-lg text-blush-300" aria-hidden />
              Saturday to Thursday, 10am to 9pm
            </li>
            <li className="flex gap-3">
              <PiPhone className="mt-1 shrink-0 text-lg text-blush-300" aria-hidden />
              +880 1700 000000
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold">Explore</h3>
          <ul className="mt-5 space-y-3">
            {EXPLORE.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-cream/75 transition-colors hover:text-blush-300">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-sm text-cream/60">
        © 2026 Frosted Bloom. All cakes baked to order.
      </div>
    </footer>
  );
}
