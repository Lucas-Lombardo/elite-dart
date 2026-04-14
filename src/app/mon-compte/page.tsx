"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Lock } from "lucide-react";

export default function AccountPage() {
  const [tab, setTab] = useState<"login" | "register">("login");

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
        <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-brand/10 mb-4">
          <User className="h-7 w-7 text-brand" />
        </div>
        <h1 className="text-2xl font-black text-white">Mon compte</h1>
      </motion.div>

      {/* Tabs */}
      <div className="flex rounded-lg bg-surface border border-surface-border p-1 mb-6">
        {(["login", "register"] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
              tab === t ? "bg-brand text-white" : "text-muted-foreground hover:text-white"
            }`}
          >
            {t === "login" ? "Se connecter" : "S'inscrire"}
          </button>
        ))}
      </div>

      <motion.form
        key={tab}
        initial={{ opacity: 0, x: tab === "login" ? -10 : 10 }}
        animate={{ opacity: 1, x: 0 }}
        onSubmit={e => e.preventDefault()}
        className="p-6 rounded-xl bg-surface border border-surface-border space-y-4"
      >
        {tab === "register" && (
          <div>
            <label className="block text-sm font-medium text-white mb-1.5">Nom complet</label>
            <input type="text" required className="w-full h-10 px-4 rounded-lg bg-surface-elevated border border-surface-border text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand" placeholder="Jean Dupont" />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-white mb-1.5">Email</label>
          <input type="email" required className="w-full h-10 px-4 rounded-lg bg-surface-elevated border border-surface-border text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand" placeholder="votre@email.fr" />
        </div>
        <div>
          <label className="block text-sm font-medium text-white mb-1.5">Mot de passe</label>
          <input type="password" required className="w-full h-10 px-4 rounded-lg bg-surface-elevated border border-surface-border text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand" placeholder="••••••••" />
        </div>
        <button type="submit" className="w-full flex items-center justify-center gap-2 py-3 bg-brand hover:bg-brand-hover text-white font-semibold rounded-lg transition-all">
          <Lock className="h-4 w-4" />
          {tab === "login" ? "Se connecter" : "Creer mon compte"}
        </button>
      </motion.form>
    </div>
  );
}
