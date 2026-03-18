import { CheckCircle } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import AboutShape from "./AboutShape";

const highlights = [
  "Human-centered design philosophy",
  "Agile development workflow",
  "Scalable, maintainable code",
  "Post-launch support & analytics",
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 100% 50%, rgba(59,130,246,0.07) 0%, transparent 60%)",
        }}
      />

      <div className="container mx-auto px-6">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block text-xs font-semibold tracking-widest uppercase neon-text-blue mb-4">
              Who We Are
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Crafting the Web&apos;s
              <span className="gradient-text"> Next Chapter</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Founded by designers and engineers who believed the web could be
              more beautiful, more performant, and more human. Bettercoders is a
              collective of passionate craftspeople who obsess over every pixel
              and line of code.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We&apos;ve partnered with startups, scale-ups, and Fortune 500s to
              ship products that define categories. Our secret? Deep
              collaboration, bold thinking, and relentless iteration.
            </p>

            <ul className="space-y-3 mb-10">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-foreground"
                >
                  <CheckCircle
                    className="w-5 h-5 flex-shrink-0"
                    style={{ color: "#3B82F6" }}
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex gap-8">
              {[
                { value: "12+", label: "Team Members" },
                { value: "40+", label: "Happy Clients" },
                { value: "5★", label: "Avg. Rating" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold gradient-text">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 3D Canvas column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative h-80 md:h-[480px]"
          >
            {/* Glow behind canvas */}
            <div
              className="absolute inset-0 rounded-3xl blur-3xl opacity-20"
              style={{
                background:
                  "radial-gradient(circle, #3B82F6 0%, #8B5CF6 50%, transparent 70%)",
              }}
            />
            <AboutShape />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
