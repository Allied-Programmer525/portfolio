"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/shared/Container";
import { GlassCard } from "@/components/shared/GlassCard";

export function Services() {
  return (
    <section id="services" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="How I can help"
          description="From a Flutter MVP to an AI feature bolted onto an existing product."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = (Icons as any)[service.icon] ?? Icons.Sparkles;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <GlassCard className="h-full">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-aurora-gradient text-white">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-base font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {service.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
