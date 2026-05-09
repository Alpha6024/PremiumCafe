import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const sendPrompt = (text) => {
  window.parent?.postMessage({ type: "genspark_visualize_send_prompt", text: String(text) }, "*");
};

// ── SVG Illustrations ────────────────────────────────────────────────────────

function HeroIllustration() {
  return (
    <svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="160" cy="160" r="135" fill="#F8D7D2" />
      <circle cx="160" cy="160" r="105" fill="#FBF4E8" />
      <line x1="80" y1="20" x2="80" y2="65" stroke="#6B4A36" strokeWidth="1.5" />
      <ellipse cx="80" cy="78" rx="14" ry="16" fill="#E8B860" />
      <rect x="74" y="92" width="12" height="4" rx="1" fill="#6B4A36" />
      <ellipse cx="240" cy="60" rx="14" ry="6" fill="#A8C9A2" transform="rotate(30 240 60)" />
      <ellipse cx="255" cy="75" rx="10" ry="4" fill="#CFE3CB" transform="rotate(45 255 75)" />
      <rect x="55" y="225" width="210" height="14" rx="4" fill="#8B6B53" />
      <rect x="50" y="235" width="220" height="6" rx="3" fill="#6B4A36" />
      <ellipse cx="160" cy="180" rx="62" ry="14" fill="#3A2A20" opacity="0.15" />
      <path d="M 110 160 Q 110 220 160 222 Q 210 220 210 160 Z" fill="#FFFDF8" stroke="#6B4A36" strokeWidth="2" />
      <ellipse cx="160" cy="160" rx="50" ry="10" fill="#8B6B53" />
      <ellipse cx="160" cy="158" rx="46" ry="8" fill="#6B4A36" />
      <path d="M 210 175 Q 232 175 232 195 Q 232 212 210 210" fill="none" stroke="#6B4A36" strokeWidth="3" />
      <path d="M 155 156 C 152 152, 146 152, 146 158 C 146 163, 155 168, 155 168 C 155 168, 164 163, 164 158 C 164 152, 158 152, 155 156 Z" fill="#F8D7D2" />
      <path d="M 140 130 Q 145 120 140 110 Q 135 100 140 90" fill="none" stroke="#D9C2A8" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <path d="M 160 130 Q 165 118 160 105 Q 155 92 160 80" fill="none" stroke="#D9C2A8" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <path d="M 180 130 Q 185 120 180 110 Q 175 100 180 90" fill="none" stroke="#D9C2A8" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <circle cx="245" cy="220" r="16" fill="#E9D4B8" />
      <circle cx="241" cy="216" r="2" fill="#6B4A36" />
      <circle cx="249" cy="220" r="1.5" fill="#6B4A36" />
      <circle cx="244" cy="225" r="1.5" fill="#6B4A36" />
      <rect x="60" y="200" width="22" height="26" rx="3" fill="#E8836B" />
      <ellipse cx="65" cy="198" rx="6" ry="10" fill="#A8C9A2" transform="rotate(-20 65 198)" />
      <ellipse cx="76" cy="195" rx="6" ry="11" fill="#CFE3CB" />
      <ellipse cx="71" cy="190" rx="5" ry="9" fill="#A8C9A2" transform="rotate(15 71 190)" />
      <g fill="#E8B860">
        <path d="M 215 95 L 217 100 L 222 102 L 217 104 L 215 109 L 213 104 L 208 102 L 213 100 Z" />
        <path d="M 60 130 L 61.5 134 L 65.5 135.5 L 61.5 137 L 60 141 L 58.5 137 L 54.5 135.5 L 58.5 134 Z" />
      </g>
    </svg>
  );
}

function AboutIllustration() {
  return (
    <svg viewBox="0 0 280 280" width="100%" height="100%">
      <rect width="280" height="280" fill="#CFE3CB" />
      <rect x="40" y="40" width="200" height="160" rx="8" fill="#FBF4E8" />
      <line x1="140" y1="40" x2="140" y2="200" stroke="#8B6B53" strokeWidth="2" />
      <line x1="40" y1="120" x2="240" y2="120" stroke="#8B6B53" strokeWidth="2" />
      <line x1="100" y1="40" x2="100" y2="60" stroke="#6B4A36" strokeWidth="1.5" />
      <ellipse cx="100" cy="72" rx="10" ry="12" fill="#E8B860" />
      <line x1="180" y1="40" x2="180" y2="50" stroke="#6B4A36" strokeWidth="1.5" />
      <ellipse cx="180" cy="60" rx="8" ry="10" fill="#E8B860" />
      <rect x="70" y="210" width="140" height="10" rx="3" fill="#8B6B53" />
      <rect x="65" y="220" width="150" height="6" rx="3" fill="#6B4A36" />
      <path d="M 120 180 Q 120 210 140 212 Q 160 210 160 180 Z" fill="#FFFDF8" stroke="#6B4A36" strokeWidth="1.5" />
      <ellipse cx="140" cy="180" rx="20" ry="4" fill="#6B4A36" />
      <path d="M 132 165 Q 135 158 132 152" stroke="#D9C2A8" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 140 165 Q 143 156 140 148" stroke="#D9C2A8" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 148 165 Q 151 158 148 152" stroke="#D9C2A8" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="195" y="170" width="22" height="26" rx="3" fill="#E8836B" />
      <ellipse cx="200" cy="168" rx="6" ry="12" fill="#A8C9A2" transform="rotate(-20 200 168)" />
      <ellipse cx="212" cy="165" rx="6" ry="13" fill="#6B4A36" opacity="0.3" />
      <ellipse cx="206" cy="160" rx="5" ry="11" fill="#A8C9A2" />
      <rect x="0" y="240" width="280" height="40" fill="#E9D4B8" />
    </svg>
  );
}

// ── Experience Icons ─────────────────────────────────────────────────────────

function CoupleIcon() {
  return (
    <svg viewBox="0 0 60 60" width="50" height="50">
      <circle cx="22" cy="22" r="9" fill="#E8836B" />
      <circle cx="38" cy="22" r="9" fill="#6B4A36" />
      <path d="M 30 32 C 27 28, 24 28, 24 32 C 24 35, 30 39, 30 39 C 30 39, 36 35, 36 32 C 36 28, 33 28, 30 32 Z" fill="#F8D7D2" />
      <rect x="14" y="40" width="32" height="14" rx="6" fill="#F2A88E" />
    </svg>
  );
}

function FamilyIcon() {
  return (
    <svg viewBox="0 0 60 60" width="50" height="50">
      <circle cx="20" cy="22" r="7" fill="#6B4A36" />
      <circle cx="40" cy="22" r="7" fill="#E8836B" />
      <circle cx="30" cy="34" r="5" fill="#F2A88E" />
      <rect x="12" y="40" width="36" height="14" rx="6" fill="#A8C9A2" />
    </svg>
  );
}

function FriendsIcon() {
  return (
    <svg viewBox="0 0 60 60" width="50" height="50">
      <circle cx="16" cy="24" r="7" fill="#E8B860" />
      <circle cx="30" cy="22" r="7" fill="#E8836B" />
      <circle cx="44" cy="24" r="7" fill="#A8C9A2" />
      <rect x="10" y="40" width="40" height="14" rx="6" fill="#F8D7D2" />
    </svg>
  );
}

function SoloIcon() {
  return (
    <svg viewBox="0 0 60 60" width="50" height="50">
      <circle cx="30" cy="22" r="9" fill="#6B4A36" />
      <rect x="20" y="32" width="20" height="18" rx="6" fill="#E8836B" />
      <rect x="38" y="36" width="10" height="10" rx="2" fill="#FFFDF8" stroke="#6B4A36" strokeWidth="1" />
      <path d="M 43 32 Q 45 28 43 24" fill="none" stroke="#8B6B53" strokeWidth="1.5" />
    </svg>
  );
}

// ── Food SVGs ────────────────────────────────────────────────────────────────

function PizzaSVG() {
  return (
    <svg viewBox="0 0 100 100" width="80" height="80">
      <circle cx="50" cy="50" r="38" fill="#E9D4B8" />
      <circle cx="50" cy="50" r="32" fill="#E8836B" />
      <circle cx="40" cy="42" r="4" fill="#FFFDF8" />
      <circle cx="58" cy="40" r="3" fill="#A8C9A2" />
      <circle cx="48" cy="58" r="3.5" fill="#FFFDF8" />
      <circle cx="60" cy="55" r="2.5" fill="#6B4A36" />
      <circle cx="38" cy="55" r="2.5" fill="#6B4A36" />
    </svg>
  );
}

function BurgerSVG() {
  return (
    <svg viewBox="0 0 100 100" width="80" height="80">
      <ellipse cx="50" cy="35" rx="32" ry="14" fill="#E9D4B8" />
      <circle cx="42" cy="28" r="1.5" fill="#FFFDF8" />
      <circle cx="55" cy="26" r="1.5" fill="#FFFDF8" />
      <rect x="18" y="45" width="64" height="6" rx="3" fill="#A8C9A2" />
      <rect x="20" y="51" width="60" height="8" rx="2" fill="#8B6B53" />
      <rect x="20" y="59" width="60" height="6" rx="3" fill="#E8B860" />
      <ellipse cx="50" cy="70" rx="32" ry="10" fill="#E9D4B8" />
    </svg>
  );
}

function CoffeeSVG() {
  return (
    <svg viewBox="0 0 100 100" width="80" height="80">
      <path d="M 30 40 Q 30 78 50 80 Q 70 78 70 40 Z" fill="#FFFDF8" stroke="#6B4A36" strokeWidth="2" />
      <ellipse cx="50" cy="42" rx="18" ry="4" fill="#6B4A36" />
      <path d="M 70 50 Q 84 50 84 60 Q 84 70 70 70" fill="none" stroke="#6B4A36" strokeWidth="2.5" />
      <path d="M 42 30 Q 46 22 42 14" fill="none" stroke="#D9C2A8" strokeWidth="2" strokeLinecap="round" />
      <path d="M 50 28 Q 54 20 50 12" fill="none" stroke="#D9C2A8" strokeWidth="2" strokeLinecap="round" />
      <path d="M 58 30 Q 62 22 58 14" fill="none" stroke="#D9C2A8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CheesecakeSVG() {
  return (
    <svg viewBox="0 0 100 100" width="80" height="80">
      <rect x="28" y="50" width="44" height="32" rx="4" fill="#F2A88E" />
      <path d="M 26 50 Q 50 30 74 50 Z" fill="#FFFDF8" />
      <circle cx="50" cy="38" r="6" fill="#E8836B" />
      <circle cx="50" cy="36" r="2" fill="#FFFDF8" />
      <circle cx="38" cy="62" r="2" fill="#E8B860" />
      <circle cx="62" cy="62" r="2" fill="#A8C9A2" />
      <circle cx="50" cy="72" r="2" fill="#6B4A36" />
    </svg>
  );
}

function FriesSVG() {
  return (
    <svg viewBox="0 0 100 100" width="80" height="80">
      <path d="M 32 55 L 68 55 L 64 85 L 36 85 Z" fill="#E8836B" />
      <rect x="40" y="30" width="4" height="32" rx="2" fill="#E8B860" />
      <rect x="46" y="25" width="4" height="36" rx="2" fill="#E8B860" />
      <rect x="52" y="28" width="4" height="34" rx="2" fill="#E8B860" />
      <rect x="58" y="32" width="4" height="30" rx="2" fill="#E8B860" />
    </svg>
  );
}

function IcedLatteSVG() {
  return (
    <svg viewBox="0 0 100 100" width="80" height="80">
      <rect x="32" y="22" width="36" height="58" rx="4" fill="#FFFDF8" stroke="#6B4A36" strokeWidth="2" />
      <rect x="34" y="34" width="32" height="44" rx="2" fill="#8B6B53" />
      <ellipse cx="50" cy="34" rx="16" ry="3" fill="#E9D4B8" />
      <rect x="48" y="14" width="3" height="14" rx="1" fill="#E8836B" />
      <ellipse cx="49" cy="14" rx="5" ry="2" fill="#E8836B" />
    </svg>
  );
}

// ── Data ─────────────────────────────────────────────────────────────────────

const menuItems = [
  { bg: "bg-[#F8D7D2]", icon: <PizzaSVG />, name: "Paneer Tikka", price: "₹320", desc: "Smoky cottage cheese with mint chutney", reviews: 214 },
  { bg: "bg-[#CFE3CB]", icon: <BurgerSVG />, name: "Vada Pav Burger", price: "₹180", desc: "Mumbai street style with spicy chutney", reviews: 178 },
  { bg: "bg-[#F7D9BE]", icon: <CoffeeSVG />, name: "Filter Kaapi", price: "₹90", desc: "South Indian decoction, frothy & strong", reviews: 412 },
  { bg: "bg-[#E9D4B8]", icon: <CheesecakeSVG />, name: "Gulab Jamun Cake", price: "₹220", desc: "Soft, syrupy & utterly indulgent", reviews: 189 },
  { bg: "bg-[#F8D7D2]", icon: <FriesSVG />, name: "Masala Fries", price: "₹140", desc: "Crispy fries tossed in chaat masala", reviews: 267 },
  { bg: "bg-[#CFE3CB]", icon: <IcedLatteSVG />, name: "Rose Iced Latte", price: "₹160", desc: "Chilled espresso with rose syrup", reviews: 203 },
];

const testimonials = [
  { bg: "bg-[#F8D7D2]", initials: "PA", name: "Priya A.", role: "Filter coffee lover", text: "The filter kaapi here reminds me of my grandmother's kitchen. Warm, strong and full of love — I come every single morning." },
  { bg: "bg-[#CFE3CB]", initials: "RK", name: "Rahul K.", role: "Date night regular", text: "Brought my wife here for our anniversary. The candle-lit corner, soft music and the paneer tikka — absolutely magical evening." },
  { bg: "bg-[#F7D9BE]", initials: "SM", name: "Sneha M.", role: "Mom of two", text: "My kids love the gulab jamun cake and I love the slow Sunday mornings here. Truly a family gem in the city." },
];

const aboutFeats = [
  { ico: "🌿", bg: "bg-[#F7D9BE]", title: "Farm Fresh Ingredients", desc: "Sourced daily from local Indian farms" },
  { ico: "☕", bg: "bg-[#CFE3CB]", title: "Authentic Recipes", desc: "Traditional flavours, modern presentation" },
  { ico: "💛", bg: "bg-[#F8D7D2]", title: "Made With Love", desc: "Every dish, every detail, every time" },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className="text-center mb-7">
      <span className="block text-[#E8836B] text-[11px] uppercase tracking-[2px] font-bold mb-2">{tag}</span>
      <h2 className="text-[26px] font-extrabold text-[#6B4A36] tracking-tight mb-1.5"
        dangerouslySetInnerHTML={{ __html: title }} />
      <p className="text-[#6E5A4E] text-[13px] max-w-[420px] mx-auto">{subtitle}</p>
    </div>
  );
}

function StarRating({ count }) {
  return (
    <div className="flex items-center gap-1 text-[10px] text-[#E8B860] mt-1.5">
      ★★★★★ <span className="text-[#6E5A4E]">({count})</span>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

const bookingCards = [
  {
    key: "couple",
    label: "Couple Booking",
    sub: "Romantic candle-lit corners for two",
    img: "/couple.png",
    accent: "#E8836B",
    btnBg: "bg-[#E8836B]",
    emoji: "💑",
    route: "/book/couple",
  },
  {
    key: "solo",
    label: "Solo Booking",
    sub: "Quiet moments, just you & your coffee",
    img: "/solo.png",
    video: "/soloo.mp4",
    accent: "#6B4A36",
    emoji: "☕",
    route: "/book/solo",
  },
  {
    key: "family",
    label: "Family Booking",
    sub: "Warm meals & memories together",
    img: "/family.png",
    accent: "#5a9e52",
    btnBg: "bg-[#5a9e52]",
    emoji: "🏡",
    route: "/book/family",
  },
  {
    key: "friends",
    label: "Friends Booking",
    sub: "Laughter, bites & good vibes",
    img: "/friends.png",
    accent: "#8B6B53",
    emoji: "🎉",
    route: "/book/friends",
  },
];

function HeroSlider({ navigate }) {
  const [active, setActive] = useState(0);
  const card = bookingCards[active];

  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100svh" }}>
      {/* Full-screen image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={card.key}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img src={card.img} alt={card.label} className="w-full h-full object-cover" />
          {card.video && (
            <video
              key={card.video}
              src={card.video}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
          {/* extra bottom fade for buttons */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Left side text */}
      <AnimatePresence mode="wait">
        <motion.div
          key={card.key + "-text"}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute left-5 md:left-14 lg:left-20 top-1/2 -translate-y-1/2 z-10 max-w-[240px] md:max-w-[320px] lg:max-w-[400px]"
        >
          <span className="block text-white/70 text-[10px] md:text-[11px] uppercase tracking-[3px] font-semibold mb-2 md:mb-3">
            Reserve a spot
          </span>
          <h2 className="text-white leading-tight mb-2 md:mb-3" style={{ fontFamily: 'Carattere, cursive', fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}>
            {card.label}
          </h2>
          <p className="text-white/80 text-[13px] md:text-[15px] leading-relaxed mb-6 md:mb-8">{card.sub}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate(card.route)}
            className="flex items-center gap-2 px-6 md:px-8 py-3 md:py-3.5 rounded-full text-white font-bold text-[13px] md:text-[15px] shadow-xl hover:opacity-90 transition-opacity"
            style={{ background: card.accent }}
          >
            {card.emoji} Book Now
          </motion.button>
        </motion.div>
      </AnimatePresence>

      {/* Bottom nav buttons */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-wrap justify-center gap-2 md:gap-3 w-full px-4">
        {bookingCards.map((c, i) => (
          <motion.button
            key={c.key}
            onClick={() => setActive(i)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 md:px-5 py-2 md:py-2.5 rounded-full text-[12px] md:text-[13px] font-semibold transition-all duration-300"
            style={{
              background: active === i ? card.accent : "rgba(255,255,255,0.18)",
              color: "white",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              border: active === i ? "none" : "1.5px solid rgba(255,255,255,0.35)",
              boxShadow: active === i ? `0 6px 20px ${card.accent}55` : "none",
            }}
          >
            {c.emoji} {c.key.charAt(0).toUpperCase() + c.key.slice(1)}
          </motion.button>
        ))}
      </div>
    </section>
  );
}

const NAV_LINKS = [
  { label: "Home",    id: "home"      },
  { label: "Menu",    id: "menu"      },
  { label: "About",   id: "about"     },
  { label: "Reviews", id: "reviews"   },
  { label: "Contact", id: "contact"   },
];

export default function hero() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    setMenuOpen(false);
    setTimeout(() => {
      if (id === "home") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  };

  return (
    <div className="w-full bg-[#FBF4E8] text-[#3A2A20] leading-relaxed text-sm font-sans">

      {/* ── NAV ── */}
      <nav className="flex items-center justify-between px-5 md:px-10 lg:px-16 py-4 bg-[#FBF4E8] sticky top-0 z-50 shadow-[0_1px_12px_rgba(107,74,54,0.07)]">
        {/* Logo */}
        <div onClick={() => scrollTo("home")}
          className="flex items-center gap-2 font-bold text-[#6B4A36] text-base cursor-pointer select-none shrink-0">
          <div className="w-8 h-8 rounded-full bg-[#E8836B] flex items-center justify-center text-white text-base">☕</div>
          Premium Cafe
        </div>

        {/* Desktop links — centered across full remaining space */}
        <div className="hidden md:flex flex-1 justify-center gap-7 text-[13px] text-[#6E5A4E]">
          {NAV_LINKS.map(({ label, id }) => (
            <span key={id} onClick={() => scrollTo(id)}
              className="cursor-pointer hover:text-[#E8836B] transition-colors font-medium">
              {label}
            </span>
          ))}
        </div>

        {/* Hamburger — mobile only, keeps layout balanced on desktop with an invisible spacer */}
        <div className="shrink-0">
          <button className="md:hidden flex flex-col gap-[5px] p-1" onClick={() => setMenuOpen(o => !o)}>
            <span className={`block w-5 h-0.5 bg-[#6B4A36] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#6B4A36] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-[#6B4A36] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu — fixed so it works on iOS Safari */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/20 md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed left-0 right-0 top-[57px] z-40 md:hidden bg-[#FBF4E8] border-b border-[#EFE0CD] px-5 pb-4 shadow-lg"
            >
              {NAV_LINKS.map(({ label, id }) => (
                <div key={id} onClick={() => scrollTo(id)}
                  className="py-3.5 text-[15px] text-[#6E5A4E] border-b border-[#EFE0CD] last:border-0 cursor-pointer hover:text-[#E8836B] transition-colors active:text-[#E8836B]">
                  {label}
                </div>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── HERO ── */}
      <section id="home"><HeroSlider navigate={navigate} /></section>



      {/* ── FEATURED MENU ── */}
      <section id="menu" className="px-5 md:px-10 lg:px-20 py-12 md:py-16 bg-[#FFFDF8]">
        <SectionHeader
          tag="Featured Menu"
          title='Made with <em style="color:#E8836B;font-style:normal;font-family:Georgia,serif">love</em>, served with care'
          subtitle="From hand-pulled espresso to freshly baked treats — every bite tastes like a hug."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          {menuItems.map(({ bg, icon, name, price, desc, reviews }) => (
            <div
              key={name}
              className="bg-[#FBF4E8] rounded-[20px] p-3.5 cursor-pointer transition-transform hover:-translate-y-1"
            >
              <div className={`${bg} w-full aspect-[1.3/1] rounded-2xl flex items-center justify-center mb-2.5`}>
                {icon}
              </div>
              <div className="flex justify-between items-center mb-1">
                <h4 className="text-sm font-bold text-[#6B4A36]">{name}</h4>
                <span className="text-[#E8836B] font-extrabold text-[13px]">{price}</span>
              </div>
              <p className="text-[11px] text-[#6E5A4E] leading-[1.4]">{desc}</p>
              <StarRating count={reviews} />
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="px-5 md:px-10 lg:px-20 py-12 md:py-16 bg-[#FBF4E8]">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-6 items-center">
          <div className="aspect-square rounded-3xl bg-[#CFE3CB] flex items-center justify-center overflow-hidden">
            <AboutIllustration />
          </div>
          <div>
            <span className="block text-[#E8836B] text-[11px] uppercase tracking-[2px] font-bold mb-2">Our Story</span>
            <h2 className="text-2xl font-extrabold text-[#6B4A36] tracking-tight mb-3">
              A little café{" "}
              <em className="text-[#E8836B] not-italic" style={{ fontFamily: "Georgia, serif" }}>brewed</em>{" "}
              with big dreams
            </h2>
            <p className="text-[13px] text-[#6E5A4E] leading-[1.7] mb-4">
              What began as two friends with a love for slow mornings is now a cozy corner where strangers turn into regulars, and every cup tells a quiet story.
            </p>
            <div className="flex flex-col gap-2.5 mb-[18px]">
              {aboutFeats.map(({ ico, bg, title, desc }) => (
                <div key={title} className="flex items-center gap-2.5 bg-white p-2.5 pr-3.5 rounded-2xl">
                  <div className={`${bg} w-8 h-8 rounded-full flex items-center justify-center shrink-0`}>{ico}</div>
                  <div className="text-xs">
                    <b className="text-[#6B4A36] block text-[13px]">{title}</b>
                    <span className="text-[#6E5A4E]">{desc}</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => sendPrompt("Tell me more about Cozy Bean café story")}
              className="inline-flex items-center gap-1.5 px-[22px] py-3 rounded-full bg-[#E8836B] text-white text-[13px] font-semibold shadow-[0_6px_14px_rgba(232,131,107,0.3)] hover:bg-[#d97056] transition-colors cursor-pointer"
            >
              Read Our Story
            </button>
          </div>
        </div>
      </section>



      {/* ── TESTIMONIALS ── */}
      <section id="reviews" className="px-5 md:px-10 lg:px-20 py-12 md:py-16 bg-[#FFFDF8]">
        <SectionHeader
          tag="Sweet Words"
          title='Loved by <em style="color:#E8836B;font-style:normal;font-family:Georgia,serif">cozy</em> souls'
          subtitle="Real stories from regulars who turned our café into their second home."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {testimonials.map(({ bg, initials, name, role, text }) => (
            <div key={name} className={`${bg} rounded-[22px] p-[18px] relative`}>
              <div className="absolute top-2.5 right-3.5 text-[38px] text-white/70 leading-none" style={{ fontFamily: "Georgia, serif" }}>"</div>
              <div className="text-[#E8B860] text-[11px] mb-1.5">★★★★★</div>
              <p className="text-xs text-[#6B4A36] leading-[1.55] mb-3">{text}</p>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center font-bold text-[#E8836B] text-[13px]">{initials}</div>
                <div>
                  <b className="block text-xs text-[#6B4A36]">{name}</b>
                  <span className="text-[10px] text-[#6E5A4E]">{role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="contact" className="bg-[#6B4A36] text-[#F4E1CE] px-5 md:px-10 lg:px-20 pt-10 pb-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-6">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-white text-base mb-2.5">
              <div className="w-8 h-8 rounded-full bg-[#E8836B] flex items-center justify-center text-white text-base">☕</div>
              Premium Cafe
            </div>
            <p className="text-xs text-[#D9C2A8] leading-[1.7]">
              A premium Indian café where every cup of filter kaapi feels like home — warm mornings, soft lights, real flavours.
            </p>
            <div className="flex gap-2 mt-3">
              {["📷", "𝕏", "📘", "📌"].map(s => (
                <div key={s} className="w-[30px] h-[30px] rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-[#E8836B] transition-colors text-sm">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Visit */}
          <div>
            <h4 className="text-[13px] text-white font-bold mb-3">Visit Us</h4>
            <p className="text-xs text-[#D9C2A8] leading-[1.7]">12, MG Road<br />Indiranagar<br />Bengaluru, KA 560038</p>
            <span className="block mt-1.5 text-xs text-[#E8B860] cursor-pointer">Get directions →</span>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-[13px] text-white font-bold mb-3">Café Hours</h4>
            {[["Mon–Fri", "7am–9pm"], ["Saturday", "8am–10pm"], ["Sunday", "9am–8pm"]].map(([day, hrs]) => (
              <div key={day} className="flex justify-between text-[11px] py-1">
                <span className="text-[#D9C2A8]">{day}</span>
                <span className="text-[#E8B860] font-semibold">{hrs}</span>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[13px] text-white font-bold mb-3">Stay Cozy ✨</h4>
            <p className="text-xs text-[#D9C2A8] leading-[1.7] mb-2.5">
              Soft updates, sweet recipes & quiet news — straight to your inbox.
            </p>
            <div className="flex gap-1.5">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 border-none rounded-full px-3.5 py-2.5 text-xs bg-white/12 text-white outline-none placeholder:text-[#B89C82] min-w-0"
                style={{ background: "rgba(255,255,255,0.12)" }}
              />
              <button
                onClick={() => sendPrompt("Subscribe me to Cozy Bean newsletter")}
                className="border-none bg-[#E8836B] text-white rounded-full px-4 py-2.5 text-xs font-semibold cursor-pointer hover:bg-[#d97056] transition-colors whitespace-nowrap"
              >
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4 text-center text-[11px] text-[#B89C82]">
          Made with 🤎 by Premium Cafe · © 2025 · All warm rights reserved
        </div>
      </footer>

    </div>
  );
}