"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certificates } from "@/data/certificates";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/shared/Container";
import { GlassCard } from "@/components/shared/GlassCard";

export function Certificates() {
  if (certificates.length === 0) return null;

  return (
    <section id="certificates" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Certificates"
          title="Learning, formalized"
          description="Courses and certifications that back up what I practice day to day."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <GlassCard className="flex h-full flex-col">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-violet/20 text-violet">
                  <Award size={18} />
                </div>
                <h3 className="font-display text-sm font-semibold leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {cert.issuer} · {cert.date}
                </p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs text-cyan hover:underline"
                  >
                    View credential <ExternalLink size={12} />
                  </a>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
