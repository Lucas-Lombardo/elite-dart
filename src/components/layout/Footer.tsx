"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT } from "@/lib/constants";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-surface border-t border-surface-border">
      {/* Newsletter section */}
      <div className="border-b border-surface-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold text-white">
                Inscrivez-vous a notre newsletter
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Recevez nos offres exclusives et nouveautes en avant-premiere.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmail("");
              }}
              className="flex w-full md:w-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email"
                required
                className="h-12 px-4 bg-surface-elevated border border-surface-border rounded-l-lg text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent w-full md:w-72"
              />
              <button
                type="submit"
                className="h-12 px-6 bg-brand hover:bg-brand-hover text-white font-semibold rounded-r-lg transition-colors flex items-center gap-2 shrink-0"
              >
                <span className="hidden sm:inline">S&apos;inscrire</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
              Votre boutique de materiel de flechettes francaise. Des marques de
              qualite, un service client prioritaire.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface-elevated text-muted-foreground hover:text-white hover:bg-brand transition-colors"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Liens rapides
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                { label: "Boutique", href: "/boutique" },
                { label: "Categories", href: "/categories" },
                { label: "Contact", href: "/contact" },
                { label: "Mon compte", href: "/mon-compte" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  {CONTACT.address}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Informations
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                { label: "CGV et CGU", href: "/cgv" },
                { label: "Mentions legales", href: "/mentions-legales" },
                {
                  label: "Politique de confidentialite",
                  href: "/politique-confidentialite",
                },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-surface-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-xs text-muted-foreground">
            Elite Darts &copy; {new Date().getFullYear()}. Tous droits reserves.
          </p>
        </div>
      </div>
    </footer>
  );
}
