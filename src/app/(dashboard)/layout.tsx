"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, UserCircle, Settings, LogOut, FileText, Sparkles, Menu, X, User } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useSession, signOut } from "next-auth/react";

const sidebarLinks = [
  { name: "Tableau de Bord", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Mes CV", icon: FileText, href: "/cv-list" },
  { name: "Profil", icon: UserCircle, href: "/profile" },
  { name: "Paramètres", icon: Settings, href: "/settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-black flex text-white relative">
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-6 right-6 z-[60] p-3 rounded-full glass border border-white/10"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-[50]"
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-[55] w-72 glass border-r border-white/10 flex flex-col transition-transform duration-300 transform lg:translate-x-0 outline-none",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8 border-b border-white/5">
          <Link href="/" className="text-3xl font-black tracking-tighter text-gradient">CvGood</Link>
        </div>

        <nav className="flex-grow p-6 flex flex-col gap-2">
          {sidebarLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all group",
                pathname === link.href 
                  ? "bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]" 
                  : "text-zinc-500 hover:text-white hover:bg-white/5"
              )}
            >
              <link.icon size={20} className={cn(
                "transition-transform group-hover:scale-110",
                pathname === link.href ? "text-white" : "text-zinc-500"
              )} />
              {link.name}
            </Link>
          ))}
          
          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-[#7c3aed]/10 border border-white/10 relative overflow-hidden group cursor-pointer">
             <div className="absolute top-0 right-0 p-2 opacity-20 transition-transform group-hover:scale-125">
                <Sparkles size={40} />
             </div>
             <p className="text-sm font-bold text-white mb-1">Passer Pro ?</p>
             <p className="text-xs text-zinc-400 mb-4 leading-relaxed">Débloquez l'IA et retirez le filigrane.</p>
             <button className="text-xs font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-widest">Voir l'offre</button>
          </div>
        </nav>

        {/* User Session Footer */}
        <div className="p-6 border-t border-white/5 bg-white/[0.02]">
          <div className="flex items-center gap-3 mb-6 px-4">
             <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/20 shadow-lg shadow-primary/5">
                <User size={20} className="text-primary-foreground" />
             </div>
             <div className="flex flex-col min-w-0">
                <span className="text-xs font-black text-white truncate uppercase tracking-wider">{session?.user?.name || "Utilisateur"}</span>
                <span className="text-[10px] text-zinc-500 truncate lowercase">{session?.user?.email || "votre@email.com"}</span>
             </div>
          </div>
          <button 
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center gap-4 px-4 py-3.5 w-full rounded-2xl text-sm font-semibold text-zinc-500 hover:text-red-400 hover:bg-red-400/5 transition-all group"
          >
            <LogOut size={20} className="transition-transform group-hover:-translate-x-1" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow lg:pl-72 relative min-h-screen">
        <div className="absolute top-0 left-0 w-full h-[600px] bg-primary/10 blur-[150px] -z-10 rounded-full" />
        <div className="max-w-6xl mx-auto p-4 sm:p-12 lg:p-16">
          {children}
        </div>
      </main>
    </div>
  );
}
