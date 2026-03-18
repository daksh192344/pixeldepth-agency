import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      {/* Deep gradient bg */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(59,130,246,0.12) 0%, rgba(139,92,246,0.08) 40%, transparent 70%), #050510",
        }}
      />
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container mx-auto px-6" ref={ref}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold tracking-widest uppercase neon-text-blue mb-4"
          >
            Get in Touch
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6"
          >
            Ready to Build
            <br />
            <span className="gradient-text">Something Amazing?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground mb-12"
          >
            Tell us about your project and let&apos;s create something
            extraordinary together. We respond within 24 hours.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a
              href="mailto:hello@bettercoders.io"
              className="group flex items-center gap-2 px-10 py-4 rounded-full font-bold text-lg text-white transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
                boxShadow:
                  "0 0 40px rgba(59,130,246,0.4), 0 0 80px rgba(139,92,246,0.2)",
              }}
              data-ocid="contact.primary_button"
            >
              Let&apos;s Talk
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="mailto:hello@bettercoders.io"
              className="flex items-center gap-2 px-10 py-4 rounded-full font-bold text-lg text-foreground glass-card hover:scale-105 transition-all duration-300"
              data-ocid="contact.secondary_button"
            >
              <Mail className="w-5 h-5" style={{ color: "#3B82F6" }} />
              Send Email
            </a>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid sm:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Mail,
                label: "Email",
                value: "hello@bettercoders.io",
                href: "mailto:hello@bettercoders.io",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+1 (415) 555-0192",
                href: "tel:+14155550192",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "San Francisco, CA",
                href: "#",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="glass-card rounded-2xl p-5 flex flex-col items-center gap-3 group hover:scale-[1.03] transition-transform duration-300"
                data-ocid={`contact.${item.label.toLowerCase()}.link`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(59,130,246,0.15)",
                    border: "1px solid rgba(59,130,246,0.25)",
                  }}
                >
                  <item.icon className="w-5 h-5" style={{ color: "#3B82F6" }} />
                </div>
                <div className="text-center">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    {item.label}
                  </div>
                  <div className="text-sm font-medium text-foreground mt-0.5">
                    {item.value}
                  </div>
                </div>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
