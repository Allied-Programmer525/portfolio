"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, Command } from "lucide-react";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { scrollToSection, cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Button } from "@/components/ui/button";

export function Navbar({ onOpenCommandPalette }: { onOpenCommandPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const active = useActiveSection(navigation.map((n) => n.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#home");
          }}
          className="glass flex items-center gap-2 rounded-full px-4 py-2 font-display text-sm font-semibold tracking-wide"
        >
          <span className="text-gradient">NS</span>
          <span className="hidden text-muted sm:inline">/ {profile.title}</span>
        </a>

        <nav className="glass hidden items-center gap-1 rounded-full px-2 py-2 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground",
                active === item.href && "text-foreground"
              )}
            >
              {active === item.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/[0.06]"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="glass hidden h-10 items-center gap-2 rounded-full px-3 text-xs text-muted hover:text-foreground sm:flex"
          >
            <Command size={14} />
            <span>⌘K</span>
          </button>
          <button
            onClick={() => setLight((v) => !v)}
            aria-label="Toggle light and dark mode"
            className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted hover:text-cyan"
          >
            {light ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => scrollToSection("#contact")}
            className="hidden sm:inline-flex"
          >
            Let's talk
          </Button>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted lg:hidden"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex justify-end p-6">
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="glass flex h-10 w-10 items-center justify-center rounded-full"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col items-center gap-6 pt-8">
              {navigation.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    scrollToSection(item.href);
                  }}
                  className="font-display text-2xl text-foreground"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
