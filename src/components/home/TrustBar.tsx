"use client";

import { motion } from "framer-motion";
import { Truck, ShieldCheck, RotateCcw, Headset } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Livraison en 3j",
    description: "Partout en France Metropolitaine",
  },
  {
    icon: ShieldCheck,
    title: "Paiement securise",
    description: "Transactions securisees par Stripe",
  },
  {
    icon: RotateCcw,
    title: "30 jours garantie",
    description: "Satisfait ou rembourse",
  },
  {
    icon: Headset,
    title: "Service francais",
    description: "A la hauteur de vos attentes",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function TrustBar() {
  return (
    <section className="bg-surface border-y border-surface-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {TRUST_ITEMS.map((trustItem) => {
            const Icon = trustItem.icon;
            return (
              <motion.div
                key={trustItem.title}
                variants={item}
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-brand/10 group-hover:bg-brand/20 transition-colors shrink-0">
                  <Icon className="h-5 w-5 text-brand" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {trustItem.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {trustItem.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
