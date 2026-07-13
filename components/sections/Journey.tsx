"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/shared/Container";

export function Journey() {
  const sorted = [...achievements].sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  return (
    <section id="journey" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Journey"
          title="Milestones along the way"
          description="A chronological look at the moments that shaped where I am now."
        />

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary via-cyan to-violet/40 sm:left-1/2" />
          <div className="space-y-10">
            {sorted.map((item, i) => {
              const Icon = (Icons as any)[item.icon] ?? Icons.Star;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex flex-col gap-4 pl-12 sm:w-1/2 sm:pl-0 ${
                    isEven
                      ? "sm:pr-10 sm:text-right"
                      : "sm:ml-auto sm:pl-10"
                  }`}
                >
                  <span
                    className={`glass absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full text-cyan sm:top-1 ${
                      isEven ? "sm:-right-4 sm:left-auto" : "sm:-left-4"
                    }`}
                  >
                    <Icon size={14} />
                  </span>
                  <div className="glass glass-hover rounded-xl2 p-5">
                    <span className="text-xs font-medium uppercase tracking-widest text-cyan">
                      {item.date}
                    </span>
                    <h3 className="mt-1 font-display text-base font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
