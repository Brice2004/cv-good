"use client";

import { motion } from "framer-motion";
import { Check, Info, Sparkles, X } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Gratuit",
    price: "0€",
    description: "Pour tester et lancer votre recherche d'emploi.",
    features: [
      { name: "1 CV maximum", available: true },
      { name: "Accès aux modèles de base", available: true },
      { name: "Export PDF avec Watermark", available: true },
      { name: "Pas de sauvegarde avancée", available: false },
      { name: "Assistance IA", available: false },
    ],
    buttonText: "Commencer Gratuitement",
    buttonHref: "/register",
    premium: false,
  },
  {
    name: "Basic",
    price: "9.99€",
    period: "/mois",
    description: "Idéal pour les chercheurs d'emploi actifs.",
    features: [
      { name: "Jusqu'à 5 CV", available: true },
      { name: "Plus de modèles exclusifs", available: true },
      { name: "Export PDF sans Watermark", available: true },
      { name: "Sauvegarde automatique", available: true },
      { name: "Couleurs personnalisées", available: true },
      { name: "Assistance IA limitée", available: false },
    ],
    buttonText: "Choisir Basic",
    buttonHref: "/checkout?plan=basic",
    premium: false,
    highlight: true,
  },
  {
    name: "Premium",
    price: "19.99€",
    period: "/mois",
    description: "La solution complète pour dominer le marché.",
    features: [
      { name: "CV illimités", available: true },
      { name: "Tous les modèles (Pro +)", available: true },
      { name: "Analyses IA & Conseils", available: true },
      { name: "Lettre de motivation IA", available: true },
      { name: "Optimisation ATS", available: true },
      { name: "Lien public partageable", available: true },
    ],
    buttonText: "Passer au Premium",
    buttonHref: "/checkout?plan=premium",
    premium: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black text-white relative">
      <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Des tarifs <span className="text-gradient">transparents.</span></h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Choisissez l'offre qui vous correspond le mieux et boostez votre carrière dès aujourd'hui.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl border ${
                plan.highlight 
                ? "border-primary/50 bg-primary/5 shadow-2xl shadow-primary/10" 
                : plan.premium 
                ? "border-white/20 glass" 
                : "border-white/10 glass"
              }`}
            >
              {plan.premium && (
                <div className="absolute -top-4 right-8 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary to-[#7c3aed] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg">
                  <Sparkles size={14} />
                  RECOMMANDÉ
                </div>
              )}

              <div className="mb-6 text-left">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-zinc-400 text-sm font-medium">{plan.period}</span>}
                </div>
                <p className="mt-4 text-zinc-400 text-sm min-h-[40px]">{plan.description}</p>
              </div>

              <div className="flex-1 mb-8 space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    {feature.available ? (
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={12} className="text-primary-foreground" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <X size={12} className="text-zinc-500" />
                      </div>
                    )}
                    <span className={`text-sm ${feature.available ? "text-zinc-200" : "text-zinc-500"}`}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href={plan.buttonHref}
                className={`w-full py-4 px-6 rounded-2xl font-semibold text-center transition-all ${
                  plan.highlight || plan.premium
                    ? "bg-primary text-white hover:scale-105 shadow-lg shadow-primary/25"
                    : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
                }`}
              >
                {plan.buttonText}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
