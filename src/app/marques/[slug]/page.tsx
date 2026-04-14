"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { getProductsByBrand, MOCK_BRANDS } from "@/lib/mock-data";

export default function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const brand = MOCK_BRANDS.find(b => b.slug === slug);
  const products = getProductsByBrand(slug);

  if (!brand) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-white">Marque introuvable</h1>
        <Link href="/boutique" className="mt-4 inline-block text-brand">Retour a la boutique</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-white">{brand.name}</span>
      </nav>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-black text-white">{brand.name}</h1>
        <p className="mt-2 text-muted-foreground">{products.length} produit{products.length !== 1 ? "s" : ""}</p>
      </motion.div>

      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {products.map((p, i) => (
          <ProductCard key={p.id} id={p.id} name={p.name} slug={p.slug} price={String(p.price)} image={p.image} isNew={p.isNew} index={i} />
        ))}
      </div>
    </div>
  );
}
