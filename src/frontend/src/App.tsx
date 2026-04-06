import { useEffect, useState } from "react";

// ── Helpers ──────────────────────────────────────────────────────────────────
const GOLD = "#F5C518";
const NAVY = "#0A2463";
const NAVY_CARD = "#0E2F73";
const NAVY_LIGHT = "#1034A6";
const GREY = "#4B5563";
const GREY_DARK = "#1F2937";
const GREY_LIGHT = "#F3F4F6";
const GREY_CARD = "#374151";
const WA_GREEN = "#25D366";
const WA_INDIA = "https://wa.me/919345450240";
const WA_INTL = "https://wa.me/919894082735";

function useScrollAnimation() {
  useEffect(() => {
    const els = document.querySelectorAll(".anim-hidden");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("anim-visible");
          }
        }
      },
      { threshold: 0.1 },
    );
    for (const el of els) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
}

function WaButton({
  href,
  children,
  large = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  large?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95 ${
        large ? "px-8 py-4 text-lg" : "px-5 py-2.5 text-sm"
      } ${className}`}
      style={{ backgroundColor: WA_GREEN, color: "#fff" }}
    >
      {children}
    </a>
  );
}

function GoldButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-semibold rounded-full px-6 py-2.5 text-sm transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95 ${className}`}
      style={{ backgroundColor: GOLD, color: NAVY }}
    >
      {children}
    </a>
  );
}

function NavyButton({
  href,
  children,
  large = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  large?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95 ${
        large ? "px-8 py-4 text-lg" : "px-5 py-2.5 text-sm"
      } ${className}`}
      style={{ backgroundColor: NAVY, color: "#fff" }}
    >
      {children}
    </a>
  );
}

// ── NAVIGATION ───────────────────────────────────────────────────────────────
function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Puducherry", href: "#discover-puducherry" },
    { label: "Packages", href: "#puducherry-packages" },
    { label: "Destinations", href: "#destinations" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-lg" : ""
      }`}
      style={{
        backgroundColor: scrolled ? NAVY : `${NAVY}ee`,
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 flex-shrink-0"
            data-ocid="nav.link"
          >
            <img
              src="/assets/uploads/image-019d39e9-eaf2-70fc-b7e1-9d762290ff1b-1.png"
              alt="SRB Travels & Tours Logo"
              className="h-12 w-auto"
            />
            <span
              className="font-bold text-lg hidden sm:block"
              style={{ color: GOLD }}
            >
              SRB Travels &amp; Tours
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-200"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <GoldButton href={WA_INDIA}>📞 Book Now</GoldButton>
          </div>

          {/* Hamburger */}
          <button
            type="button"
            className="lg:hidden text-white p-2 rounded-md"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            className="lg:hidden pb-4 border-t"
            style={{ borderColor: `${GOLD}33` }}
            data-ocid="nav.dropdown_menu"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block py-3 px-2 text-white/80 hover:text-white font-medium"
                onClick={() => setMenuOpen(false)}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3">
              <GoldButton href={WA_INDIA} className="w-full justify-center">
                📞 Book Now
              </GoldButton>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// ── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&q=80')",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(0,0,0,0.50)" }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: `linear-gradient(to top, ${NAVY}, transparent)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <p
          className="text-sm font-semibold tracking-widest uppercase mb-4"
          style={{ color: GOLD }}
        >
          For All Your Travel Needs!
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
          Plan Your Perfect Trip with{" "}
          <span style={{ color: GOLD }}>SRB Travels &amp; Tours</span>
        </h1>
        <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Discover Puducherry — The French Riviera of India. Cobblestone
          streets, colonial charm, pristine beaches &amp; spiritual serenity.
          Let Puducherry&apos;s own travel experts plan your perfect escape.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <WaButton
            href={`${WA_INDIA}?text=Hi%2C%20I%20want%20to%20plan%20a%20trip.%20Please%20assist.`}
            large
          >
            🇮🇳 Plan My Trip (India)
          </WaButton>
          <WaButton
            href={`${WA_INTL}?text=Hi%2C%20I%20want%20to%20plan%20an%20international%20trip.%20Please%20assist.`}
            large
            className="opacity-90"
          >
            🌍 Plan My International Trip
          </WaButton>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          {[
            "✔ 4.8 Star Rated",
            "✔ 150+ Happy Customers",
            "✔ Fast & Reliable Service",
          ].map((badge) => (
            <span key={badge} className="text-white/70 font-medium">
              <span style={{ color: GOLD }}>{badge.split(" ")[0]}</span>{" "}
              {badge.slice(2)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── ABOUT — GREY SECTION ─────────────────────────────────────────────────────
function About() {
  return (
    <section
      id="about"
      style={{ backgroundColor: GREY }}
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="anim-hidden">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3 gold-underline">
              About SRB Travels &amp; Tours
            </h2>
            <div className="h-8" />
            <p className="text-lg leading-relaxed mb-6 text-white/80">
              Based in Puducherry, SRB Travels &amp; Tours is your trusted
              partner for all travel needs. Whether it's a quick cab booking,
              hotel reservation, flight ticket, visa assistance, or a complete
              holiday package – we provide seamless and personalized service for
              every traveler.
            </p>
            <p className="text-sm font-medium" style={{ color: GOLD }}>
              Founded by Sachin Kumar Jain &amp; Sanjay Bagra
            </p>
          </div>

          {/* Rating card */}
          <div className="anim-hidden anim-delay-200">
            <div
              className="rounded-2xl p-8 text-center border"
              style={{ backgroundColor: GREY_CARD, borderColor: `${GOLD}44` }}
            >
              <div
                className="text-6xl font-bold font-serif mb-2"
                style={{ color: GOLD }}
              >
                4.8
              </div>
              <div className="flex justify-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="text-2xl">
                    ⭐
                  </span>
                ))}
              </div>
              <p className="text-white font-semibold text-xl mb-1">
                Google Rating
              </p>
              <p className="text-white/70">150+ Reviews from Happy Travelers</p>
              <div
                className="mt-6 pt-6 border-t"
                style={{ borderColor: `${GOLD}33` }}
              >
                <div className="flex items-center justify-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{ backgroundColor: `${GOLD}22`, color: GOLD }}
                  >
                    SRB
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold text-sm">
                      Trusted Since Day One
                    </p>
                    <p className="text-xs text-white/60">
                      Puducherry's Premier Travel Agency
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── SERVICES — GOLD/YELLOW SECTION ───────────────────────────────────────────
const SERVICES = [
  {
    icon: "🚗",
    title: "Cab Rentals",
    desc: "Local & outstation cab bookings at best rates",
  },
  {
    icon: "🏨",
    title: "Hotel Bookings",
    desc: "Budget to luxury stays, curated for your comfort",
  },
  {
    icon: "✈️",
    title: "Flight Tickets",
    desc: "Domestic & international flights at great prices",
  },
  {
    icon: "🌍",
    title: "Holiday Packages",
    desc: "Complete India & international holiday packages",
  },
  {
    icon: "🛂",
    title: "Visa Assistance",
    desc: "Hassle-free visa documentation and guidance",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Family & Group Tours",
    desc: "Memorable trips tailored for families and groups",
  },
  {
    icon: "💑",
    title: "Honeymoon Packages",
    desc: "Romantic getaways crafted with love",
  },
  {
    icon: "⚡",
    title: "Last-Minute Bookings",
    desc: "Quick confirmations even at short notice",
  },
];

function Services() {
  return (
    <section
      id="services"
      style={{ backgroundColor: GOLD }}
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 anim-hidden">
          <h2
            className="font-serif text-3xl sm:text-4xl font-bold mb-3"
            style={{ color: NAVY }}
          >
            Our Services
          </h2>
          <div className="flex justify-center mb-4">
            <div
              className="w-16 h-1 rounded-full"
              style={{ backgroundColor: NAVY }}
            />
          </div>
          <p style={{ color: NAVY }} className="text-lg font-medium opacity-80">
            Everything you need for your trip – handled in one place.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.title}
              className={`service-card rounded-2xl p-6 border anim-hidden anim-delay-${Math.min(i * 100, 500)}`}
              style={{ backgroundColor: "#fff", borderColor: `${NAVY}22` }}
              data-ocid={`services.item.${i + 1}`}
            >
              <div className="text-3xl mb-3">{svc.icon}</div>
              <h3
                className="font-semibold text-sm lg:text-base mb-2"
                style={{ color: NAVY }}
              >
                {svc.title}
              </h3>
              <p className="text-xs lg:text-sm" style={{ color: GREY }}>
                {svc.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── DISCOVER PUDUCHERRY — NAVY SECTION ───────────────────────────────────────
function DiscoverPuducherry() {
  const pills = [
    { emoji: "🏖️", label: "Pristine Beaches" },
    { emoji: "🏛️", label: "French Heritage" },
    { emoji: "🧘", label: "Spiritual Retreats" },
    { emoji: "🌿", label: "Auroville & Nature" },
  ];

  const waMsg = encodeURIComponent(
    "Hi, I want to plan a Puducherry trip. Please share package details.",
  );

  return (
    <section
      id="discover-puducherry"
      style={{ backgroundColor: NAVY }}
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left – Text */}
          <div className="anim-hidden">
            <p
              className="text-xs font-bold tracking-widest uppercase mb-3"
              style={{ color: GOLD }}
            >
              Our Home, Our Expertise
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
              Why Puducherry is Your{" "}
              <span style={{ color: GOLD }}>Perfect Getaway</span>
            </h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "#A8B6C6" }}
            >
              Nestled on the Coromandel Coast, Puducherry is a rare blend of
              French colonial heritage and vibrant Tamil culture. Stroll through
              the iconic White Town with its bougainvillea-draped villas,
              meditate at the famous Sri Aurobindo Ashram, and feel the breeze
              at the serene Promenade Beach. Just a short drive away lies
              Auroville — an international township dedicated to peace and human
              unity. As Puducherry&apos;s own travel agency, SRB Travels &amp;
              Tours knows every hidden gem, the best local eats, and the most
              scenic routes — giving you an experience no outsider can match.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mb-8">
              {pills.map((pill) => (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border"
                  style={{
                    backgroundColor: `${GOLD}22`,
                    borderColor: `${GOLD}55`,
                    color: GOLD,
                  }}
                >
                  {pill.emoji} {pill.label}
                </span>
              ))}
            </div>

            {/* CTA */}
            <WaButton
              href={`${WA_INDIA}?text=${waMsg}`}
              large
              data-ocid="puducherry.primary_button"
            >
              🌴 Plan My Puducherry Trip →
            </WaButton>
          </div>

          {/* Right – Image */}
          <div className="anim-hidden anim-delay-200">
            <div
              className="rounded-2xl overflow-hidden border relative"
              style={{ borderColor: `${GOLD}40` }}
            >
              <img
                src="/assets/generated/puducherry.dim_800x500.jpg"
                alt="Beautiful Puducherry — French Quarter and Promenade Beach"
                className="w-full object-cover h-80 lg:h-[420px]"
              />
              {/* Subtle gold shimmer overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${GOLD}12 0%, transparent 50%, ${GOLD}08 100%)`,
                }}
              />
              {/* Location badge */}
              <div
                className="absolute bottom-4 left-4 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm"
                style={{
                  backgroundColor: `${NAVY}cc`,
                  color: GOLD,
                  border: `1px solid ${GOLD}55`,
                }}
              >
                📍 Puducherry, India
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── OUR RECOMMENDATION – PUDUCHERRY PACKAGES — NAVY ──────────────────────────
const PUDUCHERRY_PACKAGES = [
  {
    name: "Puducherry Escape",
    duration: "1N/2D",
    highlights: [
      "French Quarter heritage walk",
      "Promenade Beach sunset stroll",
      "Auroville Matrimandir visit",
      "1 Night hotel stay included",
    ],
    waMsg:
      "Hi%2C%20I'm%20interested%20in%20the%201N%2F2D%20Puducherry%20Escape%20package.%0ATravel%20dates%3A%0ANo.%20of%20people%3A%0APlease%20share%20details.",
  },
  {
    name: "Puducherry Classic",
    duration: "2N/3D",
    highlights: [
      "French Colony & Rock Beach",
      "Sri Aurobindo Ashram visit",
      "Paradise Beach boat ride",
      "2 Nights hotel + all cab transfers",
    ],
    waMsg:
      "Hi%2C%20I'm%20interested%20in%20the%202N%2F3D%20Puducherry%20Classic%20package.%0ATravel%20dates%3A%0ANo.%20of%20people%3A%0APlease%20share%20details.",
  },
  {
    name: "Puducherry Extended",
    duration: "3N/4D",
    highlights: [
      "Full Puducherry sightseeing",
      "Chidambaram Nataraja Temple day trip",
      "Pichavaram mangrove boat ride",
      "3 Nights hotel + all transfers",
    ],
    waMsg:
      "Hi%2C%20I'm%20interested%20in%20the%203N%2F4D%20Puducherry%20Extended%20package.%0ATravel%20dates%3A%0ANo.%20of%20people%3A%0APlease%20share%20details.",
  },
];

function PuducherryPackages() {
  return (
    <section
      id="puducherry-packages"
      style={{ backgroundColor: NAVY_LIGHT }}
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14 anim-hidden">
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: GOLD }}
          >
            Our Recommendation
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
            Our Top Pick: Explore Puducherry
          </h2>
          <div className="flex justify-center mb-4">
            <div
              className="w-16 h-1 rounded-full"
              style={{ backgroundColor: GOLD }}
            />
          </div>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#A8B6C6" }}>
            Being Puducherry's own travel agency, we craft the perfect
            Puducherry experience – from charming French streets to serene
            beaches and spiritual sanctuaries.
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PUDUCHERRY_PACKAGES.map((pkg, i) => (
            <div
              key={pkg.name}
              className={`rounded-2xl overflow-hidden border anim-hidden anim-delay-${i * 150} flex flex-col`}
              style={{
                backgroundColor: NAVY_CARD,
                borderColor: `${GOLD}44`,
              }}
              data-ocid={`packages.item.${i + 1}`}
            >
              {/* Card image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src="/assets/generated/puducherry.dim_800x500.jpg"
                  alt="Puducherry"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                {/* Duration badge */}
                <span
                  className="absolute top-3 right-3 text-xs font-bold px-3 py-1.5 rounded-full"
                  style={{ backgroundColor: GOLD, color: NAVY }}
                >
                  {pkg.duration}
                </span>
                {/* Overlay gradient */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-16"
                  style={{
                    background: `linear-gradient(to top, ${NAVY_CARD}, transparent)`,
                  }}
                />
              </div>

              {/* Card body */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-xl font-bold text-white mb-4">
                  {pkg.name}
                </h3>

                {/* Highlights */}
                <ul className="space-y-2 mb-6 flex-1">
                  {pkg.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "#A8B6C6" }}
                    >
                      <span
                        className="mt-0.5 flex-shrink-0 font-bold"
                        style={{ color: GOLD }}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <WaButton
                  href={`${WA_INDIA}?text=${pkg.waMsg}`}
                  className="w-full justify-center"
                >
                  📲 Book This Package
                </WaButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── DESTINATIONS — LIGHT GREY SECTION ────────────────────────────────────────
interface DestCard {
  name: string;
  image: string;
  wa: string;
  badge?: string;
}

const INTERNATIONAL: DestCard[] = [
  {
    name: "Dubai",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
    wa: `${WA_INTL}?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Dubai.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Europe",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80",
    wa: `${WA_INTL}?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Europe.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Singapore & Malaysia",
    image:
      "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=600&q=80",
    wa: `${WA_INTL}?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Singapore%20%26%20Malaysia.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Vietnam",
    image:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",
    wa: `${WA_INTL}?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Vietnam.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Japan",
    image:
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=600&q=80",
    wa: `${WA_INTL}?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Japan.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Bali",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
    wa: `${WA_INTL}?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Bali.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Thailand",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=80",
    wa: `${WA_INTL}?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Thailand.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
];

const INDIA: DestCard[] = [
  {
    name: "South India",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80",
    badge: "⭐ Highly Recommended",
    wa: `${WA_INDIA}?text=Hi%2C%20I%20want%20to%20plan%20a%20trip%20to%20South%20India.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Puducherry",
    image: "/assets/generated/puducherry.dim_800x500.jpg",
    badge: "⭐ Highly Recommended",
    wa: `${WA_INDIA}?text=Hi%2C%20I%20want%20to%20plan%20a%20trip%20to%20Puducherry.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Kerala",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80",
    wa: `${WA_INDIA}?text=Hi%2C%20I%20want%20to%20plan%20a%20trip%20to%20Kerala.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Goa",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
    wa: `${WA_INDIA}?text=Hi%2C%20I%20want%20to%20plan%20a%20trip%20to%20Goa.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
  {
    name: "Himachal / Kashmir",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    wa: `${WA_INDIA}?text=Hi%2C%20I%20want%20to%20plan%20a%20trip%20to%20Himachal%20%2F%20Kashmir.%0ATravel%20dates%3A%0ABudget%3A%0ANo.%20of%20people%3A%0APlease%20assist.`,
  },
];

function DestinationCard({ card, index }: { card: DestCard; index: number }) {
  return (
    <div
      className={`dest-card rounded-2xl overflow-hidden border anim-hidden anim-delay-${Math.min(index * 100, 400)}`}
      style={{ backgroundColor: "#fff", borderColor: `${NAVY}18` }}
      data-ocid={`destinations.item.${index + 1}`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={card.image}
          alt={card.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        {card.badge && (
          <span
            className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full"
            style={{ backgroundColor: `${GOLD}ee`, color: NAVY }}
          >
            {card.badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-base mb-3" style={{ color: NAVY }}>
          {card.name}
        </h3>
        <WaButton href={card.wa} className="w-full justify-center">
          Chat on WhatsApp →
        </WaButton>
      </div>
    </div>
  );
}

function Destinations() {
  return (
    <section
      id="destinations"
      style={{ backgroundColor: GREY_LIGHT }}
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 anim-hidden">
          <h2
            className="font-serif text-3xl sm:text-4xl font-bold mb-3"
            style={{ color: NAVY }}
          >
            Popular Destinations
          </h2>
          <div className="flex justify-center mb-4">
            <div
              className="w-16 h-1 rounded-full"
              style={{ backgroundColor: GOLD }}
            />
          </div>
        </div>

        {/* International */}
        <div className="mb-16">
          <h3
            className="text-xl font-bold mb-8 anim-hidden"
            style={{ color: NAVY }}
          >
            🌍 International
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERNATIONAL.map((card, i) => (
              <DestinationCard key={card.name} card={card} index={i} />
            ))}
          </div>
        </div>

        {/* India */}
        <div>
          <h3
            className="text-xl font-bold mb-8 anim-hidden"
            style={{ color: NAVY }}
          >
            🇮🇳 Explore India
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDIA.map((card, i) => (
              <DestinationCard key={card.name} card={card} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── WHY CHOOSE US — NAVY SECTION ──────────────────────────────────────────────
const WHY_FEATURES = [
  { icon: "⚡", title: "Quick Response on WhatsApp" },
  { icon: "🎯", title: "Personalized Travel Planning" },
  { icon: "👥", title: "Trusted by 150+ Customers" },
  { icon: "💰", title: "Competitive Pricing" },
  { icon: "🤝", title: "End-to-End Support" },
];

function WhyChooseUs() {
  return (
    <section style={{ backgroundColor: NAVY }} className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 anim-hidden">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
            Why Choose SRB Travels &amp; Tours?
          </h2>
          <div className="flex justify-center">
            <div
              className="w-16 h-1 rounded-full"
              style={{ backgroundColor: GOLD }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {WHY_FEATURES.map((feat, i) => (
            <div
              key={feat.title}
              className={`rounded-2xl p-6 text-center border anim-hidden anim-delay-${i * 100}`}
              style={{ backgroundColor: NAVY_CARD, borderColor: `${GOLD}22` }}
              data-ocid={`why.item.${i + 1}`}
            >
              <div className="text-4xl mb-3">{feat.icon}</div>
              <h3 className="text-sm font-semibold text-white leading-snug">
                {feat.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── REVIEWS — DARK GREY SECTION ───────────────────────────────────────────────
const REVIEWS = [
  {
    name: "Simran Sethi",
    initials: "SS",
    text: "Smooth bookings, comfortable stay, amazing experience.",
    rating: 5,
  },
  {
    name: "Priyanka Bardia",
    initials: "PB",
    text: "Arranged everything within 40 minutes – beyond expectations.",
    rating: 5,
  },
  {
    name: "Saurabh Jain",
    initials: "SJ",
    text: "Driver, car, hotels – everything was top class.",
    rating: 5,
  },
  {
    name: "Nitin Chouhan",
    initials: "NC",
    text: "Kerala trip with family – very good experience.",
    rating: 5,
  },
  {
    name: "Arun Baskar",
    initials: "AB",
    text: "Dubai trip – excellent coordination, no delays.",
    rating: 5,
  },
];

const STARS = ["⭐", "⭐", "⭐", "⭐", "⭐"];

function Reviews() {
  return (
    <section
      id="reviews"
      style={{ backgroundColor: GREY_DARK }}
      className="py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 anim-hidden">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
            What Our Travelers Say
          </h2>
          <div className="flex justify-center">
            <div
              className="w-16 h-1 rounded-full"
              style={{ backgroundColor: GOLD }}
            />
          </div>
        </div>

        {/* Mobile: horizontal scroll | Desktop: grid */}
        <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {REVIEWS.map((review, i) => (
            <div
              key={review.name}
              className={`flex-shrink-0 w-72 lg:w-auto rounded-2xl p-6 border anim-hidden anim-delay-${Math.min(i * 100, 400)}`}
              style={{ backgroundColor: GREY_CARD, borderColor: `${GOLD}22` }}
              data-ocid={`reviews.item.${i + 1}`}
            >
              <div className="flex gap-0.5 mb-4">
                {STARS.slice(0, review.rating).map((star, j) => (
                  <span key={`star-${review.name}-${j}`} className="text-lg">
                    {star}
                  </span>
                ))}
              </div>
              <p className="text-white/90 text-sm leading-relaxed mb-5 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ backgroundColor: `${GOLD}33`, color: GOLD }}
                >
                  {review.initials}
                </div>
                <span className="font-semibold text-sm" style={{ color: GOLD }}>
                  {review.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA SECTION — GOLD/YELLOW SECTION ────────────────────────────────────────
function CtaSection() {
  return (
    <section
      id="contact"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ backgroundColor: GOLD }}
    >
      {/* Decorative navy glow */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background: `radial-gradient(ellipse at center, ${NAVY} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="anim-hidden">
          <h2
            className="font-serif text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: NAVY }}
          >
            Ready to Plan Your Trip?
          </h2>
          <p
            className="text-lg mb-10 font-medium"
            style={{ color: `${NAVY}bb` }}
          >
            Get a quick response within minutes
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NavyButton href={WA_INDIA} large data-ocid="cta.primary_button">
              🇮🇳 Chat for India Travel
            </NavyButton>
            <NavyButton href={WA_INTL} large data-ocid="cta.secondary_button">
              🌍 Chat for International Travel
            </NavyButton>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  return (
    <footer style={{ backgroundColor: NAVY }} className="pt-16 pb-8">
      {/* Gold divider */}
      <div
        className="h-px mb-12"
        style={{
          background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/uploads/image-019d39e9-eaf2-70fc-b7e1-9d762290ff1b-1.png"
                alt="SRB Travels & Tours"
                className="h-16 w-auto mx-auto"
              />
              <div>
                <p className="font-bold text-white">SRB Travels &amp; Tours</p>
                <p className="text-xs" style={{ color: "#A8B6C6" }}>
                  Your Trusted Travel Partner
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#A8B6C6" }}>
              For All Your Travel Needs! Based in Puducherry, serving travelers
              across India and worldwide.
            </p>
          </div>

          {/* Address */}
          <div>
            <h4
              className="font-semibold text-white mb-4"
              style={{ color: GOLD }}
            >
              Visit Us
            </h4>
            <p className="text-sm leading-relaxed" style={{ color: "#A8B6C6" }}>
              Landmark: ICICI Bank,
              <br />
              #40, Mission St, Viratipatu,
              <br />
              Heritage Town, Puducherry,
              <br />
              605001, India
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: GOLD }}>
              Contact Us
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/919345450240"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-white transition-colors"
                style={{ color: "#A8B6C6" }}
              >
                <span style={{ color: WA_GREEN }}>📱</span> India: +91
                9345450240
              </a>
              <a
                href="https://wa.me/919894082735"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-white transition-colors"
                style={{ color: "#A8B6C6" }}
              >
                <span style={{ color: WA_GREEN }}>📱</span> International: +91
                9894082735
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-3 text-sm"
          style={{ borderColor: `${GOLD}22`, color: "#A8B6C6" }}
        >
          <p>© {year} SRB Travels &amp; Tours. All rights reserved.</p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ── FLOATING WHATSAPP ─────────────────────────────────────────────────────────
function FloatingWhatsApp() {
  return (
    <a
      href={WA_INDIA}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-pulse fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg group"
      style={{ backgroundColor: WA_GREEN }}
      title="Chat on WhatsApp"
      data-ocid="floating.button"
    >
      <svg
        viewBox="0 0 24 24"
        fill="white"
        className="w-7 h-7"
        role="img"
        aria-label="WhatsApp"
      >
        <title>WhatsApp</title>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
      {/* Tooltip */}
      <span className="absolute right-16 bg-white text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Chat on WhatsApp
      </span>
    </a>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  useScrollAnimation();

  return (
    <div className="min-h-screen" style={{ backgroundColor: NAVY }}>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <DiscoverPuducherry />
        <PuducherryPackages />
        <Destinations />
        <WhyChooseUs />
        <Reviews />
        <CtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
