"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NAV_CATEGORIES, BRANDS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function MegaMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        className={cn(
          "flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-colors",
          isOpen ? "text-brand" : "text-white hover:text-brand"
        )}
      >
        Categories
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Mega menu dropdown */}
      <div
        className={cn(
          "absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 transition-all duration-200",
          isOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-2"
        )}
      >
        <div className="w-[640px] rounded-xl border border-surface-border bg-surface p-6 shadow-2xl shadow-black/40">
          <div className="grid grid-cols-3 gap-8">
            {NAV_CATEGORIES.map((group) => (
              <div key={group.label}>
                <Link
                  href={group.href}
                  className="text-sm font-bold text-white uppercase tracking-wider hover:text-brand transition-colors"
                >
                  {group.label}
                </Link>
                <ul className="mt-3 space-y-2">
                  {group.subcategories.map((sub) => (
                    <li key={sub.label}>
                      <Link
                        href={sub.href}
                        className="text-sm text-muted-foreground hover:text-white transition-colors"
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Brands row */}
          <div className="mt-6 pt-6 border-t border-surface-border">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Nos marques
            </p>
            <div className="flex items-center gap-6">
              {BRANDS.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/marques/${brand.slug}`}
                  className="text-sm font-semibold text-white/70 hover:text-brand transition-colors"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>

          {/* View all */}
          <div className="mt-4 pt-4 border-t border-surface-border">
            <Link
              href="/boutique"
              className="text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
            >
              Voir tous les produits &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
