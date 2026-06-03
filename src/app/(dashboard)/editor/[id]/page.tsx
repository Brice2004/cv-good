"use client";


import React, { useState, useEffect } from "react";
import nextDynamic from "next/dynamic";
import PDFDownloadButton from "@/components/editor/PDFDownloadButton";
import {
  ChevronLeft, Save, Download, Layout, FileText, Palette,
  Sparkles, Wand2, Eye, LayoutGrid, CheckCircle2, AlertCircle,
  Loader2, User as UserIcon, Briefcase, GraduationCap, Code,
  ChevronDown, Plus
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";

const PDFPreview = nextDynamic(
  () => import("@/components/editor/PDFPreview"),
  { ssr: false }
);

export default function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const { data: session } = useSession();
  
  const userPlan = (session?.user as any)?.plan ?? "free";
  const isPremium = userPlan === "premium" || userPlan === "basic";

  const [activeTab, setActiveTab] = useState<"content" | "template" | "styles" | "ai">("content");
  const [cvTitle, setCvTitle] = useState("Chargement...");
  const [cvData, setCvData] = useState<any>({
    personal: { name: "", title: "", email: "", phone: "" },
    experiences: [],
    skills: []
  });
  const [debouncedCvData, setDebouncedCvData] = useState<any>({
    personal: { name: "", title: "", email: "", phone: "" },
    experiences: [],
    skills: []
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [atsScore, setAtsScore] = useState(0);
  const [atsFeedback, setAtsFeedback] = useState("Analyse...");
  const [selectedExpForAI, setSelectedExpForAI] = useState<number>(0);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [aiResult, setAIResult] = useState<string | null>(null);

  const router = useRouter();

  // Debouncing pour le rafraîchissement du PDF Preview afin d'éviter les ralentissements à chaque frappe de touche
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedCvData(cvData);
    }, 600);
    return () => clearTimeout(timer);
  }, [cvData]);

  // Synchronisation immédiate quand le chargement initial est terminé
  useEffect(() => {
    if (!isLoading) {
      setDebouncedCvData(cvData);
    }
  }, [isLoading]);

  // Load CV
  useEffect(() => {
    const fetchCV = async () => {
      try {
        const res = await fetch(`/api/cv/${id}`);
        if (res.ok) {
          const data = await res.json();
          setCvTitle(data.title);
          if (data.data && Object.keys(data.data).length > 0) {
            const loaded = data.data;
            setCvData({
              personal: {
                name: loaded.personal?.name ?? "",
                title: loaded.personal?.title ?? "",
                email: loaded.personal?.email ?? "",
                phone: loaded.personal?.phone ?? ""
              },
              experiences: loaded.experiences ?? [],
              education: loaded.education ?? [],
              skills: loaded.skills ?? []
            });
          } else {
            setCvData({
              personal: { name: "Votre Nom", title: "Votre Titre Pro", email: "votre@email.com", phone: "+33 6 12 34 56 78" },
              experiences: [{ id: "1", company: "Entreprise", position: "Développeur", date: "2024", desc: "Description des tâches accomplies..." }],
              education: [{ id: "1", school: "Université", degree: "Master Informatique", date: "2023", desc: "Spécialité Développement Web" }],
              skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"]
            });
          }
        }
      } catch (error) {
        console.error("Failed to fetch CV", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCV();
  }, [id]);

  // Real-time ATS Calculation (Optimisé via Debounce)
  useEffect(() => {
    if (isLoading) return;
    const fetchScore = async () => {
      try {
        const res = await fetch("/api/ai/score", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cvData: debouncedCvData })
        });
        if (res.ok) {
          const data = await res.json();
          setAtsScore(data.score);
          setAtsFeedback(data.feedback);
        }
      } catch (error) {
        console.error("Score fetch failed", error);
      }
    };
    fetchScore();
  }, [debouncedCvData, isLoading]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch(`/api/cv/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: cvTitle, data: cvData }),
      });
    } catch (error) {
      console.error("Save failed", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleAIEnhance = async () => {
    if (!cvData.experiences[selectedExpForAI]) return;

    setIsLoadingAI(true);
    try {
      const res = await fetch("/api/ai/suggestion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: cvData.experiences[selectedExpForAI].position,
          company: cvData.experiences[selectedExpForAI].company,
          currentDesc: cvData.experiences[selectedExpForAI].desc
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setAIResult(data.result);
      }
    } catch (error) {
      console.error("AI Error", error);
    } finally {
      setIsLoadingAI(false);
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center text-white z-[1000]">
        <Loader2 className="animate-spin text-primary mb-4" size={40} />
        <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">Ouverture de l'éditeur...</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col text-white overflow-hidden">
      {/* Top Header */}
      <header className="h-16 border-b border-white/10 px-6 flex items-center justify-between glass">
        <div className="flex items-center gap-6">
          <Link href="/cv-list" className="p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors text-zinc-500 hover:text-white">
            <ChevronLeft size={24} />
          </Link>
          <div className="flex flex-col">
            <input
              value={cvTitle}
              onChange={(e) => setCvTitle(e.target.value)}
              className="bg-transparent border-none text-sm font-bold tracking-tight outline-none focus:ring-0 p-0"
            />
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Éditeur Temps Réel</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <PDFDownloadButton data={debouncedCvData} fileName={cvTitle || "mon-cv"} isPremium={isPremium} />
          <Button size="sm" onClick={handleSave} className="gap-2 text-xs h-10 px-6" disabled={isSaving}>
            <Save size={14} /> {isSaving ? "Sauvegarde..." : "Enregistrer"}
          </Button>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        {/* Editor Sidebar */}
        <aside className="w-80 border-r border-white/5 flex flex-col bg-zinc-950">
          <div className="flex border-b border-white/5">
            {[
              { id: "content", icon: FileText, label: "Contenu" },
              { id: "template", icon: Layout, label: "Template" },
              { id: "styles", icon: Palette, label: "Design" },
              { id: "ai", icon: Wand2, label: "IA" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex-1 py-4 flex flex-col items-center justify-center gap-1.5 transition-all relative",
                  activeTab === tab.id ? "text-primary" : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                <tab.icon size={18} />
                <span className="text-[10px] font-bold uppercase tracking-tight">{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>

          <div className="flex-grow overflow-y-auto p-6 scrollbar-hide">
            {activeTab === "content" && (
              <div className="space-y-8 animate-in fade-in duration-500">
                {/* Infos Personnelles */}
                <div>
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <UserIcon size={12} /> Coordonnées
                  </h4>
                  <div className="space-y-4">
                    <Input
                      placeholder="Nom Complet"
                      value={cvData.personal.name || ""}
                      onChange={(e) => setCvData({ ...cvData, personal: { ...cvData.personal, name: e.target.value } })}
                      className="bg-white/5 border-white/5 text-xs h-10"
                    />
                    <Input
                      placeholder="Titre Professionnel"
                      value={cvData.personal.title || ""}
                      onChange={(e) => setCvData({ ...cvData, personal: { ...cvData.personal, title: e.target.value } })}
                      className="bg-white/5 border-white/5 text-xs h-10"
                    />
                    <Input
                      placeholder="Email"
                      value={cvData.personal.email || ""}
                      onChange={(e) => setCvData({ ...cvData, personal: { ...cvData.personal, email: e.target.value } })}
                      className="bg-white/5 border-white/5 text-xs h-10"
                    />
                    <Input
                      placeholder="Téléphone (ex: +33 6 12 34 56 78)"
                      value={cvData.personal.phone || ""}
                      onChange={(e) => setCvData({ ...cvData, personal: { ...cvData.personal, phone: e.target.value } })}
                      className="bg-white/5 border-white/5 text-xs h-10"
                    />
                  </div>
                </div>

                {/* Expériences */}
                <div>
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4 flex items-center justify-between">
                    <span className="flex items-center gap-2"><Briefcase size={12} /> Expériences</span>
                    <Button variant="ghost" size="sm" className="h-5 px-2 text-[8px] hover:bg-white/10" onClick={() => {
                      const newExp = { id: Date.now().toString(), company: "Entreprise", position: "Poste", date: "2024", desc: "Description..." };
                      setCvData({ ...cvData, experiences: [...cvData.experiences, newExp] });
                    }}>+ AJOUTER</Button>
                  </h4>
                  <div className="space-y-4">
                    {cvData.experiences.map((exp: any, idx: number) => (
                      <div key={exp.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3 relative group">
                        <button
                          className="absolute -right-2 -top-2 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-pointer"
                          onClick={() => {
                            const newExps = cvData.experiences.filter((_: any, i: number) => i !== idx);
                            setCvData({ ...cvData, experiences: newExps });
                          }}
                        >
                          <Plus className="rotate-45 text-white" size={10} />
                        </button>
                        <Input
                          placeholder="Nom de l'entreprise"
                          className="bg-white/5 border-white/5 text-xs h-8"
                          value={exp.company || ""}
                          onChange={(e) => {
                            const newExps = [...cvData.experiences];
                            newExps[idx].company = e.target.value;
                            setCvData({ ...cvData, experiences: newExps });
                          }}
                        />
                        <Input
                          placeholder="Poste occupé (ex: Développeur)"
                          className="bg-white/5 border-white/5 text-xs h-8"
                          value={exp.position || ""}
                          onChange={(e) => {
                            const newExps = [...cvData.experiences];
                            newExps[idx].position = e.target.value;
                            setCvData({ ...cvData, experiences: newExps });
                          }}
                        />
                        <Input
                          placeholder="Période (ex: 2022 - Présent)"
                          className="bg-white/5 border-white/5 text-xs h-8"
                          value={exp.date || ""}
                          onChange={(e) => {
                            const newExps = [...cvData.experiences];
                            newExps[idx].date = e.target.value;
                            setCvData({ ...cvData, experiences: newExps });
                          }}
                        />
                        <textarea
                          placeholder="Description des missions..."
                          className="w-full bg-white/5 border border-white/5 rounded-xl p-3 text-xs text-white outline-none resize-none h-20"
                          value={exp.desc || ""}
                          onChange={(e) => {
                            const newExps = [...cvData.experiences];
                            newExps[idx].desc = e.target.value;
                            setCvData({ ...cvData, experiences: newExps });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Études */}
                <div>
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4 flex items-center justify-between">
                    <span className="flex items-center gap-2"><GraduationCap size={12} /> Études & Diplômes</span>
                    <Button variant="ghost" size="sm" className="h-5 px-2 text-[8px] hover:bg-white/10" onClick={() => {
                      const newEdu = { id: Date.now().toString(), school: "Établissement", degree: "Diplôme", date: "2024", desc: "Description..." };
                      setCvData({ ...cvData, education: [...(cvData.education || []), newEdu] });
                    }}>+ AJOUTER</Button>
                  </h4>
                  <div className="space-y-4">
                    {(cvData.education || []).map((edu: any, idx: number) => (
                      <div key={edu.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3 relative group">
                        <button
                          className="absolute -right-2 -top-2 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 cursor-pointer"
                          onClick={() => {
                            const newEdus = cvData.education.filter((_: any, i: number) => i !== idx);
                            setCvData({ ...cvData, education: newEdus });
                          }}
                        >
                          <Plus className="rotate-45 text-white" size={10} />
                        </button>
                        <Input
                          placeholder="Nom de l'école / université"
                          className="bg-white/5 border-white/5 text-xs h-8"
                          value={edu.school || ""}
                          onChange={(e) => {
                            const newEdus = [...cvData.education];
                            newEdus[idx].school = e.target.value;
                            setCvData({ ...cvData, education: newEdus });
                          }}
                        />
                        <Input
                          placeholder="Intitulé du diplôme (ex: Master)"
                          className="bg-white/5 border-white/5 text-xs h-8"
                          value={edu.degree || ""}
                          onChange={(e) => {
                            const newEdus = [...cvData.education];
                            newEdus[idx].degree = e.target.value;
                            setCvData({ ...cvData, education: newEdus });
                          }}
                        />
                        <Input
                          placeholder="Année d'obtention (ex: 2023)"
                          className="bg-white/5 border-white/5 text-xs h-8"
                          value={edu.date || ""}
                          onChange={(e) => {
                            const newEdus = [...cvData.education];
                            newEdus[idx].date = e.target.value;
                            setCvData({ ...cvData, education: newEdus });
                          }}
                        />
                        <textarea
                          placeholder="Description optionnelle..."
                          className="w-full bg-white/5 border border-white/5 rounded-xl p-3 text-xs text-white outline-none resize-none h-16"
                          value={edu.desc || ""}
                          onChange={(e) => {
                            const newEdus = [...cvData.education];
                            newEdus[idx].desc = e.target.value;
                            setCvData({ ...cvData, education: newEdus });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compétences */}
                <div>
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4 flex items-center justify-between">
                    <span className="flex items-center gap-2"><Code size={12} /> Compétences</span>
                    <Button variant="ghost" size="sm" className="h-5 px-2 text-[8px] hover:bg-white/10" onClick={() => {
                      setCvData({ ...cvData, skills: [...(cvData.skills || []), "Nouvelle compétence"] });
                    }}>+ AJOUTER</Button>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(cvData.skills || []).map((skill: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 text-xs font-bold">
                        <input
                          type="text"
                          value={skill || ""}
                          onChange={(e) => {
                            const newSkills = [...cvData.skills];
                            newSkills[idx] = e.target.value;
                            setCvData({ ...cvData, skills: newSkills });
                          }}
                          className="bg-transparent border-none outline-none w-20 text-xs font-bold text-white p-0"
                        />
                        <button
                          onClick={() => {
                            const newSkills = cvData.skills.filter((_: any, i: number) => i !== idx);
                            setCvData({ ...cvData, skills: newSkills });
                          }}
                          className="text-zinc-500 hover:text-red-400 cursor-pointer"
                        >
                          <Plus className="rotate-45" size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "ai" && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20 relative overflow-hidden group">
                  <div className="absolute -top-4 -right-4 text-primary/10 transition-transform group-hover:scale-125">
                    <Sparkles size={100} />
                  </div>
                  <div className="flex items-center gap-2 mb-4 relative">
                    <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Wand2 size={16} className="text-primary-foreground" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-white">Assistant IA Pro</span>
                  </div>

                  <div className="space-y-4 relative">
                    <p className="text-zinc-400 text-[11px] font-medium leading-relaxed">
                      Choisissez une expérience à optimiser.
                    </p>
                    <div className="relative">
                      <select
                        className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-[10px] font-bold text-white focus:ring-0 outline-none appearance-none cursor-pointer pr-10"
                        onChange={(e) => setSelectedExpForAI(parseInt(e.target.value))}
                        value={selectedExpForAI}
                      >
                        {cvData.experiences.map((exp: any, i: number) => (
                          <option key={exp.id} value={i}>{exp.position} @ {exp.company}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    </div>

                    <div className="p-4 rounded-2xl bg-black/40 border border-white/5 text-[10px] text-zinc-300 italic min-h-[60px]">
                      {aiResult ? (
                        <div className="space-y-3">
                          <div className="whitespace-pre-wrap">{aiResult}</div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-[10px] h-8 bg-primary/20 hover:bg-primary/30 text-white w-full"
                            onClick={() => {
                              const newExps = [...cvData.experiences];
                              newExps[selectedExpForAI].desc = aiResult;
                              setCvData({ ...cvData, experiences: newExps });
                              setAIResult(null);
                            }}
                          >
                            UTILISER CETTE VERSION
                          </Button>
                        </div>
                      ) : (
                        "Prêt pour l'analyse..."
                      )}
                    </div>

                    <Button
                      onClick={handleAIEnhance}
                      disabled={isLoadingAI || cvData.experiences.length === 0}
                      className="w-full text-[10px] h-11 border-none font-bold uppercase tracking-widest gap-2"
                    >
                      {isLoadingAI ? <Loader2 className="animate-spin" size={14} /> : <Wand2 size={14} />}
                      {isLoadingAI ? "Génération..." : "Optimiser via IA"}
                    </Button>
                  </div>
                </div>

                <div className="p-6 rounded-3xl border border-white/5 bg-zinc-900/40 shadow-inner">
                  <h5 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Analyse ATS de votre CV</h5>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold">Score de compatibilité</span>
                    <span className="text-primary font-black transition-all duration-500">{atsScore}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden mb-4">
                    <motion.div
                      className="h-full bg-primary shadow-lg shadow-primary/20"
                      initial={{ width: 0 }}
                      animate={{ width: `${atsScore}%` }}
                      transition={{ type: "spring", stiffness: 50 }}
                    />
                  </div>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase text-center mt-2 tracking-tighter">
                    {atsFeedback}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "template" && (
              <div className="space-y-6">
                <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Sélectionner un modèle</h4>
                <div className="grid grid-cols-1 gap-4">
                  {[1, 2, 3].map(t => (
                    <div key={t} className="aspect-[3/4] rounded-2xl border-2 border-white/5 bg-zinc-900 flex items-center justify-center opacity-40 cursor-not-allowed grayscale">
                      <FileText size={48} opacity={0.1} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Live Preview Area */}
        <main className="flex-grow bg-zinc-900 overflow-hidden flex flex-col p-8 relative">
          <div className="max-w-4xl w-full h-full mx-auto relative flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Aperçu Temps Réel</span>
              </div>
            </div>

            <div className="flex-grow glass border border-white/5 rounded-2xl overflow-hidden shadow-3xl shadow-black shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]">
              <PDFPreview data={debouncedCvData} isPremium={isPremium} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
