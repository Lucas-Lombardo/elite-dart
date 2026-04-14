"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/8 via-background to-background" />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-brand/5 blur-3xl"
        />
        {/* Animated dart target rings */}
        <motion.svg
          initial={{ opacity: 0, rotate: -15 }}
          animate={{ opacity: 0.04, rotate: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[700px] h-[700px]"
          viewBox="0 0 200 200"
        >
          <motion.circle
            cx="100" cy="100" r="90"
            stroke="white" strokeWidth="0.5" fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <motion.circle
            cx="100" cy="100" r="70"
            stroke="white" strokeWidth="0.5" fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.7 }}
          />
          <motion.circle
            cx="100" cy="100" r="50"
            stroke="white" strokeWidth="0.5" fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.9 }}
          />
          <motion.circle
            cx="100" cy="100" r="30"
            stroke="white" strokeWidth="0.5" fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1.1 }}
          />
          <motion.circle
            cx="100" cy="100" r="10"
            fill="white"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          />
        </motion.svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/10 border border-brand/20"
            >
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              <span className="text-xs font-semibold tracking-wider uppercase text-brand">
                Leader en France
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]"
            >
              L&apos;elite des{" "}
              <span className="relative">
                <span className="text-brand">flechettes</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="absolute -bottom-1 left-0 right-0 h-[3px] bg-brand origin-left"
                />
              </span>
              <br />
              a portee de main
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-md"
            >
              Les plus grandes marques mondiales, selectionnees avec soin.
              Un service francais a la hauteur de vos ambitions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                href="/boutique"
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-brand hover:bg-brand-hover text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-brand/25 hover:gap-3"
              >
                Decouvrir la boutique
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/categories"
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-surface-elevated hover:bg-surface-border text-white font-semibold rounded-lg border border-surface-border transition-all duration-300"
              >
                Nos categories
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-white transition-colors" />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-12 flex gap-8"
            >
              {[
                { value: "200+", label: "Produits" },
                { value: "4", label: "Marques" },
                { value: "3j", label: "Livraison" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Featured product image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="hidden lg:block relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Glow effect behind product */}
              <div className="absolute inset-0 bg-brand/10 rounded-full blur-3xl scale-75" />
              <div className="relative rounded-2xl overflow-hidden border border-surface-border bg-surface">
                <Image
                  src="https://elitedarts.fr/wp-content/uploads/2026/02/IMG_3462.webp"
                  alt="Flechettes professionnelles GOAT"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
                {/* Overlay badge */}
                <div className="absolute bottom-4 left-4 right-4 px-4 py-3 rounded-lg bg-background/90 backdrop-blur-sm border border-surface-border">
                  <p className="text-xs text-muted-foreground">Produit vedette</p>
                  <p className="text-sm font-bold text-white">GOAT QUARTERBACK TUNGSTEN</p>
                  <p className="text-sm font-bold text-brand">64,95 &euro;</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
