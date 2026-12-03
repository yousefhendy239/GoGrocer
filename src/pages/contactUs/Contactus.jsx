import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Headphones,
  Clock,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Leaf,
  Sun,
  Moon,
  ShoppingBasket,
  Apple,
  Carrot,
} from "lucide-react";

const THEME_KEY = "gogrocer-theme";

const FAQS = [
  {
    q: "How can I track my order?",
    a: "Open your account, go to My Orders and select your order. You will see its current status and the estimated delivery time.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept credit and debit cards, as well as cash on delivery for eligible orders.",
  },
  {
    q: "What is your delivery policy?",
    a: "We deliver fresh groceries to your door within our service area. Delivery times are shown at checkout before you confirm your order.",
  },
];

const CONTACTS = [
  { icon: Mail, label: "Email", value: "support@gogrocer.com" },
  { icon: Phone, label: "Phone", value: "(555) 014-2026" },
  { icon: MapPin, label: "Store Address", value: "24 Market Lane, Greenfield" },
];

const THEMES = {
  dark: {
    page: "bg-[#07150F] text-[#F5F0E5]",
    card: "bg-[#192D22] border-[#2B4032]",
    secondary: "bg-[#0D1B14]",
    secondaryHover: "hover:bg-[#12261b]",
    border: "border-[#2B4032]",
    divide: "bg-[#2B4032]",
    text: "text-[#F5F0E5]",
    muted: "text-[#B8B8A7]",
    accent: "text-[#F47A3C]",
    accentBg: "bg-[#F47A3C] hover:bg-[#ff8a4d]",
    accentSoft: "bg-[#F47A3C]/15 text-[#F47A3C]",
    iconCircle: "bg-[#0D1B14] text-[#F47A3C] border-[#2B4032]",
    badge: "bg-[#192D22] border-[#2B4032] text-[#F5F0E5]",
    toggle: "bg-[#192D22] border-[#2B4032] text-[#F47A3C] hover:bg-[#223a2b]",
    decor: "text-[#F5F0E5]/5",
    glow: "bg-[#F47A3C]/10",
    focus: "focus-visible:ring-[#F47A3C] focus-visible:ring-offset-[#07150F]",
  },
  light: {
    page: "bg-[#F7F5EF] text-[#17251C]",
    card: "bg-[#FFFFFF] border-[#D9DED5]",
    secondary: "bg-[#F0EFE8]",
    secondaryHover: "hover:bg-[#e7e6dc]",
    border: "border-[#D9DED5]",
    divide: "bg-[#D9DED5]",
    text: "text-[#17251C]",
    muted: "text-[#68736A]",
    accent: "text-[#E96F35]",
    accentBg: "bg-[#E96F35] hover:bg-[#d9622a]",
    accentSoft: "bg-[#E96F35]/10 text-[#E96F35]",
    iconCircle: "bg-[#F0EFE8] text-[#E96F35] border-[#D9DED5]",
    badge: "bg-[#FFFFFF] border-[#D9DED5] text-[#17251C]",
    toggle: "bg-[#FFFFFF] border-[#D9DED5] text-[#E96F35] hover:bg-[#F0EFE8]",
    decor: "text-[#17251C]/5",
    glow: "bg-[#E96F35]/10",
    focus: "focus-visible:ring-[#E96F35] focus-visible:ring-offset-[#F7F5EF]",
  },
};

export default function Contact() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === "light" || saved === "dark" ? saved : "dark";
    } catch {
      return "dark";
    }
  });
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  const t = THEMES[theme];
  const isDark = theme === "dark";

  const toggleTheme = () => setTheme(isDark ? "light" : "dark");
  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

  return (
    <main
      className={`relative min-h-screen w-full overflow-hidden px-4 py-10 transition-colors duration-300 sm:px-6 lg:px-8 lg:py-14 ${t.page}`}
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className={`absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full blur-3xl sm:h-96 sm:w-96 ${t.glow}`}
        />
        <Leaf
          className={`absolute -left-8 top-16 h-40 w-40 rotate-45 sm:h-56 sm:w-56 ${t.decor}`}
        />
        <Leaf
          className={`absolute -right-8 top-10 h-40 w-40 -rotate-45 -scale-x-100 sm:h-56 sm:w-56 ${t.decor}`}
        />
        <Carrot
          className={`absolute bottom-24 left-6 hidden h-24 w-24 -rotate-12 lg:block ${t.decor}`}
        />
        <Apple
          className={`absolute bottom-16 right-10 hidden h-24 w-24 rotate-12 lg:block ${t.decor}`}
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        {/* ============ Header ============ */}
        <header className="relative flex flex-col items-center text-center">
          <div className="mb-6 flex w-full justify-end">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${t.toggle} ${t.focus}`}
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          </div>

          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${t.badge}`}
          >
            <Leaf className={`h-4 w-4 ${t.accent}`} />
            Get in Touch
          </span>

          <div className="mt-5 flex w-full items-center justify-center gap-4 sm:gap-6">
            <span
              className={`hidden h-px max-w-[10rem] flex-1 sm:block ${t.divide}`}
            />
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Contact <span className={t.accent}>Us</span>
            </h1>
            <span
              className={`hidden h-px max-w-[10rem] flex-1 sm:block ${t.divide}`}
            />
          </div>

          <p className={`mt-4 max-w-xl text-base sm:text-lg ${t.muted}`}>
            We'd love to hear from you! Feel free to reach out anytime.
          </p>
        </header>

        {/* ============ Contact information ============ */}
        <section className="mt-10 grid items-center gap-6 lg:grid-cols-[1.6fr_1fr]">
          <article
            className={`rounded-3xl border p-6 shadow-lg transition-colors duration-300 sm:p-8 ${t.card} ${isDark ? "shadow-black/30" : "shadow-black/5"}`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border sm:h-16 sm:w-16 ${t.iconCircle}`}
              >
                <Mail className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
              <div>
                <h2 className="text-xl font-semibold sm:text-2xl">
                  Contact Information
                </h2>
                <p className={`mt-1 text-sm ${t.muted}`}>
                  You can reach us through the following channels:
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0">
              {CONTACTS.map(({ icon: Icon, label, value }, i) => (
                <div
                  key={label}
                  className={`flex flex-col items-center gap-2 px-3 py-3 text-center sm:py-1 ${
                    i > 0
                      ? `border-t sm:border-l sm:border-t-0 ${t.border}`
                      : ""
                  }`}
                >
                  <Icon className={`h-7 w-7 ${t.accent}`} />
                  <span className="text-sm font-semibold">{label}</span>
                  <span className={`break-words text-sm ${t.muted}`}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* Decorative grocery illustration */}
          <div className="flex items-center justify-center" aria-hidden="true">
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
              <div className={`absolute inset-0 rounded-full ${t.glow}`} />
              <div
                className={`relative flex h-32 w-32 items-center justify-center rounded-full border sm:h-40 sm:w-40 ${t.iconCircle}`}
              >
                <ShoppingBasket className="h-14 w-14 sm:h-20 sm:w-20" />
              </div>
              <Apple
                className={`absolute left-2 top-4 h-8 w-8 -rotate-12 ${t.accent}`}
              />
              <Carrot
                className={`absolute bottom-4 right-2 h-9 w-9 rotate-12 ${t.accent}`}
              />
              <Leaf className={`absolute right-4 top-2 h-7 w-7 ${t.accent}`} />
            </div>
          </div>
        </section>

        {/* ============ Support + FAQ ============ */}
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Customer support */}
          <article
            className={`relative flex flex-col gap-5 overflow-hidden rounded-3xl border p-6 shadow-lg transition-colors duration-300 sm:flex-row sm:p-8 ${t.card} ${isDark ? "shadow-black/30" : "shadow-black/5"}`}
          >
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border sm:h-20 sm:w-20 ${t.iconCircle}`}
            >
              <Headphones className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>

            <div className="flex flex-col items-start">
              <h2 className="text-xl font-semibold sm:text-2xl">
                Customer Support
              </h2>
              <h3 className="mt-1 text-base font-medium">
                We're here to help!
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed sm:text-base ${t.muted}`}
              >
                Our support team is available to answer your questions and
                assist you.
              </p>

              <button
                type="button"
                className={`mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${t.accentBg} ${t.focus}`}
              >
                Contact Support
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          {/* FAQ */}
          <article
            className={`flex flex-col gap-5 rounded-3xl border p-6 shadow-lg transition-colors duration-300 sm:flex-row sm:p-8 ${t.card} ${isDark ? "shadow-black/30" : "shadow-black/5"}`}
          >
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border sm:h-20 sm:w-20 ${t.iconCircle}`}
            >
              <span className="text-3xl font-bold leading-none sm:text-4xl">
                ?
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-semibold sm:text-2xl">
                Frequently Asked Questions (FAQ)
              </h2>
              <p className={`mt-1 text-sm ${t.muted}`}>
                Find quick answers to common questions:
              </p>

              <ul className="mt-4 space-y-2">
                {FAQS.map((item, i) => {
                  const open = openFaq === i;
                  return (
                    <li
                      key={item.q}
                      className={`overflow-hidden rounded-xl border transition-colors duration-300 ${t.secondary} ${open ? t.border : "border-transparent"}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(i)}
                        aria-expanded={open}
                        className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset ${t.secondaryHover} ${t.focus}`}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-300 ${t.accent} ${open ? "rotate-180" : "rotate-0"}`}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          open
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p
                            className={`px-4 pb-4 text-sm leading-relaxed ${t.muted}`}
                          >
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        </section>

        {/* ============ Working hours ============ */}
        <section
          className={`mt-6 flex w-full flex-col gap-5 rounded-3xl border p-6 shadow-lg transition-colors duration-300 sm:flex-row sm:items-center sm:p-8 ${t.card} ${isDark ? "shadow-black/30" : "shadow-black/5"}`}
        >
          <div
            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border sm:h-20 sm:w-20 ${t.iconCircle}`}
          >
            <Clock className="h-8 w-8 sm:h-10 sm:w-10" />
          </div>

          <div>
            <h2 className="text-xl font-semibold sm:text-2xl">Working Hours</h2>
            <p className={`mt-1 text-sm ${t.muted}`}>
              We're available during the following hours:
            </p>

            <div
              className={`mt-3 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl px-4 py-2 text-sm font-medium transition-colors duration-300 sm:rounded-full ${t.secondary}`}
            >
              <CalendarDays className={`h-4 w-4 ${t.accent}`} />
              <span>Saturday – Thursday</span>
              <span className={`hidden sm:inline ${t.muted}`}>|</span>
              <span>9:00 AM – 10:00 PM</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
