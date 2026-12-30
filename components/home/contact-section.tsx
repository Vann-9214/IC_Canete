import React from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import type { SocialLink } from "@/lib/types";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ContactForm } from "@/components/home/contact-form";

interface ContactSectionProps {
  socials?: SocialLink[];
}

const AVAILABILITY_TOPICS = [
  "Freelance Projects",
  "Collaborations",
  "Engineering Roles",
];

export function ContactSection({ socials = [] }: ContactSectionProps) {
  const directLinks = socials.filter((item) => item.url.trim().length > 0);

  return (
    <SectionWrapper id="contact" index="05" title="Contact Me">
      <div className="rounded-2xl bg-surface border border-border-subtle p-6 md:p-8 shadow-card">
        <div className="mb-6 space-y-4">
          <div className="space-y-1.5">
            <h3 className="font-sans text-lg font-semibold text-text-primary text-balance">
              Let&apos;s build something together.
            </h3>
            <p className="text-text-secondary text-sm md:text-base max-w-[68ch] leading-relaxed">
              Looking to hire me for a freelance project, team up on a collaboration, or discuss an engineering role? Drop a message below and I&apos;ll get back to you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {AVAILABILITY_TOPICS.map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center rounded-full bg-muted border border-border-subtle px-3 py-1 text-xs font-mono text-text-secondary"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        <ContactForm />

        {directLinks.length > 0 && (
          <div className="mt-6 pt-6 border-t border-border-subtle flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-text-muted">
            <span>Or reach out directly:</span>
            {directLinks.map((social) => {
              const isMail = social.url.startsWith("mailto:");
              const displayLabel = isMail
                ? social.url.replace(/^mailto:/, "")
                : social.label;

              return (
                <a
                  key={social.label}
                  href={social.url}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  className="inline-flex items-center gap-1 text-text-secondary hover:text-accent-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded"
                >
                  {isMail && <Mail size={13} aria-hidden="true" />}
                  <span>{displayLabel}</span>
                  {!isMail && <ArrowUpRight size={13} aria-hidden="true" />}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
