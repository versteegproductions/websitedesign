"use client";

import { motion } from "framer-motion";
import { Globe, Code2, Wrench, Server, Palette, BarChart3 } from "lucide-react";
import AnimatedSection from "./ui/AnimatedSection";
import SectionHeader from "./ui/SectionHeader";

const services = [
  {
    icon: Palette,
    title: "Webdesign",
    description:
      "Strakke, op maat gemaakte ontwerpen die je merk perfect weerspiegelen. Van wireframe tot eindresultaat — design dat indruk maakt.",
    accent: "from-electric to-electric-light",
    glow: "rgba(59,91,255,0.2)",
  },
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Razendsnelle, toegankelijke websites gebouwd met moderne technologieën zoals Next.js en React. Schone code, vliegensvlug.",
    accent: "from-violet to-violet-light",
    glow: "rgba(124,58,237,0.2)",
  },
  {
    icon: Globe,
    title: "Hosting & Domein",
    description:
      "Wij regelen hosting, SSL en domeinnaam zodat jij er niet over na hoeft te denken. 99.9% uptime, altijd online.",
    accent: "from-electric to-violet",
    glow: "rgba(59,91,255,0.15)",
  },
  {
    icon: Wrench,
    title: "Onderhoud",
    description:
      "Updates, beveiligingspatches en kleine aanpassingen — wij houden je website fris en veilig. Geen verrassingen.",
    accent: "from-violet-light to-electric",
    glow: "rgba(168,85,247,0.2)",
  },
  {
    icon: BarChart3,
    title: "Conversie-optimalisatie",
    description:
      "A/B-testen, analytics en UX-verbeteringen om méér bezoekers te converteren naar betalende klanten.",
    accent: "from-electric to-violet-light",
    glow: "rgba(59,91,255,0.18)",
  },
  {
    icon: Server,
    title: "Advies & Strategie",
    description:
      "Niet zeker waar te beginnen? Wij denken mee over je digitale strategie en helpen de juiste keuzes te maken.",
    accent: "from-violet to-electric",
    glow: "rgba(124,58,237,0.18)",
  },
];

export default function Services() {
  return (
    <section id="diensten" className="relative py-28 px-6">
      {/* Section glow */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(59,91,255,0.08) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeader
          eyebrow="Wat wij doen"
          title={
            <>
              Alles wat jouw website{" "}
              <span className="text-gradient">succesvol</span> maakt
            </>
          }
          description="Van het eerste ontwerp tot live op het web — en alles daarna. Wij zijn jouw vaste digitale partner."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 0.08}>
              <ServiceCard service={service} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: (typeof services)[0] }) {
  const Icon = service.icon;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative glass glass-hover rounded-2xl p-7 h-full"
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
    >
      {/* Gradient glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${service.glow} 0%, transparent 60%)`,
        }}
        aria-hidden
      />

      {/* Icon */}
      <div
        className={`relative inline-flex p-3 rounded-xl bg-gradient-to-br ${service.accent} mb-5`}
        style={{ boxShadow: `0 4px 20px ${service.glow}` }}
      >
        <Icon size={22} className="text-white" />
      </div>

      {/* Text */}
      <h3 className="font-display text-xl font-semibold text-white mb-3 group-hover:text-gradient transition-all duration-200">
        {service.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
    </motion.div>
  );
}
