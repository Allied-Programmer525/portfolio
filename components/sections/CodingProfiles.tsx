"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Code2 } from "lucide-react";
import { SiLeetcode, SiCodechef, SiGeeksforgeeks } from "react-icons/si";
import { codingProfiles } from "@/data/codingProfiles";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/shared/Container";
import { GlassCard } from "@/components/shared/GlassCard";

const icons: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  leetcode: SiLeetcode,
  codechef: SiCodechef,
  gfg: SiGeeksforgeeks,
};

export function CodingProfiles() {
  return (
    <section id="coding-profiles" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Coding Profiles"
          title="Find me across platforms"
          description="Where I practice, compete, and share what I build. Stats update as I go."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {codingProfiles.map((cp, i) => {
            const Icon = icons[cp.icon] ?? Code2;
            return (
              <motion.a
                key={cp.id}
                href={cp.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="block"
              >
                <GlassCard className="h-full">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-cyan/20 text-cyan">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-semibold">
                        {cp.platform}
                      </h3>
                      <p className="text-xs text-muted">@{cp.username}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {cp.stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-display text-lg font-semibold text-gradient">
                          {stat.value}
                        </p>
                        <p className="text-xs text-muted">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
