# HAIFY — configuration et déploiement

## Services à configurer
- Supabase : authentification, PostgreSQL et Row Level Security.
- OpenAI : tuteur et correction IA via les fonctions serveur.
- Vercel ou plateforme compatible : hébergement Vite + fonctions Node dans `api/`.

## Schéma de données
- Projet Supabase neuf : exécuter une fois `supabase/schema.sql`.
- Projet ayant déjà reçu la première version du schéma : exécuter `supabase/migrations/202612120001_learning_admin_ai.sql`.
- Ne pas rejouer les créations initiales de politiques sur une base déjà configurée ; utiliser la migration idempotente.

## Variables
Navigateur : `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
Serveur : `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`.
Les clés serveur ne doivent jamais être préfixées par `VITE_`. La clé `SUPABASE_SERVICE_ROLE_KEY` est utilisée uniquement dans l'API de correction pour enregistrer les notes côté serveur ; ne jamais la publier, la committer ou la placer dans une variable `VITE_*`.

## Activer l'administrateur
Créer un compte apprenant, récupérer son UUID dans Supabase Authentication > Users, puis exécuter :
```sql
update public.profiles set role = 'admin' where id = 'UUID_DU_COMPTE_ADMIN';
``

## Routes IA
- `POST /api/tutor` : tuteur conversationnel.
- `POST /api/grade` : correction des exercices et examens, enregistrement serveur des notes et progression.
- Les deux routes exigent un jeton Supabase valide et appliquent un quota partagé de 30 requêtes quotidiennes par utilisateur.

## Déploiement
1. Ajouter les variables d'environnement dans l'hébergeur.
2. Déployer la branche prototype pour revue.
3. Vérifier les URL d'authentification Supabase.
4. Tester avec deux comptes apprenants et un compte administrateur.
5. Vérifier le build, les fonctions IA, les politiques RLS et les sauvegardes.
6. Ne fusionner dans `main` qu'après validation explicite du propriétaire du projet.

## Paiement
Aucun prestataire de paiement n'est configuré. Aucun débit ni prélèvement ne peut être effectué.
