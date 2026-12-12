# HAIFY — préparation technique (sans Papi)

## Ce qui est préparé
- Interface React/Vite existante dans `src/`.
- Schéma Supabase initial : profils, progression, réponses d'exercices et accès aux domaines.
- Politiques Row Level Security pour isoler les données des apprenants.
- Fonction serveur `/api/tutor` : authentifie l'utilisateur avec Supabase avant d'appeler l'API OpenAI.
- Aucun prestataire de paiement ni redirection de paiement n'est configuré.

## Étapes nécessaires avant une vraie ouverture
1. Créer un projet Supabase et exécuter `supabase/schema.sql` dans SQL Editor.
2. Configurer les variables du fichier `.env.example` dans l'environnement de déploiement.
3. Installer les dépendances et connecter le client Supabase au formulaire d'inscription/connexion.
4. Connecter la sauvegarde de progression et les soumissions au schéma.
5. Déployer sur Vercel (ou une plateforme compatible avec les fonctions serverless dans `api/`).
6. Créer un compte administrateur depuis Supabase en attribuant le rôle après création du profil.
7. Tester les règles d'accès, les parcours, l'IA, la suppression/export des données et les sauvegardes avant tout lancement.

## Sécurité et transparence
- La clé OpenAI reste exclusivement côté serveur.
- La clé Supabase service-role ne doit jamais être exposée au navigateur (elle n'est pas requise par ce squelette).
- L'accès à un domaine doit être activé côté serveur après validation administrative. Aucun paiement n'est simulé ni accepté.
- Le tuteur IA nécessite une clé API et un contrôle des coûts/quotas avant ouverture publique.
- Prévoir politique de confidentialité, conditions d'utilisation, procédure de suppression de compte et règles adaptées aux apprenants mineurs.
