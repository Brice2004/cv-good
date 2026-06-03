#!/usr/bin/env python3
import json
import urllib.parse
import urllib.request
import sys

# Color formatting for terminal
GREEN = "\033[92m"
BLUE = "\033[94m"
PURPLE = "\033[95m"
YELLOW = "\033[93m"
RED = "\033[91m"
BOLD = "\033[1m"
RESET = "\033[0m"

print(f"{BOLD}{BLUE}===================================================={RESET}")
print(f"{BOLD}{BLUE}   🎯 CvGood - Générateur de Tableau Trello Agile   {RESET}")
print(f"{BOLD}{BLUE}===================================================={RESET}\n")

print("Pour utiliser ce script, vous devez récupérer vos accès développeur Trello :")
print(f"1. Connectez-vous sur Trello puis visitez : {BOLD}https://trello.com/app-key{RESET}")
print("2. Copiez votre 'Clé API' (Key).")
print(f"3. Cliquez sur le lien 'générer manuellement un jeton' (Token) et autorisez l'accès.")
print("4. Copiez votre 'Jeton' (Token).\n")

KEY = input(f"{BOLD}Entrez votre Clé API Trello : {RESET}").strip()
TOKEN = input(f"{BOLD}Entrez votre Jeton (Token) Trello : {RESET}").strip()
BOARD_NAME = input(f"{BOLD}Nom du tableau [CvGood - Projet Agile] : {RESET}").strip()

if not BOARD_NAME:
    BOARD_NAME = "CvGood - Projet Agile"

if not KEY or not TOKEN:
    print(f"\n{RED}[Erreur] Clé API et Token requis. Fin du script.{RESET}")
    sys.exit(1)

def make_request(url, method="GET", data=None):
    headers = {"Content-Type": "application/json"}
    req_data = None
    if data:
        req_data = json.dumps(data).encode("utf-8")
    
    req = urllib.request.Request(url, data=req_data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        print(f"{RED}[Erreur API] Status {e.code}: {e.read().decode('utf-8')}{RESET}")
        return None
    except Exception as e:
        print(f"{RED}[Erreur Connexion] {str(e)}{RESET}")
        return None

# 1. Tester la connexion
print(f"\n{BLUE}[...] Connexion à Trello...{RESET}")
user_url = f"https://api.trello.com/1/members/me?key={KEY}&token={TOKEN}"
user_info = make_request(user_url)
if not user_info:
    print(f"{RED}[Erreur] Identifiants invalides. Veuillez vérifier votre Key et Token.{RESET}")
    sys.exit(1)
print(f"{GREEN}[✓] Connecté en tant que : {user_info.get('fullName')} ({user_info.get('username')}){RESET}")

# 2. Créer le Board
print(f"\n{BLUE}[...] Création du tableau '{BOARD_NAME}'...{RESET}")
board_params = urllib.parse.urlencode({
    "name": BOARD_NAME,
    "defaultLists": "false", # Ne pas créer les colonnes par défaut de Trello
    "key": KEY,
    "token": TOKEN
})
board_url = f"https://api.trello.com/1/boards/?{board_params}"
board = make_request(board_url, method="POST")

if not board:
    print(f"{RED}[Erreur] Impossible de créer le tableau.{RESET}")
    sys.exit(1)

board_id = board["id"]
board_short_url = board["shortUrl"]
print(f"{GREEN}[✓] Tableau créé avec succès ! {RESET}")
print(f"👉 Lien d'accès : {BOLD}{GREEN}{board_short_url}{RESET}")

# 3. Récupérer les labels par défaut pour les modifier ou en ajouter des nouveaux
print(f"\n{BLUE}[...] Configuration des étiquettes (Labels) personnalisées...{RESET}")
labels_config = [
    {"name": "Core", "color": "green"},
    {"name": "UI/UX", "color": "blue"},
    {"name": "IA", "color": "purple"},
    {"name": "SaaS", "color": "orange"},
    {"name": "Technique", "color": "red"}
]
labels = {}
for item in labels_config:
    label_params = urllib.parse.urlencode({
        "name": item["name"],
        "color": item["color"],
        "key": KEY,
        "token": TOKEN
    })
    label_url = f"https://api.trello.com/1/boards/{board_id}/labels?{label_params}"
    lbl = make_request(label_url, method="POST")
    if lbl:
        labels[item["name"]] = lbl["id"]

# 4. Créer les listes (Colonnes)
print(f"\n{BLUE}[...] Création des colonnes agiles...{RESET}")
lists_config = [
    "📋 Backlog (Idées / À faire plus tard)",
    "🚀 À faire (Ce Sprint)",
    "💻 En cours",
    "✅ Terminé (Fait)"
]
lists = {}
for list_name in lists_config:
    list_params = urllib.parse.urlencode({
        "name": list_name,
        "idBoard": board_id,
        "key": KEY,
        "token": TOKEN
    })
    list_url = f"https://api.trello.com/1/lists?{list_params}"
    lst = make_request(list_url, method="POST")
    if lst:
        lists[list_name] = lst["id"]

print(f"{GREEN}[✓] Colonnes créées.{RESET}")

# 5. Définir les User Stories
user_stories = [
    {
        "title": "US01 - Landing Page & Design System Premium",
        "list": "✅ Terminé (Fait)",
        "labels": ["Core", "UI/UX"],
        "desc": """En tant que visiteur du site,
Je veux arriver sur une page d'accueil sombre et élégante avec une grille de fonctionnalités et des tarifs clairs,
Afin de comprendre instantanément la valeur ajoutée de CvGood et choisir mon offre.

**Critères d'acceptation :**
- [x] Navbar responsive avec boutons d'accès rapide.
- [x] Hero section premium avec animations d'apparition fluides.
- [x] Grille des tarifs (Free, Basic, Premium) avec CTA."""
    },
    {
        "title": "US02 - Inscription et Connexion NextAuth",
        "list": "✅ Terminé (Fait)",
        "labels": ["Core", "Technique"],
        "desc": """En tant qu'utilisateur,
Je veux m'inscrire et me connecter de manière sécurisée via mon email ou mon compte Google,
Afin de sauvegarder mes CV et accéder à mon espace personnel.

**Critères d'acceptation :**
- [x] Système de login et de register avec validation de mot de passe.
- [x] Utilisation de NextAuth pour la gestion des sessions utilisateur.
- [x] Protection des routes du dashboard (redirection si non authentifié)."""
    },
    {
        "title": "US03 - Dashboard de Gestion de Liste des CV",
        "list": "✅ Terminé (Fait)",
        "labels": ["Core", "UI/UX"],
        "desc": """En tant qu'utilisateur connecté,
Je veux un espace centralisé listant mes CV, indiquant leur date de modification et me permettant d'en ajouter ou d'en supprimer,
Afin de gérer facilement mes différentes candidatures.

**Critères d'acceptation :**
- [x] Rendu sous forme de cartes élégantes avec le titre du CV et la date de modification.
- [x] Bouton "Nouveau CV" qui crée un CV en base de données et redirige vers l'éditeur.
- [x] Modale de confirmation pour supprimer un CV."""
    },
    {
        "title": "US04 - Éditeur de CV en Temps Réel",
        "list": "✅ Terminé (Fait)",
        "labels": ["Core", "UI/UX"],
        "desc": """En tant qu'utilisateur,
Je veux un éditeur à double volet (champs de saisie à gauche, prévisualisation interactive en direct à droite),
Afin de voir le rendu final de mon CV à chaque lettre saisie.

**Critères d'acceptation :**
- [x] Formulaires d'édition structurés (Infos perso, Expériences, Éducation, Compétences).
- [x] Raffraîchissement automatique de la prévisualisation sans rechargement de page.
- [x] Sauvegarde automatique en base de données."""
    },
    {
        "title": "US05 - Calculateur de Score ATS Intégré",
        "list": "✅ Terminé (Fait)",
        "labels": ["Core", "Technique"],
        "desc": """En tant qu'utilisateur soucieux de la qualité de mon dossier,
Je veux voir une jauge de score d'optimisation ATS calculée sur la complétude de mes données,
Afin de savoir si mon CV est assez complet pour être performant.

**Critères d'acceptation :**
- [x] Affichage d'un score de 0 à 100 sur le dashboard et dans l'éditeur.
- [x] Calcul dynamique selon la présence du nom, titre, d'au moins 2 expériences et de 5 compétences."""
    },
    {
        "title": "US06 - Intégration Paiement et Tunnel SaaS Stripe",
        "list": "🚀 À faire (Ce Sprint)",
        "labels": ["SaaS", "Technique"],
        "desc": """En tant qu'utilisateur Basic,
Je veux pouvoir cliquer sur "Upgrade" pour payer via une page sécurisée Stripe,
Afin de débloquer l'offre Premium (plus de CV, modèles exclusifs et suggestions IA).

**Critères d'acceptation :**
- [ ] Lancement d'une Stripe Checkout Session sécurisée.
- [ ] Redirection vers la page de succès et activation immédiate des droits premium.
- [ ] Webhook Stripe opérationnel pour synchroniser le statut de l'abonnement en base de données."""
    },
    {
        "title": "US07 - Export PDF Premium sans limitations",
        "list": "🚀 À faire (Ce Sprint)",
        "labels": ["Core", "Technique"],
        "desc": """En tant qu'utilisateur,
Je veux télécharger mon CV au format PDF standardisé en un clic,
Afin de pouvoir l'envoyer directement par email ou sur les plateformes de recrutement.

**Critères d'acceptation :**
- [ ] Génération d'un fichier PDF fidèle à la prévisualisation.
- [ ] Absence de filigrane ou de signature pour les plans payants.
- [ ] Garantie d'une mise en page sur 1 ou 2 pages fixes pour préserver la structure."""
    },
    {
        "title": "US08 - Suggestions d'Expériences assistées par IA (GPT-4o)",
        "list": "🚀 À faire (Ce Sprint)",
        "labels": ["IA", "Core"],
        "desc": """En tant qu'utilisateur premium,
Je veux cliquer sur un bouton "Optimiser par l'IA" dans la description de mes postes,
Afin de générer des bullet-points rédigés de manière professionnelle avec des verbes d'action.

**Critères d'acceptation :**
- [ ] Bouton orné d'un logo d'étoile (Sparkles) sur l'éditeur d'expérience.
- [ ] Appel à l'API OpenAI avec le titre de mon poste et ma description existante.
- [ ] Remplacement ou suggestion interactive des puces de texte."""
    },
    {
        "title": "US09 - Sélection de Templates de CV Alternatifs",
        "list": "📋 Backlog (Idées / À faire plus tard)",
        "labels": ["UI/UX", "Core"],
        "desc": """En tant qu'utilisateur,
Je veux choisir parmi plusieurs styles visuels (Moderne, Minimaliste, Créatif, Académique) depuis l'éditeur,
Afin d'adapter le design du CV à mon secteur d'activité.

**Critères d'acceptation :**
- [ ] Volet de sélection de templates dans l'éditeur.
- [ ] Templates spécifiques restreints selon l'abonnement (2 gratuits, 3 basiques, tous en premium)."""
    },
    {
        "title": "US10 - Analyseur de Syntaxe et d'Orthographe IA",
        "list": "📋 Backlog (Idées / À faire plus tard)",
        "labels": ["IA", "SaaS"],
        "desc": """En tant qu'utilisateur premium,
Je veux lancer une relecture complète de mon CV par l'IA,
Afin de corriger les fautes d'orthographe et recevoir des propositions d'amélioration de tournures de phrases.

**Critères d'acceptation :**
- [ ] Bouton "Analyser la grammaire" disponible sur l'éditeur.
- [ ] Visualisation claire des phrases posant problème et suggestion de correction en un clic."""
    }
]

print(f"\n{BLUE}[...] Remplissage des User Stories sur le tableau...{RESET}")
for us in user_stories:
    list_id = lists.get(us["list"])
    if not list_id:
        continue
    
    # Résoudre les IDs des labels
    label_ids = []
    for lbl_name in us["labels"]:
        if lbl_name in labels:
            label_ids.append(labels[lbl_name])
            
    card_params = urllib.parse.urlencode({
        "name": us["title"],
        "desc": us["desc"],
        "idList": list_id,
        "idLabels": ",".join(label_ids),
        "key": KEY,
        "token": TOKEN
    })
    card_url = f"https://api.trello.com/1/cards?{card_params}"
    card = make_request(card_url, method="POST")
    if card:
        print(f"  {GREEN}[✓] Ajouté : {us['title']} ({us['list']}){RESET}")
    else:
        print(f"  {RED}[✗] Échec de l'ajout : {us['title']}{RESET}")

print(f"\n{BOLD}{GREEN}===================================================={RESET}")
print(f"{BOLD}{GREEN}   🎉 FÉLICITATIONS ! VOTRE TRELLO EST PRÊT !       {RESET}")
print(f"{BOLD}{GREEN}===================================================={RESET}")
print(f"Votre tableau a été configuré avec les méthodologies agiles.")
print(f"Vous pouvez le consulter dès maintenant sur :")
print(f"👉 {BOLD}{YELLOW}{board_short_url}{RESET}\n")
