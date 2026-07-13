"use client";

import { Github, Linkedin, Mail, Phone, Heart } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { navigation } from "@/data/navigation";
import { Container } from "@/components/shared/Container";
import { scrollToSection } from "@/lib/utils";

const icons: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-14">
      <Container>
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold text-gradient">
              {profile.name}
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted">
              {profile.title}. Based in {profile.location}.
            </p>
            <div className="mt-5 flex gap-3">
              {socialLinks.map((link) => {
                const Icon = icons[link.icon] ?? Mail;
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target={link.url.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:text-cyan"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-4 font-display text-sm font-semibold">Quick Links</p>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="text-sm text-muted transition-colors hover:text-cyan"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-display text-sm font-semibold">Get in Touch</p>
            <ul className="space-y-2 text-sm text-muted">
              <li>{profile.email}</li>
              <li>{profile.phone}</li>
              <li>{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={12} className="fill-cyan text-cyan" /> using
            Next.js &amp; Tailwind CSS
          </p>
        </div>
      </Container>
    </footer>
  );
}
