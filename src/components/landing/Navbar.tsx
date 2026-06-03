"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tight text-gradient">CvGood</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="#features" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">Fonctionnalités</Link>
              <Link href="#pricing" className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">Tarifs</Link>
              <Link href="/login" className="px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-white text-sm font-medium hover:bg-zinc-800 transition-all">Connexion</Link>
              <Link href="/register" className="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/20">S'inscrire</Link>
            </div>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-b border-white/10 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="#features" className="block px-3 py-2 text-zinc-400 hover:text-white text-base font-medium">Fonctionnalités</Link>
              <Link href="#pricing" className="block px-3 py-2 text-zinc-400 hover:text-white text-base font-medium">Tarifs</Link>
              <Link href="/login" className="block px-3 py-2 text-zinc-400 hover:text-white text-base font-medium">Connexion</Link>
              <Link href="/register" className="block px-4 py-3 mx-2 my-2 rounded-xl bg-primary text-white text-center text-base font-medium shadow-lg shadow-primary/20">S'inscrire</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
