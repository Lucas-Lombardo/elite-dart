"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/product/ProductCard";
import { getFeaturedProducts } from "@/lib/mock-data";

const products = getFeaturedProducts();

export function FeaturedProducts() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Produits populaires
            </h2>
            <p className="mt-2 text-muted-foreground">
              Les choix preferes de nos clients
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Link
              href="/boutique"
              className="hidden sm:inline-flex text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
            >
              Voir tout &rarr;
            </Link>
          </motion.div>
        </div>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              slug={product.slug}
              price={String(product.price)}
              image={product.image}
              isNew={product.isNew}
              index={i}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-6 text-center sm:hidden"
        >
          <Link
            href="/boutique"
            className="text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
          >
            Voir tout &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
