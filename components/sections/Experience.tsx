"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/shared/Container";
import { GlassCard } from "@/components/shared/GlassCard";
import { Badge } from "@/components/ui/badge";

export function Experience() {
  return (
    <section id="experience" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Where I've put in the work"
          description="Teaching, interning, and building for a real government initiative."
        />

        <div className="relative space-y-8 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-primary before:via-cyan before:to-violet/40 sm:before:left-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-14 sm:pl-20"
            >
              <span className="glass absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full text-cyan sm:h-12 sm:w-12">
                <Briefcase size={18} />
              </span>

              <GlassCard>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">
                    {exp.role}
                  </h3>
                  <span className="text-xs text-muted">
                    {exp.startDate} — {exp.endDate}
                  </span>
                </div>
                <p className="mt-1 text-sm text-cyan">
                  {exp.organization} · {exp.location}
                </p>
                <p className="mt-3 text-sm text-muted">{exp.description}</p>
                <ul className="mt-4 space-y-2">
                  {exp.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-cyan" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
