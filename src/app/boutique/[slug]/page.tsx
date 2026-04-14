"use client";

import { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Minus, Plus, ShoppingBag, Heart, Truck, ShieldCheck, RotateCcw, Star } from "lucide-react";
import { getProductBySlug, getProductsByCategory, MOCK_CATEGORIES } from "@/lib/mock-data";
import { ProductCard } from "@/components/product/ProductCard";
import { useCartStore } from "@/stores/cart";
import { cn } from "@/lib/utils";

type Tab = "description" | "specs" | "reviews";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const addItem = useCartStore(s => s.addItem);
  const openCart = useCartStore(s => s.openCart);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-white">Produit introuvable</h1>
        <Link href="/boutique" className="mt-4 inline-block text-brand hover:text-brand-hover">
          Retour a la boutique
        </Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [product.image];
  const related = getProductsByCategory(product.category).filter(p => p.id !== product.id).slice(0, 4);
  const categoryName = MOCK_CATEGORIES.find(c => c.slug === product.category)?.name || product.category;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
    }, quantity);
    openCart();
  };

  const fmt = (n: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8 flex-wrap">
        <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/boutique" className="hover:text-white transition-colors">Boutique</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/categories/${product.category}`} className="hover:text-white transition-colors">{categoryName}</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-white truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left: Images */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="aspect-square rounded-xl overflow-hidden bg-surface border border-surface-border">
            <Image
              src={images[activeImage]}
              alt={product.name}
              width={800}
              height={800}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "w-20 h-20 rounded-lg overflow-hidden border-2 transition-all shrink-0",
                    activeImage === i ? "border-brand" : "border-surface-border hover:border-muted-foreground"
                  )}
                >
                  <Image src={img} alt="" width={80} height={80} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Right: Product info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-2">
            <Link
              href={`/marques/${product.brand}`}
              className="text-xs font-semibold uppercase tracking-wider text-brand hover:text-brand-hover transition-colors"
            >
              {product.brand}
            </Link>
            {product.isNew && (
              <span className="px-2 py-0.5 bg-white text-background text-[10px] font-bold rounded uppercase">Nouveau</span>
            )}
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-black text-white leading-tight">{product.name}</h1>

          {/* Rating placeholder */}
          <div className="mt-3 flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className={cn("h-4 w-4", i <= 4 ? "text-yellow-400 fill-yellow-400" : "text-surface-border")} />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">(0 avis)</span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-black text-brand">{fmt(product.price)}</span>
            {product.onSale && product.regularPrice && (
              <span className="text-lg text-muted-foreground line-through">{fmt(product.regularPrice)}</span>
            )}
            <span className={cn(
              "px-2.5 py-1 rounded-md text-xs font-bold",
              (product.stock || "instock") === "instock"
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
            )}>
              {(product.stock || "instock") === "instock" ? "En stock" : "Rupture"}
            </span>
          </div>

          {product.description && (
            <p className="mt-6 text-sm text-muted-foreground leading-relaxed">{product.description}</p>
          )}

          {/* Quick specs */}
          {product.weight && (
            <div className="mt-4 flex gap-4">
              <div className="px-3 py-2 rounded-lg bg-surface border border-surface-border">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Poids</p>
                <p className="text-sm font-bold text-white">{product.weight}</p>
              </div>
              <div className="px-3 py-2 rounded-lg bg-surface border border-surface-border">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Marque</p>
                <p className="text-sm font-bold text-white capitalize">{product.brand}</p>
              </div>
              <div className="px-3 py-2 rounded-lg bg-surface border border-surface-border">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Categorie</p>
                <p className="text-sm font-bold text-white capitalize">{categoryName}</p>
              </div>
            </div>
          )}

          {/* Add to cart */}
          <div className="mt-8 flex items-center gap-3">
            <div className="flex items-center border border-surface-border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-11 h-11 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-white font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-11 h-11 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 h-11 px-6 bg-brand hover:bg-brand-hover text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-brand/25"
            >
              <ShoppingBag className="h-4 w-4" />
              Ajouter au panier
            </button>
            <button className="w-11 h-11 flex items-center justify-center rounded-lg border border-surface-border text-muted-foreground hover:text-brand hover:border-brand/40 transition-colors">
              <Heart className="h-4 w-4" />
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: Truck, title: "Livraison 3j", desc: "France metropolitaine" },
              { icon: RotateCcw, title: "30 jours", desc: "Satisfait ou rembourse" },
              { icon: ShieldCheck, title: "Paiement securise", desc: "Par Stripe" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-surface-border">
                <Icon className="h-5 w-5 text-brand shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white">{title}</p>
                  <p className="text-[10px] text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Tabs: Description / Caractéristiques / Avis */}
      <div className="mt-16">
        <div className="flex border-b border-surface-border">
          {([
            { key: "description" as Tab, label: "Description" },
            { key: "specs" as Tab, label: "Caracteristiques" },
            { key: "reviews" as Tab, label: "Avis (0)" },
          ]).map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "px-6 py-3 text-sm font-semibold transition-colors relative",
                activeTab === tab.key ? "text-brand" : "text-muted-foreground hover:text-white"
              )}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand" />
              )}
            </button>
          ))}
        </div>

        <div className="py-8">
          {activeTab === "description" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl text-sm text-muted-foreground leading-relaxed space-y-4"
            >
              <p>{product.description || `Decouvrez le ${product.name}, un produit de qualite selectionne par EliteDarts pour repondre aux exigences des joueurs de tous niveaux. Fabrique par ${product.brand}, ce produit allie performance et fiabilite.`}</p>
              <p>Chez EliteDarts, nous selectionnons chaque produit avec soin pour vous garantir la meilleure experience de jeu possible. Livraison rapide en 3 jours ouvres partout en France metropolitaine.</p>
            </motion.div>
          )}

          {activeTab === "specs" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-lg"
            >
              <table className="w-full text-sm">
                <tbody>
                  {[
                    { label: "Marque", value: product.brand },
                    { label: "Categorie", value: categoryName },
                    product.weight ? { label: "Poids", value: product.weight } : null,
                    { label: "Disponibilite", value: (product.stock || "instock") === "instock" ? "En stock" : "Rupture de stock" },
                    { label: "Reference", value: product.slug },
                  ].filter(Boolean).map((row, i) => (
                    <tr key={row!.label} className={cn("border-b border-surface-border", i % 2 === 0 && "bg-surface/50")}>
                      <td className="py-3 px-4 font-medium text-white capitalize">{row!.label}</td>
                      <td className="py-3 px-4 text-muted-foreground capitalize">{row!.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}

          {activeTab === "reviews" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <p className="text-muted-foreground">Aucun avis pour le moment.</p>
              <p className="mt-2 text-sm text-muted-foreground">Soyez le premier a donner votre avis sur ce produit !</p>
              <button className="mt-4 px-6 py-2.5 bg-brand hover:bg-brand-hover text-white text-sm font-semibold rounded-lg transition-colors">
                Ecrire un avis
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-8 border-t border-surface-border pt-12">
          <h2 className="text-xl font-bold text-white mb-6">Produits similaires</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((p, i) => (
              <ProductCard
                key={p.id}
                id={p.id}
                name={p.name}
                slug={p.slug}
                price={String(p.price)}
                image={p.image}
                isNew={p.isNew}
                index={i}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
