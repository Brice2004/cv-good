"use client";


import { useState, useEffect } from "react";
import { Plus, Trash2, Save, User, Briefcase, GraduationCap, Code, CheckCircle2, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSession } from "next-auth/react";

const SectionTitle = ({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
    <div className="mb-12">
        <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Icon size={20} className="text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
        </div>
        <div className="space-y-6">{children}</div>
    </div>
);

export default function ProfilePage() {
    const { data: session } = useSession();
    const [experiences, setExperiences] = useState([{ id: 1, company: "", position: "", date: "", desc: "" }]);
    const [education, setEducation] = useState([{ id: 1, school: "", degree: "", date: "" }]);
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const addExperience = () => setExperiences([...experiences, { id: Date.now(), company: "", position: "", date: "", desc: "" }]);
    const removeExperience = (id: number) => setExperiences(experiences.filter(exp => exp.id !== id));
    
    const addEducation = () => setEducation([...education, { id: Date.now(), school: "", degree: "", date: "" }]);
    const removeEducation = (id: number) => setEducation(education.filter(job => job.id !== id));

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        }, 1500);
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Mon Profil Professionnel.</h1>
                    <p className="text-zinc-500 max-w-lg leading-relaxed">Remplissez vos informations une seule fois et utilisez-les pour tous vos futurs CV.</p>
                </div>
                <Button onClick={handleSave} disabled={isSaving} className="min-w-[160px] gap-2">
                   {isSaving ? <Loader2 className="animate-spin" size={18} /> : <><Save size={18} /> Enregistrer</>}
                </Button>
            </header>

            <AnimatePresence>
                {showSuccess && (
                     <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed top-8 right-8 z-[100] glass px-6 py-4 rounded-2xl border-emerald-500/50 flex items-center gap-3 shadow-2xl shadow-emerald-500/10"
                     >
                        <CheckCircle2 size={24} className="text-emerald-400" />
                        <span className="text-sm font-bold text-white uppercase tracking-wider">Profil Mis à jour !</span>
                     </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 gap-16">
                
                {/* Personal Info */}
                <SectionTitle title="Informations Personnelles" icon={User}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Nom Complet</label>
                            <Input defaultValue={session?.user?.name || ""} placeholder="Votre Nom" />
                        </div>
                        <div className="space-y-2">
                             <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Métier / Titre</label>
                             <Input placeholder="Développeur Full-Stack, etc." />
                        </div>
                        <div className="space-y-2">
                             <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Email</label>
                             <Input defaultValue={session?.user?.email || ""} placeholder="votre@email.com" />
                        </div>
                         <div className="space-y-2">
                             <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Téléphone</label>
                             <Input placeholder="+33 6 00 00 00 00" />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                             <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Bio Courte</label>
                             <Textarea placeholder="Passionné par le développement web..." />
                        </div>
                    </div>
                </SectionTitle>

                {/* Experiences */}
                <SectionTitle title="Expériences Professionnelles" icon={Briefcase}>
                    <div className="space-y-8">
                        <AnimatePresence>
                            {experiences.map((exp, idx) => (
                                <motion.div 
                                    key={exp.id}
                                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="p-8 rounded-3xl glass border border-white/5 relative group"
                                >
                                    {idx > 0 && (
                                        <button 
                                            onClick={() => removeExperience(exp.id)}
                                            className="absolute top-4 right-4 p-2 text-zinc-600 hover:text-red-400 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Entreprise</label>
                                            <Input placeholder="Entreprise" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Poste</label>
                                            <Input placeholder="Poste occupé" />
                                        </div>
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Période</label>
                                            <Input placeholder="Dates" />
                                        </div>
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Missions</label>
                                            <Textarea placeholder="..." />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        
                        <Button onClick={addExperience} variant="secondary" className="w-full border-dashed gap-2">
                            <Plus size={18} /> Ajouter une Expérience
                        </Button>
                    </div>
                </SectionTitle>

                {/* Education, Skills, etc. */}
            </div>

             <div className="mt-24 p-12 rounded-[2.5rem] bg-gradient-to-br from-primary to-[#7c3aed] text-white flex flex-col items-center text-center shadow-2xl shadow-primary/20">
                <h3 className="text-3xl font-black mb-4">Profil complété ?</h3>
                <p className="text-white/80 max-w-lg mb-8 leading-relaxed">Il ne vous reste plus qu'à choisir un template et générer votre CV professionnel en un clic.</p>
                <Link href="/cv-list">
                    <Button variant="secondary" className="bg-white text-primary border-none hover:bg-zinc-100 hover:scale-105 transition-all text-lg font-bold min-w-[200px]">
                        Gérer mes CV
                    </Button>
                </Link>
             </div>
        </div>
    );
}
