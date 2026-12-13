# HAIFY — Plateforme d’apprentissage

HAIFY est une plateforme éducative en français organisée en six parcours de six mois, au tarif prévu de 3 USD par mois et par domaine.

## Contenu pédagogique intégré

- **96 leçons originales au total** : 16 leçons dans chacun des six domaines (et non 96 par domaine).
- Chaque leçon comprend objectifs, cours, exemple expliqué, exercice, corrigé détaillé et question de vérification.
- Six évaluations mensuelles par domaine (36 au total).
- Un examen final de sept questions par domaine (6 au total).
- Seuil de réussite des évaluations : 70/100.
- Progression individuelle enregistrée dans Supabase.

Domaines : Informatique, Mathématiques, Entrepreneuriat, Langues (anglais débutant/intermédiaire), Sciences et Développement personnel.

## Tuteur IA HAIFY

Le dépôt contient une Supabase Edge Function `haify-tutor` qui :
- recherche les passages pertinents dans le contenu de la leçon ouverte ;
- propose des explications fondées sur le cours et indique lorsqu'il ne trouve pas de réponse ;
- fonctionne sans clé OpenAI ni frais d'API ;
- limite l'usage à 30 demandes par apprenant et par jour.

Cette première version est un tuteur de recherche pédagogique, pas encore un modèle génératif. La correction automatique des examens reste à développer.

L'IA n'invente pas de contenu pédagogique volontairement : elle doit signaler les limites des références disponibles. Le certificat éventuel HAIFY est une attestation privée de suivi et non un diplôme officiel.

## Technologies

React 18, Vite 6, Supabase JS v2, Supabase Auth, Postgres/RLS et Supabase Edge Functions.

## Déploiement requis dans Supabase

Les fichiers sont dans GitHub, mais le schéma et la fonction Edge doivent être déployés dans Supabase. Pour réduire les manipulations SQL, un seul script regroupe le schéma, les règles de sécurité, les évaluations, l'espace administrateur et les 96 leçons avec leurs 42 évaluations.

1. Ouvrir le [SQL Editor HAIFY](https://supabase.com/dashboard/project/epxsluzidikbarkccsop/sql/new).
2. Ouvrir le fichier `supabase/install_haify.sql` dans GitHub, copier tout son contenu, le coller dans SQL Editor et exécuter une seule fois.
3. Déployer le dossier `supabase/functions/haify-tutor` comme fonction Edge Supabase nommée `haify-tutor`.
4. La version actuelle du tuteur ne nécessite aucune clé OpenAI. Les secrets système Supabase restent gérés côté serveur.
5. Vérifier que les variables système `SUPABASE_URL` et `SUPABASE_ANON_KEY` sont disponibles pour la fonction.
6. Activer le fournisseur Email dans Authentication → Providers et configurer l'URL du site dans Authentication → URL Configuration.

## Première activation de l'administrateur

Après avoir créé ton compte HAIFY, ouvre SQL Editor et exécute la requête suivante en remplaçant l'adresse par celle de ton compte :

```sql
insert into public.admin_users(user_id)
select id from auth.users where email = 'TON-EMAIL@EXEMPLE.COM'
on conflict (user_id) do nothing;
```

Reconnecte-toi : le menu Administration permet alors de consulter les inscriptions et de gérer les accès. Les accès de test peuvent être accordés manuellement par l'administrateur. Les paiements restent désactivés jusqu'à leur intégration future.

## Accès aux cours

Les leçons et évaluations sont protégées par Row Level Security et visibles uniquement par un compte connecté ayant une inscription au statut `active` dans le domaine concerné. Les paiements sont volontairement hors service dans cette version.

## Vérification locale

```bash
npm install
npm run build
npm run dev
```

## État et étapes avant ouverture commerciale

- La base Supabase contient actuellement 6 domaines, 96 leçons et 42 évaluations ; les fonctions `haify-tutor` et `haify-payment` sont déployées.
- Créer le compte propriétaire HAIFY, puis ajouter son UUID à `public.admin_users` via SQL Editor.
- Connecter l'hébergement Vercel, configurer les variables `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`, puis publier le site.
- Configurer les URL de redirection Supabase Auth avec le domaine public final.
- Tester l'inscription, les 6 domaines, les leçons, les évaluations, le tuteur IA et les paiements Sandbox MVola/Airtel Money avant toute mise en production.
