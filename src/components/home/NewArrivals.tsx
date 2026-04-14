"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ARRIVALS = [
  {
    name: "GOAT QUARTERBACK 24G",
    price: "64,95",
    image: "https://elitedarts.fr/wp-content/uploads/2026/02/IMG_3462.webp",
    slug: "goat-quarterback-tungsten-24-gram",
  },
  {
    name: "BULLET APEX SISAL",
    price: "59,95",
    image: "https://elitedarts.fr/wp-content/uploads/2026/02/IMG_3419.jpg",
    slug: "bullet-apex-brazilian-sisal",
  },
  {
    name: "BULLET FANG 23G",
    price: "64,95",
    image: "https://elitedarts.fr/wp-content/uploads/2026/02/4jGCpuPeDm-FANG-6-JPEG.jpg",
    slug: "bullet-fang-23g",
  },
];

export function NewArrivals() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-surface via-surface-elevated to-surface border border-surface-border"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left: Content */}
            <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="text-xs font-semibold uppercase tracking-widest text-brand"
              >
                Selection premium
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
                className="mt-3 text-3xl sm:text-4xl font-black text-white leading-tight"
              >
                Des flechettes pour
                <br />
                <span className="text-brand">chaque style</span> de jeu
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="mt-4 text-muted-foreground max-w-md"
              >
                Du debutant au competiteur, trouvez le set qui correspond
                a votre niveau et a vos ambitions.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
              >
                <Link
                  href="/boutique"
                  className="mt-8 group inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-hover text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-brand/20"
                >
                  Explorer la collection
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </div>

            {/* Right: Product images grid */}
            <div className="relative p-6 sm:p-8 lg:p-12">
              <div className="grid grid-cols-3 gap-3">
                {ARRIVALS.map((product, i) => (
                  <motion.div
                    key={product.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <Link
                      href={`/boutique/${product.slug}`}
                      className="group block rounded-xl overflow-hidden bg-background border border-surface-border hover:border-brand/30 transition-all"
                    >
                      <div className="aspect-square relative overflow-hidden">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={200}
                          height={200}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="p-2">
                        <p className="text-[11px] font-medium text-white truncate">{product.name}</p>
                        <p className="text-[11px] font-bold text-brand">{product.price} &euro;</p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
