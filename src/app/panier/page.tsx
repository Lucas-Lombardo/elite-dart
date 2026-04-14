"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/cart";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();

  const fmt = (n: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-black text-white">Votre panier</h1>
        <p className="mt-2 text-muted-foreground">{items.length} article{items.length !== 1 ? "s" : ""}</p>
      </motion.div>

      {items.length > 0 ? (
        <div className="mt-8 grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex gap-4 p-4 rounded-xl bg-surface border border-surface-border"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-surface-elevated shrink-0">
                  <Image src={item.image} alt={item.name} width={96} height={96} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/boutique/${item.slug}`} className="text-sm font-medium text-white hover:text-brand transition-colors truncate block">
                    {item.name}
                  </Link>
                  {item.variation && <p className="text-xs text-muted-foreground mt-0.5">{item.variation}</p>}
                  <p className="text-sm font-bold text-brand mt-2">{fmt(item.price)}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-white transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-1 border border-surface-border rounded-lg">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-white">
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-sm text-white">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-white">
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 rounded-xl bg-surface border border-surface-border space-y-4">
              <h2 className="text-lg font-bold text-white">Recapitulatif</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Sous-total</span>
                  <span className="text-white">{fmt(totalPrice())}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Livraison</span>
                  <span className="text-green-400">Gratuite</span>
                </div>
              </div>
              <div className="h-px bg-surface-border" />
              <div className="flex justify-between">
                <span className="font-bold text-white">Total</span>
                <span className="text-xl font-black text-brand">{fmt(totalPrice())}</span>
              </div>
              <button className="w-full flex items-center justify-center gap-2 py-3 bg-brand hover:bg-brand-hover text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-brand/25">
                Passer la commande
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link href="/boutique" className="block text-center text-sm text-muted-foreground hover:text-white transition-colors">
                Continuer mes achats
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center py-20 rounded-xl bg-surface border border-surface-border text-center">
          <ShoppingBag className="h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-lg font-bold text-white">Votre panier est vide</h2>
          <p className="mt-2 text-sm text-muted-foreground">Decouvrez nos produits et commencez vos achats.</p>
          <Link href="/boutique" className="mt-6 px-6 py-2.5 bg-brand hover:bg-brand-hover text-white text-sm font-semibold rounded-lg transition-colors">
            Decouvrir la boutique
          </Link>
        </div>
      )}
    </div>
  );
}
