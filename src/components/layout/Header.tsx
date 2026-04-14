"use client";

import Link from "next/link";
import { ShoppingBag, Heart, User } from "lucide-react";
import { Logo } from "./Logo";
import { MegaMenu } from "./MegaMenu";
import { SearchModal } from "./SearchModal";
import { MobileMenu } from "./MobileMenu";
import { CartDrawer } from "./CartDrawer";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { NAV_LINKS } from "@/lib/constants";

export function Header() {
  const cartItems = useCartStore((s) => s.totalItems());
  const openCart = useCartStore((s) => s.openCart);
  const wishlistCount = useWishlistStore((s) => s.items.length);

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-surface-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Left: Mobile menu + Logo */}
            <div className="flex items-center gap-4">
              <MobileMenu />
              <Logo />
            </div>

            {/* Center: Desktop navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <MegaMenu />
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm font-semibold text-white hover:text-brand transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              <SearchModal />

              <Link
                href="/liste-de-souhaits"
                className="relative text-muted-foreground hover:text-white transition-colors hidden sm:block"
                aria-label="Liste de souhaits"
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 flex items-center justify-center bg-brand text-white text-[10px] font-bold rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <button
                onClick={openCart}
                className="relative text-muted-foreground hover:text-white transition-colors"
                aria-label="Panier"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 flex items-center justify-center bg-brand text-white text-[10px] font-bold rounded-full">
                    {cartItems}
                  </span>
                )}
              </button>

              <Link
                href="/mon-compte"
                className="text-muted-foreground hover:text-white transition-colors hidden sm:block"
                aria-label="Mon compte"
              >
                <User className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <CartDrawer />
    </>
  );
}
