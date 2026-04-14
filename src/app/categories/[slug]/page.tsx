"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { getCategoryBySlug, getProductsByCategory, MOCK_CATEGORIES, MOCK_BRANDS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type SortOption = "default" | "price-asc" | "price-desc" | "name";

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const category = getCategoryBySlug(slug);
  const allProducts = getProductsByCategory(slug);

  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedWeight, setSelectedWeight] = useState<string | null>(null);
  const [sort, setSort] = useState<SortOption>("default");
  const [showFilters, setShowFilters] = useState(false);

  // Get available brands and weights for this category
  const availableBrands = useMemo(() => {
    const brands = new Map<string, number>();
    allProducts.forEach(p => brands.set(p.brand, (brands.get(p.brand) || 0) + 1));
    return Array.from(brands.entries())
      .map(([slug, count]) => ({ slug, name: MOCK_BRANDS.find(b => b.slug === slug)?.name || slug, count }))
      .sort((a, b) => b.count - a.count);
  }, [allProducts]);

  const availableWeights = useMemo(() => {
    const weights = new Map<string, number>();
    allProducts.forEach(p => {
      if (p.weight) weights.set(p.weight, (weights.get(p.weight) || 0) + 1);
    });
    return Array.from(weights.entries())
      .map(([w, count]) => ({ weight: w, count }))
      .sort((a, b) => a.weight.localeCompare(b.weight));
  }, [allProducts]);

  const filtered = useMemo(() => {
    let products = [...allProducts];
    if (selectedBrand) products = products.filter(p => p.brand === selectedBrand);
    if (selectedWeight) products = products.filter(p => p.weight === selectedWeight);
    switch (sort) {
      case "price-asc": products.sort((a, b) => a.price - b.price); break;
      case "price-desc": products.sort((a, b) => b.price - a.price); break;
      case "name": products.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return products;
  }, [allProducts, selectedBrand, selectedWeight, sort]);

  const activeFilters = [selectedBrand, selectedWeight].filter(Boolean).length;

  if (!category) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-white">Categorie introuvable</h1>
        <Link href="/categories" className="mt-4 inline-block text-brand hover:text-brand-hover">
          Retour aux categories
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-white">{category.name}</span>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-black text-white">{category.name}</h1>
        <p className="mt-2 text-muted-foreground">{category.description} &mdash; {filtered.length} produit{filtered.length !== 1 ? "s" : ""}</p>
      </motion.div>

      {/* Toolbar */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors",
            showFilters ? "bg-brand text-white border-brand" : "bg-surface border-surface-border text-muted-foreground hover:text-white"
          )}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filtres
          {activeFilters > 0 && (
            <span className="w-5 h-5 flex items-center justify-center bg-brand text-white text-[10px] font-bold rounded-full">{activeFilters}</span>
          )}
        </button>

        <select
          value={sort}
          onChange={e => setSort(e.target.value as SortOption)}
          className="px-4 py-2 rounded-lg bg-surface border border-surface-border text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand"
        >
          <option value="default">Tri par defaut</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix decroissant</option>
          <option value="name">Nom A-Z</option>
        </select>
      </div>

      {/* Active filter pills */}
      {activeFilters > 0 && (
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          {selectedBrand && (
            <button onClick={() => setSelectedBrand(null)} className="flex items-center gap-1 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-sm text-brand">
              {availableBrands.find(b => b.slug === selectedBrand)?.name}
              <X className="h-3 w-3" />
            </button>
          )}
          {selectedWeight && (
            <button onClick={() => setSelectedWeight(null)} className="flex items-center gap-1 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-sm text-brand">
              {selectedWeight}
              <X className="h-3 w-3" />
            </button>
          )}
          <button onClick={() => { setSelectedBrand(null); setSelectedWeight(null); }} className="text-xs text-muted-foreground hover:text-white transition-colors">
            Tout effacer
          </button>
        </div>
      )}

      <div className="mt-6 flex gap-8">
        {/* Sidebar filters */}
        <aside className={cn("shrink-0 w-56 space-y-6", showFilters ? "block" : "hidden lg:block")}>
          {/* Brands */}
          {availableBrands.length > 1 && (
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Marques</h3>
              <ul className="space-y-1.5">
                {availableBrands.map(b => (
                  <li key={b.slug}>
                    <button
                      onClick={() => setSelectedBrand(selectedBrand === b.slug ? null : b.slug)}
                      className={cn(
                        "w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors",
                        selectedBrand === b.slug ? "bg-brand/10 text-brand font-medium" : "text-muted-foreground hover:text-white hover:bg-surface-elevated"
                      )}
                    >
                      <span className="capitalize">{b.name}</span>
                      <span className="float-right text-xs opacity-50">{b.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Weights */}
          {availableWeights.length > 1 && (
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Poids</h3>
              <ul className="space-y-1.5">
                {availableWeights.map(w => (
                  <li key={w.weight}>
                    <button
                      onClick={() => setSelectedWeight(selectedWeight === w.weight ? null : w.weight)}
                      className={cn(
                        "w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors",
                        selectedWeight === w.weight ? "bg-brand/10 text-brand font-medium" : "text-muted-foreground hover:text-white hover:bg-surface-elevated"
                      )}
                    >
                      {w.weight}
                      <span className="float-right text-xs opacity-50">{w.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Other categories */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Autres categories</h3>
            <ul className="space-y-1.5">
              {MOCK_CATEGORIES.filter(c => c.slug !== slug).map(c => (
                <li key={c.slug}>
                  <Link
                    href={`/categories/${c.slug}`}
                    className="block px-3 py-1.5 rounded-md text-sm text-muted-foreground hover:text-white hover:bg-surface-elevated transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filtered.map((product, i) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  slug={product.slug}
                  price={String(product.price)}
                  image={product.image}
                  isNew={product.isNew}
                  onSale={product.onSale}
                  regularPrice={product.regularPrice ? String(product.regularPrice) : undefined}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 rounded-xl bg-surface border border-surface-border">
              <p className="text-muted-foreground">Aucun produit ne correspond a vos filtres.</p>
              <button onClick={() => { setSelectedBrand(null); setSelectedWeight(null); }} className="mt-3 text-sm font-semibold text-brand hover:text-brand-hover">
                Reinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
