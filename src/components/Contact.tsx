import { useState } from "react";
import { Check, Copy, AtSign, Globe, Link2, Mail, MapPin, Phone, Info } from "lucide-react";
import { contact } from "@/data/content";
import { settings } from "@/data/settings";
import { Reveal } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const c = settings.contact;

  const href = `mailto:${c.email}?subject=${encodeURIComponent(c.mailSubject)}&body=${encodeURIComponent(c.mailBody)}`;

  const copy = async () => {
    const text = `${c.mailSubject}\n\n${c.mailBody}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* لا شيء */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const socials = [
    { url: c.social.x, label: "منصة X", Icon: AtSign },
    { url: c.social.linkedin, label: "لينكدإن", Icon: Link2 },
    { url: c.social.instagram, label: "إنستغرام", Icon: Globe },
  ].filter((s) => s.url);

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-[#1d7d5d] py-16 text-white sm:py-20 lg:py-24">
      <div className="pattern-light absolute inset-0 -z-10" aria-hidden="true" />
      <div className="absolute -bottom-24 start-10 -z-10 h-72 w-72 rounded-full bg-lime/25 blur-3xl" aria-hidden="true" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="contact-title" className="text-3xl font-black leading-snug sm:text-4xl lg:text-[2.6rem]">
            {contact.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-9 text-white/90 sm:text-lg">{contact.text}</p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={href}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-lime px-8 py-3 text-base font-extrabold text-navy shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#a6d32a]"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              {contact.cta}
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/50 px-6 py-3 text-base font-bold text-white transition hover:border-white hover:bg-white/10"
            >
              {copied ? <Check className="h-5 w-5 text-lime" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
              {copied ? contact.copied : contact.copy}
            </button>
          </div>
          <p className="sr-only" role="status" aria-live="polite">
            {copied ? contact.copied : ""}
          </p>

          {!c.email && (
            <p className="mx-auto mt-6 flex max-w-xl items-start gap-2.5 rounded-xl bg-black/20 px-4 py-3 text-start text-sm leading-7 text-white/85">
              <Info className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {contact.noEmailNote}
            </p>
          )}

          {(c.phone || c.address || socials.length > 0) && (
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold">
              {c.email && (
                <li className="inline-flex items-center gap-2" dir="ltr">
                  <Mail className="h-4 w-4 text-lime" aria-hidden="true" />
                  <a href={`mailto:${c.email}`} className="link-underline">
                    {c.email}
                  </a>
                </li>
              )}
              {c.phone && (
                <li className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-lime" aria-hidden="true" />
                  <a href={`tel:${c.phone.replace(/\s/g, "")}`} dir="ltr" className="link-underline">
                    {c.phone}
                  </a>
                </li>
              )}
              {c.address && (
                <li className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-lime" aria-hidden="true" />
                  {c.address}
                </li>
              )}
              {socials.map(({ url, label, Icon }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 link-underline">
                    <Icon className="h-4 w-4 text-lime" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  );
}
