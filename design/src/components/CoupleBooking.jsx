import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CoupleBooking() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", partner: "", phone: "", date: "", time: "7:00 PM", occasion: "Anniversary", note: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FBF4E8] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-[520px]"
      >
        {/* Back */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1.5 text-[#6B4A36] text-sm mb-6 hover:text-[#E8836B] transition-colors"
        >
          ← Back to Home
        </button>

        <div className="bg-white rounded-[32px] shadow-[0_20px_60px_rgba(107,74,54,0.1)] overflow-hidden">
          {/* Header */}
          <div className="bg-[#F8D7D2] px-8 pt-8 pb-6 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-full bg-white/70 flex items-center justify-center mx-auto mb-3 text-3xl"
            >
              💑
            </motion.div>
            <h1 className="text-2xl font-extrabold text-[#6B4A36]">Couple Booking</h1>
            <p className="text-[#6E5A4E] text-sm mt-1">Reserve your romantic corner for two</p>
          </div>

          {/* Form */}
          <div className="px-8 py-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="text-5xl mb-4">🌹</div>
                <h2 className="text-xl font-bold text-[#6B4A36] mb-2">You're all set!</h2>
                <p className="text-[#6E5A4E] text-sm">Your romantic table is reserved. We can't wait to see you both ✨</p>
                <button onClick={() => navigate("/")} className="mt-6 px-6 py-2.5 rounded-full bg-[#E8836B] text-white text-sm font-semibold hover:bg-[#d97056] transition-colors">
                  Back to Home
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Your Name", key: "name", placeholder: "Your name" },
                    { label: "Partner's Name", key: "partner", placeholder: "Partner's name" },
                  ].map(({ label, key, placeholder }) => (
                    <div key={key} className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-semibold text-[#6B4A36] uppercase tracking-wide">{label}</label>
                      <input
                        required
                        type="text"
                        placeholder={placeholder}
                        value={form[key]}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        className="border-[1.5px] border-[#EFE0CD] rounded-xl px-3.5 py-2.5 text-sm bg-[#FBF4E8] text-[#3A2A20] outline-none focus:border-[#E8836B] transition-colors"
                      />
                    </div>
                  ))}
                </div>
                {[
                  { label: "Phone", key: "phone", placeholder: "+1 (555) 000-0000", type: "tel" },
                  { label: "Date", key: "date", placeholder: "", type: "date" },
                ].map(({ label, key, placeholder, type }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-[#6B4A36] uppercase tracking-wide">{label}</label>
                    <input
                      required
                      type={type}
                      placeholder={placeholder}
                      value={form[key]}
                      onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      className="border-[1.5px] border-[#EFE0CD] rounded-xl px-3.5 py-2.5 text-sm bg-[#FBF4E8] text-[#3A2A20] outline-none focus:border-[#E8836B] transition-colors"
                    />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-[#6B4A36] uppercase tracking-wide">Time</label>
                    <select value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                      className="border-[1.5px] border-[#EFE0CD] rounded-xl px-3.5 py-2.5 text-sm bg-[#FBF4E8] text-[#3A2A20] outline-none focus:border-[#E8836B] transition-colors">
                      {["6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold text-[#6B4A36] uppercase tracking-wide">Occasion</label>
                    <select value={form.occasion} onChange={e => setForm(f => ({ ...f, occasion: e.target.value }))}
                      className="border-[1.5px] border-[#EFE0CD] rounded-xl px-3.5 py-2.5 text-sm bg-[#FBF4E8] text-[#3A2A20] outline-none focus:border-[#E8836B] transition-colors">
                      {["Anniversary", "First Date", "Proposal", "Birthday", "Just Us"].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-[#6B4A36] uppercase tracking-wide">Special Note</label>
                  <textarea
                    rows={2}
                    placeholder="Any special requests? (candles, flowers, surprise...)"
                    value={form.note}
                    onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                    className="border-[1.5px] border-[#EFE0CD] rounded-xl px-3.5 py-2.5 text-sm bg-[#FBF4E8] text-[#3A2A20] outline-none focus:border-[#E8836B] transition-colors resize-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#E8836B] text-white font-semibold text-sm shadow-[0_8px_20px_rgba(232,131,107,0.35)] hover:bg-[#d97056] transition-colors mt-1"
                >
                  Reserve Our Romantic Spot 🌹
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
