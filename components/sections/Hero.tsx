"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, Download, FolderOpen, Mail, MousePointer2 } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { scrollToSection } from "@/lib/utils";

export function Hero() {
  const typed = useTypingEffect(profile.roles);
  const github = socialLinks.find((s) => s.id === "github");
  const linkedin = socialLinks.find((s) => s.id === "linkedin");

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full aurora-ring animate-spin-slow" />
      </div>

      <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-4 py-1.5 text-sm text-muted"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan" />
            Available for opportunities · {profile.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hey, I'm <span className="text-gradient">{profile.firstName}</span>
            <br />
            {profile.headline}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 h-8 font-mono text-lg text-cyan sm:text-xl"
            aria-live="polite"
          >
            {typed}
            <span className="ml-0.5 animate-blink">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button onClick={() => scrollToSection("#projects")}>
              <FolderOpen size={16} /> View Projects
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToSection("#contact")}
            >
              <Mail size={16} /> Contact Me
            </Button>
            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} download>
                <Button variant="outline">
                  <Download size={16} /> Resume
                </Button>
              </a>
            ) : (
              <Button
                variant="outline"
                disabled
                title="Resume link coming soon"
              >
                <Download size={16} /> Resume (coming soon)
              </Button>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="mt-8 flex items-center gap-3"
          >
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:text-cyan"
              >
                <Github size={18} />
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:text-cyan"
              >
                <Linkedin size={18} />
              </a>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-sm"
        >
          <div className="glass animate-float flex h-full w-full items-center justify-center rounded-[2rem] p-3 shadow-glow">
            <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
              <Image
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="(max-width: 768px) 320px, 384px"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <div className="glass absolute -bottom-4 -left-4 rounded-xl px-4 py-3 text-xs shadow-glow-cyan">
            <span className="block font-semibold text-cyan">
              {profile.yearsOfExperience}+ yrs
            </span>
            <span className="text-muted">building with Flutter</span>
          </div>
          <div className="glass absolute -right-4 -top-4 rounded-xl px-4 py-3 text-xs shadow-glow">
            <span className="block font-semibold text-primary-light">AI/ML</span>
            <span className="text-muted">& mobile apps</span>
          </div>
        </motion.div>
      </Container>

      <motion.button
        onClick={() => scrollToSection("#about")}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted sm:flex"
      >
        <MousePointer2 size={18} />
        <span className="text-xs tracking-widest">SCROLL</span>
      </motion.button>
    </section>
  );
}
