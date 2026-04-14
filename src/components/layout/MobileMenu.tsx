"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV_CATEGORIES, NAV_LINKS, BRANDS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const close = () => {
    setIsOpen(false);
    setExpandedGroup(null);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden text-white"
        aria-label="Menu"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm transition-opacity lg:hidden",
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
        onClick={close}
      />

      {/* Slide-in menu */}
      <div
        className={cn(
          "fixed top-0 left-0 z-[85] h-full w-full max-w-sm bg-surface border-r border-surface-border shadow-2xl transition-transform duration-300 lg:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-surface-border">
          <span className="text-lg font-bold text-white">Menu</span>
          <button
            onClick={close}
            className="text-muted-foreground hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav items */}
        <nav className="p-4 space-y-1 overflow-y-auto" style={{ maxHeight: "calc(100vh - 80px)" }}>
          {/* Category groups with accordion */}
          {NAV_CATEGORIES.map((group) => (
            <div key={group.label}>
              <button
                onClick={() =>
                  setExpandedGroup(
                    expandedGroup === group.label ? null : group.label
                  )
                }
                className="flex items-center justify-between w-full px-3 py-3 text-sm font-semibold text-white rounded-lg hover:bg-surface-elevated transition-colors"
              >
                {group.label}
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-muted-foreground transition-transform",
                    expandedGroup === group.label && "rotate-180"
                  )}
                />
              </button>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-200",
                  expandedGroup === group.label
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                )}
              >
                <div className="pl-4 space-y-1 pb-2">
                  <Link
                    href={group.href}
                    onClick={close}
                    className="block px-3 py-2 text-sm text-brand font-medium rounded-lg hover:bg-surface-elevated transition-colors"
                  >
                    Tout voir
                  </Link>
                  {group.subcategories.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={close}
                      className="block px-3 py-2 text-sm text-muted-foreground rounded-lg hover:bg-surface-elevated hover:text-white transition-colors"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Divider */}
          <div className="h-px bg-surface-border my-2" />

          {/* Direct links */}
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={close}
              className="block px-3 py-3 text-sm font-semibold text-white rounded-lg hover:bg-surface-elevated transition-colors"
            >
              {link.label}
            </Link>
          ))}

          {/* Divider */}
          <div className="h-px bg-surface-border my-2" />

          {/* Brands */}
          <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Nos marques
          </p>
          {BRANDS.map((brand) => (
            <Link
              key={brand.slug}
              href={`/marques/${brand.slug}`}
              onClick={close}
              className="block px-3 py-2 text-sm text-muted-foreground rounded-lg hover:bg-surface-elevated hover:text-white transition-colors"
            >
              {brand.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
