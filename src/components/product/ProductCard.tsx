"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";

interface ProductCardProps {
  id: number;
  name: string;
  slug: string;
  price: string;
  regularPrice?: string;
  salePrice?: string;
  onSale?: boolean;
  image: string;
  secondImage?: string;
  isNew?: boolean;
  index?: number;
}

export function ProductCard({
  id,
  name,
  slug,
  price,
  regularPrice,
  salePrice,
  onSale,
  image,
  secondImage,
  isNew,
  index = 0,
}: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(id));

  const displayPrice = salePrice || price;
  const numericPrice = parseFloat(displayPrice);
  const formattedPrice = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(numericPrice);
  const formattedRegular = regularPrice
    ? new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
      }).format(parseFloat(regularPrice))
    : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ id, name, slug, price: numericPrice, image });
    openCart();
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({ id, name, slug, price: numericPrice, image });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link
        href={`/boutique/${slug}`}
        className="block rounded-xl overflow-hidden bg-surface border border-surface-border hover:border-brand/30 transition-all duration-300 hover:shadow-xl hover:shadow-brand/5"
      >
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-surface-elevated">
          <Image
            src={image}
            alt={name}
            width={400}
            height={400}
            className={cn(
              "w-full h-full object-cover transition-all duration-700 group-hover:scale-105",
              secondImage && "group-hover:opacity-0"
            )}
          />
          {secondImage && (
            <Image
              src={secondImage}
              alt={name}
              width={400}
              height={400}
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
            />
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {onSale && (
              <span className="px-2.5 py-1 bg-brand text-white text-[10px] font-bold rounded-md uppercase tracking-wider">
                Promo
              </span>
            )}
            {isNew && (
              <span className="px-2.5 py-1 bg-white text-background text-[10px] font-bold rounded-md uppercase tracking-wider">
                Nouveau
              </span>
            )}
          </div>

          {/* Action buttons - appear on hover */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <button
              onClick={handleToggleWishlist}
              className={cn(
                "w-9 h-9 flex items-center justify-center rounded-lg backdrop-blur-sm transition-all",
                isInWishlist
                  ? "bg-brand text-white"
                  : "bg-background/90 text-muted-foreground hover:text-brand hover:bg-background"
              )}
              aria-label="Ajouter aux favoris"
            >
              <Heart className={cn("h-4 w-4", isInWishlist && "fill-current")} />
            </button>
            <button
              onClick={handleAddToCart}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-brand text-white hover:bg-brand-hover transition-all"
              aria-label="Ajouter au panier"
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="text-sm font-medium text-white truncate group-hover:text-brand transition-colors duration-300">
            {name}
          </h3>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm font-bold text-brand">
              {formattedPrice}
            </span>
            {onSale && formattedRegular && (
              <span className="text-xs text-muted-foreground line-through">
                {formattedRegular}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
