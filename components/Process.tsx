"use client";

import { motion } from "framer-motion";
import { MessageSquare, Pencil, Hammer, Rocket } from "lucide-react";
import AnimatedSection from "./ui/AnimatedSection";
import SectionHeader from "./ui/SectionHeader";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Intake & Strategie",
    description:
      "Wij beginnen met een diepgaand gesprek over jouw doelen, doelgroep en concurrenten. Zo leggen we de basis voor een website die echt werkt.",
    color: "from-electric to-electric-light",
    glow: "rgba(59,91,255,0.25)",
  },
  {
    number: "02",
    icon: Pencil,
    title: "Ontwerp",
    description:
      "Op basis van de intake maken wij een uniek ontwerp in Figma. Jij geeft feedback, wij passen aan — totdat het perfect is.",
    color: "from-electric to-violet",
    glow: "rgba(100,70,237,0.25)",
  },
  {
    number: "03",
    icon: Hammer,
    title: "Bouw & Development",
    description:
      "Het goedgekeurde ontwerp wordt omgezet naar een razendsnelle, toegankelijke website. Clean code, pixel-perfect resultaat.",
    color: "from-violet to-violet-light",
    glow: "rgba(124,58,237,0.25)",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Oplevering & Lancering",
    description:
      "Na uitgebreid testen lanceren wij de site. Wij begeleiden de livegang en zorgen dat alles soepel loopt — ook daarna.",
    color: "from-violet-light to-electric",
    glow: "rgba(168,85,247,0.25)",
  },
];

export default function Process() {
  return (
    <section id="werkwijze" className="relative py-28 px-6">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(124,58,237,0.06) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeader
          eyebrow="Onze werkwijze"
          title={
            <>
              Van idee tot{" "}
              <span className="text-gradient">live website</span>
              {" "}in 4 stappen
            </>
          }
          description="Een transparant en gestroomlijnd proces — geen verrassingen, wel resultaat."
        />

        {/* Timeline */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px"
            style={{ background: "linear-gradient(90deg, rgba(59,91,255,0.3), rgba(168,85,247,0.3))" }}
            aria-hidden
          />

          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.12} direction="up">
              <StepCard step={step} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepCard({ step }: { step: (typeof steps)[0] }) {
  const Icon = step.icon;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative glass glass-hover rounded-2xl p-7 text-center"
    >
      {/* Step number */}
      <div className="text-xs font-bold tracking-[0.2em] text-slate-600 mb-4 uppercase">
        {step.number}
      </div>

      {/* Icon circle */}
      <div className="relative inline-flex mb-5">
        <div
          className={`p-4 rounded-2xl bg-gradient-to-br ${step.color}`}
          style={{ boxShadow: `0 8px 24px ${step.glow}` }}
        >
          <Icon size={24} className="text-white" />
        </div>
      </div>

      {/* Text */}
      <h3 className="font-display text-lg font-semibold text-white mb-3">
        {step.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
    </motion.div>
  );
}
