"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-black text-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-40 right-[-100px] w-80 h-80 bg-[#7c3aed]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-primary-foreground mb-8 cursor-default hover:scale-105 transition-transform"
            >
              <Sparkles size={16} className="text-accent" />
              <span className="text-sm font-medium tracking-wide">Éditeur de CV Propulsé par l'IA</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
            >
              Un CV moderne, <br />
              <span className="text-gradient">prêt en 5 minutes.</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg lg:text-xl text-zinc-400 max-w-2xl lg:mx-0 mx-auto mb-10 leading-relaxed"
            >
              Ne perdez plus de temps sur Word. Choisissez un modèle premium, remplissez vos infos et téléchargez un CV optimisé pour les recruteurs.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
            >
              <Link
                href="/register"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-semibold transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
              >
                Créer mon CV Gratuitement
                <ArrowRight size={20} />
              </Link>
              <Link
                href="#pricing"
                className="w-full sm:w-auto px-8 py-4 rounded-full glass border border-white/10 text-white font-medium hover:bg-white/5 transition-all text-center"
              >
                Voir les modèles Pro
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-zinc-400 font-medium"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-primary-foreground" />
                Aucune compétence en design requise
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-primary-foreground" />
                Optimisé pour les ATS
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full relative"
          >
            <div className="relative z-10 glass p-4 rounded-2xl border border-white/10 shadow-2xl skew-x-[-1deg] rotate-[-1deg] hover:rotate-0 transition-transform duration-500">
               {/* Note for agent: Replace this with actual image during real dev. Using placeholder styles for now. */}
               <div className="aspect-[3/4] w-full rounded-xl overflow-hidden bg-zinc-900 border border-white/5 flex flex-col items-center justify-center relative">
                 <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                 <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center animate-pulse mb-4">
                    <Image src="/next.svg" alt="Preview Placeholder" width={40} height={40} className="opacity-50" />
                 </div>
                 <span className="text-zinc-600 font-medium">Aperçu du Template Premium</span>
               </div>
            </div>
            
            {/* Float Element: Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-8 glass p-6 rounded-2xl border border-white/10 shadow-xl hidden lg:block z-20"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#f59e0b]/20 flex items-center justify-center">
                  <Sparkles size={20} className="text-[#f59e0b]" />
                </div>
                <div>
                  <div className="text-xs text-zinc-400">Analyse IA</div>
                  <div className="text-sm font-bold text-white">Score : 98/100</div>
                </div>
              </div>
              <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                <div className="w-4/5 h-full bg-primary" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
