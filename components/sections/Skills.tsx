"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/shared/Container";
import { GlassCard } from "@/components/shared/GlassCard";

export function Skills() {
  return (
    <section id="skills" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="What I work with"
          description="Tools and technologies I use to turn ideas into shipped products."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => {
            const Icon = (Icons as any)[cat.icon] ?? Icons.Code2;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              >
                <GlassCard className="h-full">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-cyan/20 text-cyan">
                      <Icon size={18} />
                    </span>
                    <h3 className="font-display text-sm font-semibold">
                      {cat.category}
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {cat.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="text-muted">{skill.name}</span>
                          <span className="text-cyan">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full rounded-full bg-aurora-gradient"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
