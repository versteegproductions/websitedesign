"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, MapPin, CheckCircle2 } from "lucide-react";
import AnimatedSection from "./ui/AnimatedSection";
import SectionHeader from "./ui/SectionHeader";

const contactInfo = [
  { icon: Mail, label: "E-mail", value: "[E-MAIL]", href: "mailto:[E-MAIL]" },
  { icon: Phone, label: "Telefoon", value: "[TELEFOON]", href: "tel:[TELEFOON]" },
  { icon: MapPin, label: "Locatie", value: "Nederland", href: null },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    // Placeholder — koppel hier later een mail-service aan (bijv. Resend, Formspree)
    setTimeout(() => setStatus("sent"), 1500);
  }

  return (
    <section id="contact" className="relative py-28 px-6">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(59,91,255,0.1) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeader
          eyebrow="Contact"
          title={
            <>
              Klaar om jouw website{" "}
              <span className="text-gradient">naar het volgende niveau</span>
              {" "}te tillen?
            </>
          }
          description="Vertel ons over je project en we nemen binnen 24 uur contact met je op."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <AnimatedSection direction="left" className="lg:col-span-2 space-y-6">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="glass rounded-2xl p-6 border border-white/5 flex items-center gap-4"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-electric to-violet shrink-0">
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide mb-0.5">{label}</div>
                  {href ? (
                    <a href={href} className="text-white font-medium hover:text-electric transition-colors">
                      {value}
                    </a>
                  ) : (
                    <span className="text-white font-medium">{value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Response time badge */}
            <div className="glass rounded-2xl p-6 border border-electric/15">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-medium text-white">Beschikbaar voor nieuwe projecten</span>
              </div>
              <p className="text-slate-400 text-sm">Gemiddelde reactietijd: binnen 24 uur.</p>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection direction="right" className="lg:col-span-3">
            <div
              className="glass rounded-3xl p-8 md:p-10 border border-white/5"
              style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}
            >
              {status === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="inline-flex p-4 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
                    <CheckCircle2 size={32} className="text-green-400" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    Bericht ontvangen!
                  </h3>
                  <p className="text-slate-400">
                    Bedankt voor je bericht. We nemen zo snel mogelijk contact met je op.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      label="Naam"
                      id="name"
                      type="text"
                      placeholder="Jouw naam"
                      value={form.name}
                      onChange={(v) => setForm({ ...form, name: v })}
                      required
                    />
                    <FormField
                      label="E-mailadres"
                      id="email"
                      type="email"
                      placeholder="jij@bedrijf.nl"
                      value={form.email}
                      onChange={(v) => setForm({ ...form, email: v })}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                      Bericht <span aria-hidden className="text-electric">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="Vertel ons over je project — wat is je idee, wanneer wil je live en wat is je budget?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl bg-white/[0.04] border border-white/8 text-white placeholder-slate-600 px-4 py-3 text-sm focus:outline-none focus:border-electric/50 focus:bg-white/[0.06] transition-all duration-200 resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-electric to-violet text-white font-semibold text-base transition-all duration-200 hover:shadow-glow-blue disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Verzenden…
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Stuur bericht
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  id,
  type,
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string;
  id: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">
        {label} {required && <span aria-hidden className="text-electric">*</span>}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full rounded-xl bg-white/[0.04] border border-white/8 text-white placeholder-slate-600 px-4 py-3 text-sm focus:outline-none focus:border-electric/50 focus:bg-white/[0.06] transition-all duration-200"
        autoComplete={type === "email" ? "email" : "name"}
      />
    </div>
  );
}
