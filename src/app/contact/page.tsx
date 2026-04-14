"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto"
      >
        <h1 className="text-3xl font-black text-white">Contactez-nous</h1>
        <p className="mt-3 text-muted-foreground">
          Une question, une demande ? Notre equipe est a votre disposition.
        </p>
      </motion.div>

      <div className="mt-12 grid lg:grid-cols-3 gap-8">
        {/* Contact info cards */}
        <div className="space-y-4">
          {[
            { icon: MapPin, label: "Adresse", value: CONTACT.address },
            { icon: Phone, label: "Telephone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
            { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
          ].map(({ icon: Icon, label, value, href }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-5 rounded-xl bg-surface border border-surface-border"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-brand/10">
                  <Icon className="h-5 w-5 text-brand" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-medium text-white hover:text-brand transition-colors">{value}</a>
                  ) : (
                    <p className="text-sm font-medium text-white">{value}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2"
        >
          {sent ? (
            <div className="h-full flex items-center justify-center rounded-xl bg-surface border border-surface-border p-12 text-center">
              <div>
                <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-green-500/10 mb-4">
                  <Send className="h-7 w-7 text-green-400" />
                </div>
                <h2 className="text-xl font-bold text-white">Message envoye !</h2>
                <p className="mt-2 text-muted-foreground">Nous vous repondrons dans les plus brefs delais.</p>
                <button onClick={() => setSent(false)} className="mt-6 text-sm text-brand hover:text-brand-hover">
                  Envoyer un autre message
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={e => { e.preventDefault(); setSent(true); }}
              className="p-8 rounded-xl bg-surface border border-surface-border space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-white mb-1.5">Nom</label>
                  <input
                    type="text" required
                    className="w-full h-10 px-4 rounded-lg bg-surface-elevated border border-surface-border text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-1.5">Email</label>
                  <input
                    type="email" required
                    className="w-full h-10 px-4 rounded-lg bg-surface-elevated border border-surface-border text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand"
                    placeholder="votre@email.fr"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">Sujet</label>
                <input
                  type="text" required
                  className="w-full h-10 px-4 rounded-lg bg-surface-elevated border border-surface-border text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand"
                  placeholder="Sujet de votre message"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">Message</label>
                <textarea
                  required rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-surface-border text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand resize-none"
                  placeholder="Votre message..."
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-brand hover:bg-brand-hover text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-brand/25"
              >
                <Send className="h-4 w-4" />
                Envoyer le message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
