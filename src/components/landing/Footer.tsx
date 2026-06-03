import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-16 bg-black border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/" className="text-3xl font-black tracking-tighter text-gradient">CvGood</Link>
            <p className="max-w-sm text-center md:text-left text-zinc-400 text-sm leading-relaxed">
              La plateforme ultime pour créer des CV professionnels et décrocher votre job de rêve en quelques minutes.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-16 text-center sm:text-left">
            <div>
              <h4 className="text-white font-bold mb-4">Produit</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link href="#features" className="hover:text-primary transition-colors">Modèles</Link></li>
                <li><Link href="#pricing" className="hover:text-primary transition-colors">Tarifs</Link></li>
                <li><Link href="/editor" className="hover:text-primary transition-colors">Éditeur</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link href="#" className="hover:text-primary transition-colors">Centre d'aide</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Légal</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link href="#" className="hover:text-primary transition-colors">Confidentialité</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">CGU</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Mentions légales</Link></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5 text-center text-zinc-500 text-xs">
          &copy; {new Date().getFullYear()} CvGood. Tous droits réservés. Propulsé par Next.js & IA.
        </div>
      </div>
    </footer>
  );
}
