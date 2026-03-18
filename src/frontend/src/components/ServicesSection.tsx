import { Code, Layers, Palette } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const services = [
  {
    icon: Palette,
    title: "Web Design",
    description:
      "Visually stunning, pixel-perfect designs that make your brand unforgettable. We blend aesthetics with strategy to create experiences users love.",
    features: [
      "Custom UI Design",
      "Brand Identity",
      "Responsive Layouts",
      "Design Systems",
    ],
    color: "#3B82F6",
    gradient: "from-blue-500/20 to-blue-600/5",
  },
  {
    icon: Layers,
    title: "UI/UX Design",
    description:
      "User-centered design that converts visitors into customers. We research, wireframe, prototype, and validate to build frictionless digital journeys.",
    features: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
    ],
    color: "#8B5CF6",
    gradient: "from-purple-500/20 to-purple-600/5",
  },
  {
    icon: Code,
    title: "Development",
    description:
      "Clean, performant code that scales. From MVPs to enterprise platforms, we engineer robust solutions with modern tech stacks and best practices.",
    features: [
      "React / Next.js",
      "Node.js Backends",
      "Web3 Integration",
      "Performance Optimization",
    ],
    color: "#60A5FA",
    gradient: "from-sky-400/20 to-sky-500/5",
  },
];

function ServiceCard({
  service,
  index,
}: { service: (typeof services)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className="group relative glass-card rounded-2xl p-8 cursor-default hover:scale-[1.02] transition-transform duration-300"
      style={{
        boxShadow: `0 0 40px ${service.color}18`,
      }}
      data-ocid={`services.card.${index + 1}`}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-6 right-6 h-px rounded-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${service.color}80, transparent)`,
        }}
      />

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
        style={{
          background: `${service.color}20`,
          border: `1px solid ${service.color}30`,
        }}
      >
        <service.icon className="w-7 h-7" style={{ color: service.color }} />
      </div>

      <h3 className="text-2xl font-bold text-foreground mb-3">
        {service.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed mb-6">
        {service.description}
      </p>

      <ul className="space-y-2">
        {service.features.map((feat) => (
          <li
            key={feat}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: service.color }}
            />
            {feat}
          </li>
        ))}
      </ul>

      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 60px ${service.color}08` }}
      />
    </motion.div>
  );
}

export default function ServicesSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, amount: 0.5 });

  return (
    <section id="services" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(139,92,246,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6">
        {/* Title */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold tracking-widest uppercase neon-text-blue mb-4"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-foreground"
          >
            Services Built for
            <span className="gradient-text"> Impact</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
          >
            From concept to launch, we deliver end-to-end digital solutions that
            drive real business results.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
