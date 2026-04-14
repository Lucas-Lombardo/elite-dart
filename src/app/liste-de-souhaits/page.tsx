"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useWishlistStore } from "@/stores/wishlist";
import { ProductCard } from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { items } = useWishlistStore();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-black text-white">Liste de souhaits</h1>
        <p className="mt-2 text-muted-foreground">{items.length} produit{items.length !== 1 ? "s" : ""}</p>
      </motion.div>

      {items.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item, i) => (
            <ProductCard
              key={item.id}
              id={item.id}
              name={item.name}
              slug={item.slug}
              price={String(item.price)}
              image={item.image}
              index={i}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center py-20 rounded-xl bg-surface border border-surface-border text-center">
          <Heart className="h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-lg font-bold text-white">Votre liste est vide</h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-sm">
            Parcourez notre boutique et ajoutez vos produits preferes a votre liste de souhaits.
          </p>
          <Link href="/boutique" className="mt-6 px-6 py-2.5 bg-brand hover:bg-brand-hover text-white text-sm font-semibold rounded-lg transition-colors">
            Decouvrir la boutique
          </Link>
        </div>
      )}
    </div>
  );
}
