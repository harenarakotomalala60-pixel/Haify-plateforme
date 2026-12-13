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
- répond aux questions à partir du contenu de la leçon ouverte ;
- explique les erreurs et donne des exemples ;
- corrige les évaluations mensuelles et finales en se référant au contenu des cours ;
- enregistre les notes des examens ;
- limite l'usage à 30 demandes par apprenant et par jour ;
- conserve la clé OpenAI côté serveur, jamais dans le navigateur.

L'IA n'invente pas de contenu pédagogique volontairement : elle doit signaler les limites des références disponibles. Le certificat éventuel HAIFY est une attestation privée de suivi et non un diplôme officiel.

## Technologies

React 18, Vite 6, Supabase JS v2, Supabase Auth, Postgres/RLS, Supabase Edge Functions et OpenAI Responses API.

## Déploiement requis dans Supabase

Les fichiers sont dans GitHub, mais le schéma et la fonction Edge doivent être déployés dans Supabase. Pour réduire les manipulations SQL, un seul script regroupe le schéma, les règles de sécurité, les évaluations, l'espace administrateur et les 96 leçons avec leurs 42 évaluations.

1. Ouvrir le [SQL Editor HAIFY](https://supabase.com/dashboard/project/epxsluzidikbarkccsop/sql/new).
2. Ouvrir le fichier `supabase/install_haify.sql` dans GitHub, copier tout son contenu, le coller dans SQL Editor et exécuter une seule fois.
3. Déployer le dossier `supabase/functions/haify-tutor` comme fonction Edge Supabase nommée `haify-tutor`.
4. Définir les secrets côté Supabase : `OPENAI_API_KEY`, `OPENAI_MODEL` (facultatif, valeur par défaut `gpt-6-luna`, plus économique pour le tutorat régulier) et `SUPABASE_SERVICE_ROLE_KEY`. Ne jamais placer ces valeurs dans le frontend, GitHub ou une variable `VITE_*`.
5. Vérifier que les variables système `SUPABASE_URL` et `SUPABASE_ANON_KEY` sont disponibles pour la fonction.
6. Activer le fournisseur Email dans Authentication → Providers et configurer l'URL du site dans Authentication → URL Configuration.

L'API OpenAI utilise l'endpoint Responses API documenté ici : https://developers.openai.com/api/reference/resources/responses/methods/create

La clé OpenAI doit être créée et gérée par le responsable adulte du projet, avec un budget et des limites d'utilisation appropriés. Ne pas envoyer la clé dans le chat ni la committer dans le dépôt.

## Première activation de l'administrateur

Après avoir créé ton compte HAIFY, ouvre SQL Editor et exécute la requête suivante en remplaçant l'adresse par celle de ton compte :

```sql
insert into public.admin_users(user_id)
select id from auth.users where email = 'TON-EMAIL@EXEMPLE.COM'
on conflict (user_id) do nothing;
```

Reconnecte-toi : le menu Administration permet alors de consulter les inscriptions et de gérer les accès. En production, l'accès payant est activé automatiquement uniquement après réception d'une notification Papi authentifiée.

## Accès aux cours

Les leçons et évaluations sont protégées par Row Level Security et visibles uniquement par un compte connecté ayant une inscription au statut `active` dans le domaine concerné. Le backend Papi prend en charge MVola et Airtel Money, convertit les 3 USD en MGA au taux de change courant et active l'inscription après validation cryptographique de la notification de paiement.

## Vérification locale

```bash
npm install
npm run build
npm run dev
```

## État et étapes avant ouverture commerciale

- La base Supabase contient actuellement 6 domaines, 96 leçons et 42 évaluations ; les fonctions `haify-tutor` et `haify-payment` sont déployées.
- Créer l'application HAIFY dans Papi, activer MVola et Airtel Money en mode Sandbox, puis enregistrer `PAPI_API_KEY` et `PAPI_WEBHOOK_SECRET` dans Supabase → Edge Functions → Secrets. Ne jamais transmettre ces valeurs dans le chat ou les placer dans GitHub.
- Vérifier `OPENAI_API_KEY` et définir `OPENAI_MODEL=gpt-6-luna` dans les secrets Supabase.
- Créer le compte propriétaire HAIFY, puis ajouter son UUID à `public.admin_users` via SQL Editor.
- Connecter l'hébergement Vercel, configurer les variables `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`, puis publier le site.
- Configurer les URL de redirection Supabase Auth avec le domaine public final.
- Tester l'inscription, les 6 domaines, les leçons, les évaluations, le tuteur IA et les paiements Sandbox MVola/Airtel Money avant toute mise en production.
