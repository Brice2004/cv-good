"use client";


import { useEffect, useState } from "react";
import { Plus, FileText, MoreVertical, Edit2, Trash2, Download, ExternalLink, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { PLANS } from "@/lib/stripe";

interface CV {
  id: string;
  title: string;
  updatedAt: string;
  templateId: string;
  isPremium: boolean;
}

export default function CVListPage() {
  const [cvs, setCvs] = useState<CV[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const router = useRouter();

  const fetchCVs = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/cv");
      if (res.ok) {
        const data = await res.json();
        setCvs(data);
      }
    } catch (error) {
      console.error("Failed to fetch CVs", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCVs();
  }, []);

  const handleUpgrade = () => {
    router.push("/settings/billing");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ce CV ?")) return;
    setIsDeleting(id);
    try {
      const res = await fetch(`/api/cv/${id}`, { method: "DELETE" });
      if (res.ok) {
        setCvs(cvs.filter((cv) => cv.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete CV", error);
    } finally {
      setIsDeleting(null);
    }
  };

  const handleCreate = async () => {
    try {
      const res = await fetch("/api/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Mon Nouveau CV", templateId: "modern", data: {} }),
      });
      if (res.ok) {
        const newCv = await res.json();
        router.push(`/editor/${newCv.id}`);
      }
    } catch (error) {
      console.error("Failed to create CV", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-primary mb-4" size={40} />
        <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Chargement de vos CV...</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Mes CV.</h1>
          <p className="text-zinc-500 max-w-lg leading-relaxed">Gérez vos différentes versions de CV et gardez-les à jour pour vos candidatures.</p>
        </div>
        <Button className="gap-2 px-8" onClick={handleCreate}>
          <Plus size={20} /> Nouveau CV
        </Button>
      </header>

      {/* Stats/Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        <div className="glass p-6 rounded-3xl border border-white/5">
          <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Nombre de CV</div>
          <div className="text-3xl font-black text-white">{cvs.length} / 5</div>
          <div className="mt-3 w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${(cvs.length / 5) * 100}%` }}
            />
          </div>
        </div>
        <div className="glass p-6 rounded-3xl border border-white/5">
          <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Téléchargements</div>
          <div className="text-3xl font-black text-white">0</div>
          <div className="text-xs text-zinc-600 mt-2">Mois en cours</div>
        </div>
        <div className="glass p-8 rounded-3xl border border-primary/20 bg-primary/5 flex flex-col justify-center relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-primary/10 transition-transform group-hover:scale-125">
            <Sparkles size={80} />
          </div>
          <div className="text-primary-foreground text-xs font-bold uppercase tracking-widest mb-1">Offre actuelle</div>
          <div className="text-2xl font-black text-white">Basic</div>
          <button onClick={handleUpgrade} className="text-xs text-primary font-bold mt-2 hover:underline">Activer Premium</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {cvs.map((cv, idx) => (
            <motion.div
              key={cv.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group glass border border-white/5 p-6 rounded-[2rem] hover:border-primary/30 transition-all hover:shadow-2xl hover:shadow-primary/5 relative flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl ${cv.isPremium ? "bg-amber-500/10" : "bg-primary/10"}`}>
                  <FileText className={cv.isPremium ? "text-amber-400" : "text-primary-foreground"} size={24} />
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl"
                    onClick={() => handleDelete(cv.id)}
                    disabled={isDeleting === cv.id}
                  >
                    {isDeleting === cv.id ? <Loader2 className="animate-spin" size={18} /> : <Trash2 size={18} />}
                  </Button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{cv.title}</h3>
              <p className="text-zinc-500 text-xs font-medium mb-8">
                Modifié le {new Date(cv.updatedAt).toLocaleDateString()}
              </p>

              <div className="mt-auto grid grid-cols-2 gap-3">
                <Link href={`/editor/${cv.id}`} className="flex-1">
                  <Button variant="secondary" className="w-full text-xs py-3 h-auto gap-2">
                    <Edit2 size={14} /> Modifier
                  </Button>
                </Link>
                <Button variant="outline" className="w-full text-xs py-3 h-auto border-zinc-800 gap-2">
                  <Download size={14} /> PDF
                </Button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <button
          onClick={handleCreate}
          className="p-6 rounded-[2rem] border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center gap-4 text-zinc-500 hover:border-primary hover:text-primary transition-all group min-h-[220px]"
        >
          <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
            <Plus size={32} />
          </div>
          <span className="font-bold text-sm">Créer un nouveau CV</span>
        </button>
      </div>

      <div className="mt-20 p-10 rounded-3xl bg-zinc-900/50 border border-white/5 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
          <AlertCircle className="text-amber-500" size={24} />
        </div>
        <div className="flex-grow">
          <h4 className="text-lg font-bold text-white mb-1">Besoin de plus de 5 CV ?</h4>
          <p className="text-zinc-500 text-sm">Passez à l'offre **Premium** pour des créations illimitées et des modèles exclusifs.</p>
        </div>
        <Button
          className="md:min-w-[140px] bg-amber-500 hover:bg-amber-600 shadow-amber-500/20 text-black font-black"
          onClick={handleUpgrade}
          disabled={isUpgrading}
        >
          {isUpgrading ? "Lancement..." : "UPGRADE"}
        </Button>
      </div>
    </div>
  );
}
