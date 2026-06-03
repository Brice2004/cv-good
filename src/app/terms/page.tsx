export default function TermsPage() {
    return (
        <div className="max-w-2xl mx-auto p-12 text-white">
            <h1 className="text-3xl font-black mb-8 uppercase tracking-widest">Conditions d'Utilisation</h1>
            <div className="space-y-6 text-zinc-400 leading-relaxed text-sm">
                <p>Bienvenue sur CvGood. En utilisant notre service, vous acceptez les conditions suivantes :</p>
                <h2 className="text-white font-bold uppercase tracking-wider mt-12 mb-4">1. Données personnelles</h2>
                <p>Nous protégeons vos données avec le plus grand soin. Vos informations professionnelles ne sont utilisées que pour la génération de vos CV.</p>
                <h2 className="text-white font-bold uppercase tracking-wider mt-12 mb-4">2. Paiements</h2>
                <p>Les abonnements Basic et Premium sont gérés via une interface sécurisée (Stripe). Aucun remboursement n'est possible après téléchargement des CV.</p>
            </div>
            <div className="mt-12 pt-12 border-t border-white/5">
                <a href="/register" className="text-primary font-bold hover:underline">← Retour à l'inscription</a>
            </div>
        </div>
    );
}
