"use client";

import { motion } from "framer-motion";
import { Zap, Layout, Shield, Globe, Cpu, Palette } from "lucide-react";

const features = [
  {
    title: "Vitesse Éclair",
    description: "Créez votre CV en moins de 5 minutes grâce à notre interface intuitive.",
    icon: Zap,
    color: "text-yellow-400",
    bgColor: "bg-yellow-400/10",
  },
  {
    title: "Templates Modernes",
    description: "Des designs épurés validés par des experts en recrutement.",
    icon: Layout,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
  },
  {
    title: "Optimisation ATS",
    description: "Assurez-vous que votre CV passe les filtres des logiciels de recrutement.",
    icon: Shield,
    color: "text-green-400",
    bgColor: "bg-green-400/10",
  },
  {
    title: "Assistance IA",
    description: "L'intelligence artificielle vous aide à rédiger vos expériences.",
    icon: Cpu,
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
  },
  {
    title: "Personnalisation Totale",
    description: "Modifiez couleurs, polices et sections selon vos besoins.",
    icon: Palette,
    color: "text-pink-400",
    bgColor: "bg-pink-400/10",
  },
  {
    title: "Partage Public",
    description: "Obtenez un lien unique pour partager votre CV en ligne.",
    icon: Globe,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Tout ce qu'il faut <br />
            <span className="text-gradient">pour réussir votre candidature.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            CvGood combine design professionnel et puissance technologique pour vous offrir un avantage décisif.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-8 rounded-3xl border border-white/5 bg-zinc-900/40 hover:bg-zinc-800/60 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
