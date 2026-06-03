"use client";

import { useState, useEffect, Suspense } from "react";
import {
  CreditCard,
  Check,
  ShieldCheck,
  Zap,
  Sparkles,
  Receipt,
  ArrowRight,
  Star,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";

const plans = [
  {
    id: "basic",
    name: "Basic",
    price: "9.99€",
    period: "/mois",
    description: "Pour booster vos candidatures actives.",
    features: [
      "Jusqu'à 5 CV actifs",
      "Export PDF sans filigrane",
      "Modèles de base & intermédiaires",
      "Sauvegarde automatique illimitée",
      "Support par email",
    ],
    buttonText: "Passer au Basic",
  },
  {
    id: "premium",
    name: "Premium",
    price: "19.99€",
    period: "/mois",
    description: "La solution de recrutement ultime.",
    features: [
      "CV & Lettres illimités",
      "Accès à TOUS les templates",
      "Analyse IA avancée & Conseils",
      "Optimisation ATS intelligente",
      "URL de partage publique pro",
      "Support prioritaire 24/7",
    ],
    buttonText: "Passer au Premium",
    popular: true,
  },
];

function BillingContent() {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Handle Stripe redirect callbacks
  useEffect(() => {
    const success = searchParams.get("success");
    const canceled = searchParams.get("canceled");
    if (success === "true") {
      setNotification({
        type: "success",
        message: "Abonnement activé ! Votre plan a été mis à jour avec succès.",
      });
    } else if (canceled === "true") {
      setNotification({
        type: "error",
        message: "Paiement annulé. Vous n'avez pas été débité.",
      });
    }
  }, [searchParams]);

  const currentPlan = (session?.user as any)?.plan ?? "free";

  const handleCheckout = async (planId: string) => {
    setIsLoading(planId);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Erreur lors du checkout");
      }

      const { url } = await res.json();
      if (url) {
        window.location.href = url; // redirect to Stripe Checkout
      }
    } catch (error: any) {
      setNotification({
        type: "error",
        message: error.message || "Une erreur est survenue. Réessayez.",
      });
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-12">
        <h1 className="text-4xl font-black text-white tracking-tighter mb-2">
          Abonnement & Facturation.
        </h1>
        <p className="text-zinc-500 max-w-lg leading-relaxed">
          Gérez vos plans, vos paiements et accédez à vos factures en un seul
          endroit.
        </p>
      </header>

      {/* Notification Banner */}
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "flex items-center gap-4 p-5 rounded-2xl mb-8 border",
            notification.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
              : "bg-red-500/10 border-red-500/30 text-red-400"
          )}
        >
          {notification.type === "success" ? (
            <CheckCircle2 size={20} />
          ) : (
            <XCircle size={20} />
          )}
          <span className="text-sm font-semibold">{notification.message}</span>
          <button
            onClick={() => setNotification(null)}
            className="ml-auto text-zinc-500 hover:text-white transition-colors"
          >
            ×
          </button>
        </motion.div>
      )}

      {/* Current Sub Info Card */}
      <div className="p-10 rounded-[2.5rem] bg-zinc-900/60 border border-white/5 mb-16 flex flex-col md:flex-row items-center justify-between gap-12 group hover:border-primary/20 transition-all">
        <div className="flex items-center gap-8">
          <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center relative shadow-2xl shadow-primary/10">
            <Star className="text-primary-foreground" size={40} />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full border-4 border-zinc-900" />
          </div>
          <div>
            <div className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-1">
              Abonnement Actif
            </div>
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight capitalize">
              Plan {currentPlan}
            </h2>
            <div className="flex items-center gap-2 text-zinc-500 text-sm font-medium">
              <CreditCard size={14} />
              {currentPlan === "free"
                ? "Gratuit — aucune facturation"
                : "Géré via Stripe"}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 w-full md:w-auto">
          <Button
            variant="outline"
            className="gap-2 text-xs h-12 bg-white/5 border-white/10"
          >
            <Receipt size={16} /> Historique & Factures
          </Button>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-white mb-8">Changer de plan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plans.map((plan, idx) => {
            const isCurrent = currentPlan === plan.id;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "p-8 rounded-[2rem] border relative flex flex-col transition-all",
                  isCurrent
                    ? "bg-zinc-900 border-white/5 opacity-80"
                    : plan.popular
                    ? "bg-primary/5 border-primary/40 shadow-2xl shadow-primary/10 ring-1 ring-primary/20 scale-[1.05]"
                    : "bg-zinc-900/40 border-white/5 hover:border-white/10"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 right-8 px-5 py-1.5 rounded-full bg-gradient-to-r from-primary to-[#7c3aed] text-white text-[10px] font-black tracking-widest flex items-center gap-2 shadow-xl">
                    <Sparkles size={14} /> LE PLUS OPTIMISÉ
                  </div>
                )}

                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">
                      {plan.name}
                    </h4>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black">{plan.price}</span>
                      <span className="text-zinc-500 text-xs font-medium uppercase tracking-tight">
                        {plan.period}
                      </span>
                    </div>
                  </div>
                  {isCurrent ? (
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                      <Check className="text-emerald-400" size={18} />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Zap
                        className={cn(
                          "text-primary-foreground",
                          plan.popular ? "animate-pulse" : ""
                        )}
                        size={20}
                      />
                    </div>
                  )}
                </div>

                <p className="text-zinc-500 text-sm mb-10 leading-relaxed min-h-[40px]">
                  {plan.description}
                </p>

                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <ShieldCheck
                          size={14}
                          className={
                            isCurrent ? "text-emerald-400" : "text-primary"
                          }
                        />
                      </div>
                      <span className="text-xs font-semibold text-zinc-300 leading-tight">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  disabled={isCurrent || isLoading !== null}
                  onClick={() => handleCheckout(plan.id)}
                  className={cn(
                    "w-full h-14 rounded-2xl gap-2 text-sm font-black transition-all active:scale-95 group",
                    isCurrent
                      ? "bg-zinc-800 text-zinc-500 cursor-default"
                      : "bg-primary text-white hover:shadow-2xl hover:shadow-primary/30"
                  )}
                >
                  {isLoading === plan.id ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />{" "}
                      Redirection Stripe...
                    </>
                  ) : isCurrent ? (
                    "Plan Actuel"
                  ) : (
                    <>
                      {plan.buttonText}
                      <ArrowRight
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </>
                  )}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-24 p-12 rounded-[2.5rem] bg-gradient-to-br from-zinc-900 via-zinc-900 to-primary/10 border border-white/5 relative overflow-hidden">
        <div className="absolute -left-10 -bottom-10 opacity-5 pointer-events-none">
          <CreditCard size={300} />
        </div>
        <div className="text-center">
          <h5 className="text-xl font-bold text-white mb-2">
            Sécurité & Confidentialité
          </h5>
          <p className="text-zinc-500 text-sm max-w-xl mx-auto leading-relaxed">
            Toutes vos transactions sont sécurisées par{" "}
            <span className="text-white font-semibold">Stripe</span>. Vos
            informations bancaires ne sont jamais stockées sur nos serveurs. Vous
            pouvez annuler votre abonnement à tout moment d&apos;un simple clic.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BillingPage() {
  return (
    <Suspense fallback={<div className="animate-pulse text-zinc-500 p-8">Chargement...</div>}>
      <BillingContent />
    </Suspense>
  );
}
