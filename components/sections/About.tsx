"use client";

import { motion } from "framer-motion";
import { Sparkles, MapPin, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/shared/Container";
import { GlassCard } from "@/components/shared/GlassCard";

export function About() {
  return (
    <section id="about" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="The person behind the code"
          description="A quick look at how I got here, and what I'm building toward."
        />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5">
            {profile.bio.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-base leading-relaxed text-muted"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="space-y-4">
            <GlassCard>
              <div className="mb-3 flex items-center gap-2 text-cyan">
                <MapPin size={18} />
                <span className="font-display text-sm font-semibold">Based in</span>
              </div>
              <p className="text-sm text-muted">{profile.location}</p>
            </GlassCard>

            <GlassCard>
              <div className="mb-3 flex items-center gap-2 text-cyan">
                <GraduationCap size={18} />
                <span className="font-display text-sm font-semibold">Focus areas</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-border bg-white/[0.03] px-3 py-1 text-xs text-muted"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </GlassCard>

            <GlassCard>
              <div className="mb-3 flex items-center gap-2 text-cyan">
                <Sparkles size={18} />
                <span className="font-display text-sm font-semibold">
                  Currently learning
                </span>
              </div>
              <ul className="space-y-2 text-sm text-muted">
                {profile.currentlyLearning.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-cyan" />
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
