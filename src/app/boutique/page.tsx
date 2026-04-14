"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BRANDS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type SortOption = "default" | "price-asc" | "price-desc" | "name" | "newest";

export default function BoutiquePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [sort, setSort] = useState<SortOption>("default");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let products = [...MOCK_PRODUCTS];
    if (selectedCategory) products = products.filter(p => p.category === selectedCategory);
    if (selectedBrand) products = products.filter(p => p.brand === selectedBrand);

    switch (sort) {
      case "price-asc": products.sort((a, b) => a.price - b.price); break;
      case "price-desc": products.sort((a, b) => b.price - a.price); break;
      case "name": products.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "newest": products.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }
    return products;
  }, [selectedCategory, selectedBrand, sort]);

  const activeFilters = [selectedCategory, selectedBrand].filter(Boolean).length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-black text-white">Boutique</h1>
        <p className="mt-2 text-muted-foreground">{filtered.length} produits</p>
      </motion.div>

      {/* Toolbar */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors",
            showFilters
              ? "bg-brand text-white border-brand"
              : "bg-surface border-surface-border text-muted-foreground hover:text-white"
          )}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filtres
          {activeFilters > 0 && (
            <span className="w-5 h-5 flex items-center justify-center bg-brand text-white text-[10px] font-bold rounded-full">
              {activeFilters}
            </span>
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
          <option value="newest">Nouveautes</option>
        </select>
      </div>

      {/* Active filters */}
      {activeFilters > 0 && (
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-sm text-brand"
            >
              {MOCK_CATEGORIES.find(c => c.slug === selectedCategory)?.name}
              <X className="h-3 w-3" />
            </button>
          )}
          {selectedBrand && (
            <button
              onClick={() => setSelectedBrand(null)}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-sm text-brand"
            >
              {MOCK_BRANDS.find(b => b.slug === selectedBrand)?.name}
              <X className="h-3 w-3" />
            </button>
          )}
          <button
            onClick={() => { setSelectedCategory(null); setSelectedBrand(null); }}
            className="text-xs text-muted-foreground hover:text-white transition-colors"
          >
            Tout effacer
          </button>
        </div>
      )}

      <div className="mt-6 flex gap-8">
        {/* Sidebar filters */}
        <aside className={cn(
          "shrink-0 w-56 space-y-6",
          showFilters ? "block" : "hidden lg:block"
        )}>
          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Categories</h3>
            <ul className="space-y-1.5">
              {MOCK_CATEGORIES.map(cat => (
                <li key={cat.slug}>
                  <button
                    onClick={() => setSelectedCategory(selectedCategory === cat.slug ? null : cat.slug)}
                    className={cn(
                      "w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors",
                      selectedCategory === cat.slug
                        ? "bg-brand/10 text-brand font-medium"
                        : "text-muted-foreground hover:text-white hover:bg-surface-elevated"
                    )}
                  >
                    {cat.name}
                    <span className="float-right text-xs opacity-50">{cat.productCount}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Marques</h3>
            <ul className="space-y-1.5">
              {MOCK_BRANDS.map(brand => (
                <li key={brand.slug}>
                  <button
                    onClick={() => setSelectedBrand(selectedBrand === brand.slug ? null : brand.slug)}
                    className={cn(
                      "w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors",
                      selectedBrand === brand.slug
                        ? "bg-brand/10 text-brand font-medium"
                        : "text-muted-foreground hover:text-white hover:bg-surface-elevated"
                    )}
                  >
                    {brand.name}
                    <span className="float-right text-xs opacity-50">{brand.productCount}</span>
                  </button>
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
              <button
                onClick={() => { setSelectedCategory(null); setSelectedBrand(null); }}
                className="mt-3 text-sm font-semibold text-brand hover:text-brand-hover"
              >
                Reinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
