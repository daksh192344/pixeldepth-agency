import { ExternalLink } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const projects = [
  {
    title: "NovaPay",
    category: "Fintech Platform",
    description:
      "A next-gen payment dashboard with real-time analytics and seamless UX.",
    tags: ["React", "Node.js", "PostgreSQL"],
    accent: "#3B82F6",
    bg: "from-blue-600/30 to-indigo-900/40",
  },
  {
    title: "GreenLeaf",
    category: "E-Commerce",
    description:
      "An eco-friendly marketplace with immersive product pages and checkout flows.",
    tags: ["Next.js", "Shopify", "Tailwind"],
    accent: "#34D399",
    bg: "from-emerald-600/30 to-teal-900/40",
  },
  {
    title: "Orbita",
    category: "SaaS Dashboard",
    description:
      "A B2B analytics platform processing millions of data points with stunning visualizations.",
    tags: ["TypeScript", "D3.js", "AWS"],
    accent: "#8B5CF6",
    bg: "from-purple-600/30 to-violet-900/40",
  },
  {
    title: "LuxHotel",
    category: "Hospitality",
    description:
      "A luxury hotel booking experience with cinematic scrolling and 3D room previews.",
    tags: ["Three.js", "GSAP", "Strapi"],
    accent: "#F59E0B",
    bg: "from-amber-600/30 to-orange-900/40",
  },
];

function ProjectCard({
  project,
  index,
}: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="group relative glass-card rounded-2xl overflow-hidden cursor-pointer"
      data-ocid={`portfolio.item.${index + 1}`}
    >
      {/* Visual area */}
      <div
        className={`relative h-52 bg-gradient-to-br ${project.bg} flex items-center justify-center overflow-hidden`}
      >
        {/* Abstract grid decoration */}
        <div className="absolute inset-0 grid-pattern opacity-30" />

        {/* Project initial big letter */}
        <span
          className="text-8xl font-black opacity-20 select-none transition-transform duration-500 group-hover:scale-110"
          style={{ color: project.accent }}
        >
          {project.title[0]}
        </span>

        {/* Accent circle */}
        <div
          className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-30 transition-opacity duration-300 group-hover:opacity-50"
          style={{ background: project.accent }}
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: project.accent }}
          >
            <ExternalLink className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <div>
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: project.accent }}
            >
              {project.category}
            </span>
            <h3 className="text-xl font-bold text-foreground mt-1">
              {project.title}
            </h3>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-xs font-medium"
              style={{
                background: `${project.accent}15`,
                color: project.accent,
                border: `1px solid ${project.accent}25`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, amount: 0.5 });

  return (
    <section id="portfolio" className="relative py-28 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 0% 50%, rgba(59,130,246,0.07) 0%, transparent 60%)",
        }}
      />

      <div className="container mx-auto px-6">
        <div ref={titleRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold tracking-widest uppercase neon-text-purple mb-4"
          >
            Our Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-foreground"
          >
            Projects That
            <span className="gradient-text"> Inspire</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
          >
            A selection of our finest work across industries, from startups to
            global enterprises.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
