"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MOCK_CATEGORIES } from "@/lib/mock-data";

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-black text-white">Toutes les categories</h1>
        <p className="mt-2 text-muted-foreground">
          Parcourez notre catalogue complet d&apos;equipement de flechettes
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {MOCK_CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Link
              href={`/categories/${cat.slug}`}
              className="group block rounded-xl overflow-hidden bg-surface border border-surface-border hover:border-brand/40 transition-all duration-300 hover:shadow-xl hover:shadow-brand/5"
            >
              <div className="aspect-square relative overflow-hidden bg-surface-elevated">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h2 className="text-lg font-bold text-white">{cat.name}</h2>
                  <p className="text-xs text-white/70 mt-0.5">{cat.productCount} produits</p>
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs text-muted-foreground">{cat.description}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
