"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Target,
  Crosshair,
  CircleDot,
  Lightbulb,
  Briefcase,
  Layers,
} from "lucide-react";

const CATEGORIES = [
  {
    name: "Flechettes",
    slug: "flechettes",
    icon: Target,
    description: "Pointe acier & soft tip",
  },
  {
    name: "Cibles",
    slug: "cible",
    icon: Crosshair,
    description: "Sisal professionnelles",
  },
  {
    name: "Ailettes",
    slug: "ailette",
    icon: Layers,
    description: "Flights de toutes formes",
  },
  {
    name: "Surrounds",
    slug: "surround",
    icon: CircleDot,
    description: "Protection murale",
  },
  {
    name: "Lumieres",
    slug: "lumiere",
    icon: Lightbulb,
    description: "LED & eclairages",
  },
  {
    name: "Housses",
    slug: "housse",
    icon: Briefcase,
    description: "Transport & rangement",
  },
];

export function CategoryGrid() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Nos categories
          </h2>
          <p className="mt-2 text-muted-foreground">
            Tout l&apos;equipement pour viser l&apos;excellence
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                <Link
                  href={`/categories/${cat.slug}`}
                  className="group flex flex-col items-center justify-center p-6 h-full rounded-xl bg-surface border border-surface-border hover:border-brand/50 transition-all hover:shadow-lg hover:shadow-brand/5"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-brand/10 group-hover:bg-brand/20 transition-colors">
                    <Icon className="h-7 w-7 text-brand" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-white text-center">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground text-center line-clamp-1">
                    {cat.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/categories"
            className="text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
          >
            Voir toutes les categories &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
