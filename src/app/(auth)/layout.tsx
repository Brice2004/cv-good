import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-primary/20 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#7c3aed]/10 blur-[150px] rounded-full pointer-events-none translate-x-1/3 translate-y-1/3" />

      <div className="w-full max-w-md relative z-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm mb-12 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Retour à l'accueil
        </Link>
        
        <div className="text-center mb-10">
          <Link href="/" className="text-4xl font-black tracking-tighter text-gradient block mb-2">CvGood</Link>
          <p className="text-zinc-500 text-sm">Créez votre futur maintenant.</p>
        </div>

        <div className="glass border border-white/10 p-8 sm:p-10 rounded-3xl shadow-2xl">
          {children}
        </div>
        
        <p className="mt-8 text-center text-zinc-600 text-xs">
          CvGood &copy; {new Date().getFullYear()} — Plateforme professionnelle de recrutement.
        </p>
      </div>
    </div>
  );
}
