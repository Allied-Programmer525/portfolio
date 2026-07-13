"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Search, X, Star } from "lucide-react";
import { projects, projectCategories } from "@/data/projects";
import { Project } from "@/types";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/shared/Container";
import { GlassCard } from "@/components/shared/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Projects() {
  const [category, setCategory] = useState<(typeof projectCategories)[number]>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const featured = projects.find((p) => p.featured);

  return (
    <section id="projects" className="py-28">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="A mix of AI, Flutter apps, and data-driven tools — filter by category or search by name."
        />

        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass mb-10 grid gap-6 rounded-xl2 p-6 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-cyan">
                <Star size={14} className="fill-cyan text-cyan" /> Featured project
              </div>
              <h3 className="font-display text-xl font-semibold">
                {featured.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                {featured.description}
              </p>
            </div>
            <Button onClick={() => setSelected(featured)}>View details</Button>
          </motion.div>
        )}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm transition-colors",
                  category === cat
                    ? "border-cyan/50 bg-cyan/10 text-cyan"
                    : "border-border text-muted hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="glass flex h-10 items-center gap-2 rounded-full px-4">
            <Search size={16} className="text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none sm:w-48"
            />
          </div>
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
              >
                <GlassCard className="flex h-full flex-col">
                  <div className="mb-4 flex aspect-video items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 via-cyan/10 to-violet/15 font-display text-2xl font-semibold text-muted/60">
                    {project.title
                      .split(" ")
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")}
                  </div>
                  <span className="mb-2 w-fit rounded-full border border-border px-2.5 py-0.5 text-[11px] text-cyan">
                    {project.category}
                  </span>
                  <h3 className="font-display text-base font-semibold">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <button
                      onClick={() => setSelected(project)}
                      className="text-sm font-medium text-cyan hover:underline"
                    >
                      Details
                    </button>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="ml-auto text-muted hover:text-foreground"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="text-muted hover:text-foreground"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-muted">
            No projects match "{query}". Try a different search or category.
          </p>
        )}
      </Container>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl2 p-8"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 text-muted hover:text-foreground"
              >
                <X size={20} />
              </button>
              <span className="text-xs uppercase tracking-widest text-cyan">
                {selected.category} · {selected.year}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold">
                {selected.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {selected.longDescription}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                {selected.githubUrl && (
                  <a href={selected.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline">
                      <Github size={16} /> View Code
                    </Button>
                  </a>
                )}
                {selected.liveUrl ? (
                  <a href={selected.liveUrl} target="_blank" rel="noopener noreferrer">
                    <Button>
                      <ExternalLink size={16} /> Live Demo
                    </Button>
                  </a>
                ) : (
                  <Button disabled title="Live demo coming soon">
                    <ExternalLink size={16} /> Demo coming soon
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
