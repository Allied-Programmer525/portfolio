"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/shared/Container";
import { GlassCard } from "@/components/shared/GlassCard";

export function Education() {
  return (
    <section id="education" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Education"
          title="Academic timeline"
          description="From diploma foundations to a B.Tech in Computer Engineering."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="h-full">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-cyan/20 text-cyan">
                  <GraduationCap size={20} />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">
                    {edu.degree}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-cyan">{edu.institution}</p>
                <p className="text-xs text-muted">
                  {edu.location} · {edu.startDate} – {edu.endDate}
                </p>
                <p className="mt-3 text-sm text-muted">{edu.description}</p>
                <span className="mt-4 inline-block rounded-full border border-border bg-white/[0.03] px-3 py-1 text-xs text-muted">
                  {edu.score}
                </span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
