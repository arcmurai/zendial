"use client";

/*
  ZenDial — Minimal Phone Landing Page (single-file React)
  - Next.js App Router ready (client component)
  - Tailwind + Framer Motion + lucide-react
  - Replace CHECKOUT_URL with your Stripe/Shopify link
*/

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  BatteryCharging,
  Flashlight,
  Volume2,
  ShieldCheck,
  Plug,
  Smartphone,
  Phone,
  Star,
  ShoppingCart,
  Truck,
  Globe2,
  Lock,
  ChevronRight,
  Layers,
  Timer,
} from "lucide-react";

/* ---------- Config ---------- */
const BRAND = { name: "ZenDial", tagline: "Lose the noise. Keep the life." };

const CHECKOUT_URL = "#"; // TODO: replace with your checkout link

const COLORS: Record<string, string> = {
  Black: "#0b0f17",
  Blue: "#13223b",
  Green: "#163025",
  Red: "#3b1111",
};

type Model = {
  key: "go" | "pro";
  name: string;
  sub: string;
  price: number;
  bullets: string[];
  heroImg: string;
  spec: Record<string, string>;
};

const MODELS: Model[] = [
  {
    key: "go",
    name: "ZenDial Go",
    sub: "Talk & Text keypad phone",
    price: 39,
    bullets: [
      "Dual SIM, GSM 850/900/1800/1900",
      "1.77–2.0\" display, big keypad",
      "32MB + 32MB (microSD up to 16GB)",
      "Type-C charging, FM/MP3/Bluetooth",
      "F30 loud speaker, bright torch",
    ],
    heroImg:
    "/images/pro-black.jpg",
    spec: {
      size: "113×42×14.7mm",
      camera: "0.08MP (optional)",
      battery: "All-day talk | Standby days",
      tcard: "microSD up to 16GB",
    },
  },
  {
    key: "pro",
    name: "ZenDial Pro",
    sub: 'Hybrid minimal phone (3.5" touch + keypad)',
    price: 79,
    bullets: [
      "Dual SIM • 4G LTE B1/B3/B5/B7/B8/B28",
      '3.5" touch screen + physical keypad',
      "2GB/16GB or 3GB/32GB storage",
      "Front 2MP / Rear 5MP cameras",
      "2500mAh battery • Big torch",
    ],
    heroImg:
    "/images/zendial-pro.jpg",
    spec: {
      chipset: "MTK6739 (2-core)",
      screen: '3.5" touchscreen',
      size: "151.2×63.2×15mm",
      battery: "2500mAh (BL-25B1)",
      os: "Android 10.1 (locked down)",
    },
  },
];

const BENEFITS = [
  {
    icon: BatteryCharging,
    title: "Days of battery",
    text: "Power-sip hardware + small screens = real standby life.",
  },
  {
    icon: Smartphone,
    title: "Distraction-free",
    text: "No doomscrolling. Call, text, torch, music. That’s it.",
  },
  { icon: Layers, title: "Dual SIM", text: "Work + personal numbers on one device." },
  { icon: Volume2, title: "Loud speaker", text: "F30 class speaker for clear calls anywhere." },
  { icon: Flashlight, title: "Big torch", text: "A real top-mounted flashlight you’ll actually use." },
  { icon: Plug, title: "Type-C", text: "Modern port. One cable for everything." },
];

const FAQ = [
  {
    q: "Will my SIM work?",
    a: "ZenDial Go supports GSM 850/900/1800/1900. ZenDial Pro adds 4G LTE (B1/B3/B5/B7/B8/B28). Check with your carrier for 2G/4G availability.",
  },
  {
    q: "How long does the battery last?",
    a: "Standby is measured in days, not hours. Real usage varies, but most users charge every few days.",
  },
  { q: "Returns & warranty?", a: "30-day no-questions return. 12-month limited warranty." },
  {
    q: "Can I hotspot or install apps?",
    a: "No. ZenDial is built for focus — calls, texts, music, torch, and simple tools only.",
  },
];

/* ---------- Helpers ---------- */
const currency = (n: number) => `$${n}`;

/* ---------- UI ---------- */
export default function Page() {
  const [model, setModel] = React.useState<Model>(MODELS[0]);
  const [color, setColor] = React.useState<keyof typeof COLORS>("Black");
  const [qty, setQty] = React.useState(1);

  const buy = () => {
    const url = `${CHECKOUT_URL}?model=${model.key}&color=${color}&qty=${qty}`;
    window.location.href = url;
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-white selection:bg-white/10">
      {/* Top promo */}
      <div className="w-full bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-blue-500/10 border-b border-white/10 text-center text-xs py-2">
        <span className="inline-flex items-center gap-2">
          <Timer className="size-3" /> Limited launch: free Type-C cable + 30-day returns
        </span>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur bg-[#090d16]/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="size-8 rounded-xl grid place-items-center bg-white/5 border border-white/10">
              <Phone className="size-4 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wide">{BRAND.name}</div>
              <div className="text-[10px] text-white/60 -mt-0.5 tracking-widest">FOCUS PHONE</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#why" className="hover:text-white">
              Why {BRAND.name}
            </a>
            <a href="#models" className="hover:text-white">
              Models
            </a>
            <a href="#specs" className="hover:text-white">
              Specs
            </a>
            <a href="#faq" className="hover:text-white">
              FAQ
            </a>
          </nav>
          <button
            onClick={buy}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-400 text-black px-4 py-2 text-sm font-semibold shadow hover:shadow-lg"
          >
            <ShoppingCart className="size-4" /> Buy now
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 pt-12 md:pt-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl font-semibold leading-tight"
            >
              {BRAND.tagline}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="mt-3 text-lg md:text-xl text-white/90"
            >
              A tiny phone for a big life. Calls, texts, music, torch — and days of battery. No
              feeds, no dopamine traps.
            </motion.p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={buy}
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-400 text-black px-5 py-3 text-sm font-semibold shadow hover:shadow-lg"
              >
                <ShoppingCart className="size-4" /> Get {model.name}
              </button>
              <a
                href="#why"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-3 text-sm text-white/80 hover:bg-white/5"
              >
                Learn more <ChevronRight className="size-4" />
              </a>
            </div>
            <div className="mt-5 flex items-center gap-4 text-white/70 text-xs">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4" /> 12-month warranty
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="size-4" /> Worldwide shipping
              </span>
              <span className="inline-flex items-center gap-2">
                <Lock className="size-4" /> Secure checkout
              </span>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[3/5] w-full rounded-3xl bg-gradient-to-br from-[#0c1426] to-[#0a0f1b] border border-white/10 shadow-2xl overflow-hidden">
              <img
                src={model.heroImg}
                alt="Phone"
                className="w-full h-full object-cover mix-blend-screen opacity-90"
              />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white/5 border border-white/10 rounded-full px-4 py-1 text-xs backdrop-blur">
              Showing: {model.name}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section id="why" className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold">Why people switch to {BRAND.name}</h2>
          <p className="text-white/70 mt-1">Designed to reduce screen time without disconnecting from life.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-black to-[#0b1220] p-5"
            >
              <div className="size-9 rounded-xl grid place-items-center bg-white/5 border border-white/10 mb-3">
                <Icon className="size-5 text-emerald-400" />
              </div>
              <div className="font-semibold">{title}</div>
              <p className="text-sm text-white/70 mt-1">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Model Switcher */}
      <section id="models" className="max-w-6xl mx-auto px-4 md:px-8 pb-4">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Choose your model</h2>
            <p className="text-white/70 text-sm mt-1">Simple keypad (Go) or hybrid touchscreen (Pro)</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {MODELS.map((m) => (
            <button
              key={m.key}
              onClick={() => setModel(m)}
              className={`text-left rounded-2xl border ${
                model.key === m.key ? "border-emerald-400/60" : "border-white/10"
              } bg-gradient-to-br from-black to-[#0a1020] p-5 group hover:border-white/30`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-white font-semibold">{m.name}</div>
                  <div className="text-xs text-white/60">{m.sub}</div>
                </div>
                <div className="text-sm font-semibold bg-white text-black rounded-full px-3 py-1">
                  {currency(m.price)}
                </div>
              </div>
              <ul className="text-sm text-white/80 mt-3 space-y-1.5">
                {m.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-emerald-400 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>
      </section>

      {/* Sticky Buy Bar */}
      <div className="sticky bottom-3 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="rounded-2xl border border-white/10 bg-[#0c1222]/90 backdrop-blur p-3 flex flex-wrap items-center gap-3">
            <div className="grow">
              <div className="text-sm">{model.name}</div>
              <div className="text-xs text-white/60">{model.sub}</div>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {Object.keys(COLORS).map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c as keyof typeof COLORS)}
                  title={c}
                  className={`size-6 rounded-full border ${
                    color === (c as keyof typeof COLORS) ? "border-white" : "border-white/20"
                  }`}
                  style={{ background: COLORS[c] }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <select
                value={qty}
                onChange={(e) => setQty(parseInt(e.target.value))}
                className="bg-[#0b1120] border border-white/15 rounded-xl px-3 py-2"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <div className="text-lg font-semibold">{currency(model.price * qty)}</div>
              <button
                onClick={buy}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 text-black px-4 py-2 font-semibold"
              >
                <ShoppingCart className="size-4" /> Checkout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Specs & Comparison */}
      <section id="specs" className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h3 className="text-xl font-semibold mb-3">Key specs</h3>
            <div className="rounded-2xl border border-white/10 overflow-hidden">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-white/10">
                  {Object.entries(model.spec).map(([k, v]) => (
                    <tr key={k} className="bg-black/20">
                      <td className="px-4 py-3 text-white/60 capitalize">{k}</td>
                      <td className="px-4 py-3">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">A phone that gives back your time</h3>
            <div className="rounded-2xl border border-white/10 p-5 bg-gradient-to-br from-black to-[#0b1220]">
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <Star className="size-4 text-emerald-400 mt-0.5" /> Average smartphone users
                  unlock their phones 100+ times a day. ZenDial removes the itch to check.
                </li>
                <li className="flex items-start gap-2">
                  <Star className="size-4 text-emerald-400 mt-0.5" /> Real buttons you can press
                  without looking — drive, hike, or focus at work.
                </li>
                <li className="flex items-start gap-2">
                  <Star className="size-4 text-emerald-400 mt-0.5" /> Keep your main smartphone for
                  maps/photos. Use ZenDial as your primary number or weekend detox.
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-3 mt-4 gap-3 text-center text-xs text-white/70">
              <div className="rounded-xl border border-white/10 p-3">
                <div className="font-semibold text-white">30+ hrs</div>
                <div>Talk time*</div>
              </div>
              <div className="rounded-xl border border-white/10 p-3">
                <div className="font-semibold text-white">Days</div>
                <div>Standby</div>
              </div>
              <div className="rounded-xl border border-white/10 p-3">
                <div className="font-semibold text-white">
                  <span className="align-super">$</span>
                  {model.price}
                </div>
                <div>Launch price</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof strip */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 pb-6">
        <div className="rounded-2xl border border-white/10 bg-[#0c1222] p-4 grid sm:grid-cols-3 gap-3 text-sm text-white/80">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-emerald-400" /> 12-month warranty
          </div>
          <div className="flex items-center gap-2">
            <Truck className="size-4 text-emerald-400" /> Dispatch in 48 hours
          </div>
          <div className="flex items-center gap-2">
            <Globe2 className="size-4 text-emerald-400" /> Ships worldwide
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-6xl mx-auto px-4 md:px-8 py-10">
        <h3 className="text-2xl md:text-3xl font-semibold mb-4">FAQ</h3>
        <div className="divide-y divide-white/10 rounded-2xl border border-white/10 overflow-hidden">
          {FAQ.map((item, i) => (
            <details key={i} className="group bg-black/20 open:bg-black/30">
              <summary className="list-none cursor-pointer select-none px-4 py-4 flex items-center justify-between">
                <span className="font-medium">{item.q}</span>
                <ChevronRight className="size-4 transition-transform group-open:rotate-90" />
              </summary>
              <div className="px-4 pb-4 text-white/80 text-sm">{item.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* Shipping & Returns */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 pb-12">
        <div className="rounded-2xl border border-white/10 p-5 grid md:grid-cols-3 gap-5 bg-gradient-to-br from-black to-[#0b1220]">
          <div>
            <div className="font-semibold mb-1">Shipping</div>
            <p className="text-sm text-white/80">
              Orders leave our warehouse within 48 hours. Tracking provided. Typical delivery 4–10
              business days depending on region.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-1">Returns</div>
            <p className="text-sm text-white/80">
              Try ZenDial for 30 days. If it’s not for you, send it back for a full refund — no
              questions.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-1">Support</div>
            <p className="text-sm text-white/80">
              Email hello@zendial.co. We typically respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 text-xs text-white/60 grid sm:grid-cols-2">
          <div>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</div>
          <div className="sm:text-right space-x-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Refunds</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
