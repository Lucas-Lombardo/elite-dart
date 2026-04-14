"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand to-brand-dark p-8 sm:p-12"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 400 200">
              <circle cx="350" cy="100" r="80" stroke="white" strokeWidth="1" fill="none" />
              <circle cx="350" cy="100" r="60" stroke="white" strokeWidth="1" fill="none" />
              <circle cx="350" cy="100" r="40" stroke="white" strokeWidth="1" fill="none" />
              <circle cx="350" cy="100" r="20" fill="white" />
            </svg>
          </div>

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
              Offres speciales
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">
              Decouvrez nos promotions
            </h2>
            <p className="mt-3 text-white/80 max-w-md">
              Profitez de prix reduits sur une selection de produits de qualite.
              Offres limitees.
            </p>
            <Link
              href="/promotions"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-white text-brand font-semibold rounded-lg hover:bg-white/90 transition-colors"
            >
              Voir les promotions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
