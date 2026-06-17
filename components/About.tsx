"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import AnimatedSection from "./ui/AnimatedSection";

const reasons = [
  "Maatwerk — geen templates, altijd uniek",
  "Razendsnelle laadtijden, hoge Google-scores",
  "Transparant proces, vaste prijs — geen verrassingen",
  "Persoonlijk contact, snelle reactietijden",
  "Volledig responsive, ook perfect op mobiel",
  "Langetermijnpartner, ook na de lancering bereikbaar",
];

export default function About() {
  return (
    <section id="over" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <AnimatedSection direction="left">
            <div className="relative">
              {/* Card stack effect */}
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                {/* Back card */}
                <div
                  className="absolute inset-0 rounded-3xl rotate-3 scale-95"
                  style={{
                    background: "linear-gradient(135deg, rgba(59,91,255,0.15), rgba(124,58,237,0.15))",
                    border: "1px solid rgba(59,91,255,0.2)",
                  }}
                />
                {/* Front card */}
                <motion.div
                  whileHover={{ rotate: -1, scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  className="relative glass rounded-3xl p-8 border border-white/8"
                  style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
                >
                  {/* Placeholder avatar */}
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-electric to-violet mb-6 flex items-center justify-center text-white text-2xl font-display font-bold">
                    JD
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    [NAAM]
                  </h3>
                  <p className="text-electric text-sm font-medium mb-4">
                    Oprichter & Lead Designer/Developer
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Met een passie voor strakke interfaces en schone code help ik bedrijven om
                    hun online aanwezigheid naar het volgende niveau te tillen. Elk project
                    is een kans om iets moois en functioneels te bouwen.
                  </p>

                  {/* Stats */}
                  <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
                    <div>
                      <div className="font-display text-2xl font-bold text-gradient">5+</div>
                      <div className="text-xs text-slate-500 mt-0.5">Jaar ervaring</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-bold text-gradient">50+</div>
                      <div className="text-xs text-slate-500 mt-0.5">Tevreden klanten</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 border border-electric/20 shadow-glow-sm hidden lg:block"
              >
                <div className="text-xs text-slate-400">Gemiddeld projecttijdlijn</div>
                <div className="font-display text-lg font-bold text-white mt-0.5">2–4 weken</div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Right — text */}
          <AnimatedSection direction="right">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-electric mb-4">
              Over ons
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Waarom kiezen voor{" "}
              <span className="text-gradient">[BEDRIJFSNAAM]</span>?
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Wij zijn geen groot bureau met honderd schakels. Jij werkt direct met de
              designer én developer aan jouw project. Dat betekent snellere communicatie,
              meer betrokkenheid en een eindresultaat dat écht klopt.
            </p>

            <ul className="space-y-3">
              {reasons.map((reason, i) => (
                <motion.li
                  key={reason}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="flex items-center gap-3 text-slate-300 text-sm"
                >
                  <CheckCircle2 size={16} className="text-electric shrink-0" />
                  {reason}
                </motion.li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-electric text-white font-semibold text-sm hover:bg-electric-light hover:shadow-glow-sm transition-all duration-200"
              >
                Laten we samenwerken
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
