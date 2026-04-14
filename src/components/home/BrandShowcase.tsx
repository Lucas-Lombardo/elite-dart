"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BRANDS } from "@/lib/constants";

export function BrandShowcase() {
  return (
    <section className="bg-surface border-y border-surface-border py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8"
        >
          Nos marques partenaires
        </motion.p>
        <div className="flex items-center justify-center gap-12 flex-wrap">
          {BRANDS.map((brand, i) => (
            <motion.div
              key={brand.slug}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                href={`/marques/${brand.slug}`}
                className="text-2xl font-black text-white/20 hover:text-brand transition-all duration-300 tracking-wider uppercase hover:scale-110 inline-block"
              >
                {brand.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
