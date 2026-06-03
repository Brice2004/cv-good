"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Mail, Lock, Globe, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const SocialLogins = ({ disabled }: { disabled?: boolean }) => (
    <div className="space-y-3">
        <Button 
            variant="secondary" 
            className="w-full gap-3" 
            disabled={disabled}
            onClick={() => signIn("google", { callbackUrl: "/cv-list" })}
        >
            <Globe size={20} className="text-white" />
            Se connecter avec Google
        </Button>
    </div>
);

const LineSeparator = () => (
    <div className="flex items-center gap-4 py-6">
        <div className="flex-grow h-px bg-white/5" />
        <span className="text-zinc-600 text-xs font-semibold uppercase tracking-widest">ou</span>
        <div className="flex-grow h-px bg-white/5" />
    </div>
);

interface InputFieldProps {
    label: string;
    type: string;
    placeholder: string;
    id: string;
    icon: LucideIcon;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputField = ({ label, type, placeholder, id, icon: Icon, value, onChange }: InputFieldProps) => (
    <div className="space-y-2 mb-6">
        <label htmlFor={id} className="text-xs font-bold text-zinc-400 uppercase tracking-widest pl-1">{label}</label>
        <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
                <Icon size={18} />
            </div>
            <Input id={id} type={type} placeholder={placeholder} className="pl-12" required value={value} onChange={onChange} />
        </div>
    </div>
);

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const res = await signIn("credentials", {
                email: formData.email,
                password: formData.password,
                redirect: false
            });

            if (res?.error) {
                throw new Error("Invalid credentials. Please try again.");
            }

            router.push("/cv-list");
            router.refresh();
        } catch (error: any) {
            alert(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <h1 className="text-2xl font-bold text-white mb-2">Bon retour !</h1>
            <p className="text-sm text-zinc-400 mb-8">Connectez-vous pour continuer.</p>
            
            <SocialLogins disabled={isLoading} />
            <LineSeparator />
            
            <form onSubmit={handleSubmit} className="space-y-2">
                <InputField 
                    id="email" label="Email" type="email" placeholder="votre@email.com" icon={Mail} 
                    value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                <InputField 
                    id="password" label="Mot de passe" type="password" placeholder="••••••••" icon={Lock} 
                    value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <Button className="w-full shadow-2xl shadow-primary/20" disabled={isLoading} type="submit">
                    {isLoading ? "Connexion..." : "Se connecter"}
                </Button>
            </form>
            
            <div className="mt-10 pt-6 border-t border-white/5 text-center">
                <p className="text-sm text-zinc-500">
                    Nouveau ici ?{" "}
                    <Link href="/register" className="text-white hover:text-primary transition-colors font-bold">
                        Créer un compte
                    </Link>
                </p>
            </div>
        </div>
    );
}
