# HAIFY — Plateforme d’apprentissage

HAIFY est une plateforme éducative en français organisée en six parcours de six mois, au tarif prévu de 3 USD par mois et par domaine.

## Contenu pédagogique intégré

- **96 leçons originales** : 16 leçons dans chacun des six domaines.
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

Les fichiers ont été ajoutés au dépôt GitHub, mais les migrations et la fonction ne sont pas automatiquement déployées sur le projet Supabase.

1. Exécuter le SQL de `supabase/migrations/202612120001_initial_haify_schema.sql` dans le [SQL Editor HAIFY](https://supabase.com/dashboard/project/epxsluzidikbarkccsop/sql/new).
2. Exécuter ensuite `supabase/migrations/202612120002_learning_ai_assessments.sql`.
3. Exécuter enfin `supabase/seed/202612120002_haify_curriculum.sql` pour insérer les 96 leçons et les 42 évaluations.
4. Déployer le dossier `supabase/functions/haify-tutor` comme fonction Edge Supabase nommée `haify-tutor`.
5. Définir les secrets côté Supabase : `OPENAI_API_KEY`, `OPENAI_MODEL` (facultatif, valeur par défaut `gpt-6.3-astra`) et `SUPABASE_SERVICE_ROLE_KEY`. Ne jamais placer ces valeurs dans le frontend, GitHub ou une variable `VITE_*`.
6. Vérifier que les variables système `SUPABASE_URL` et `SUPABASE_ANON_KEY` sont disponibles pour la fonction.
7. Activer le fournisseur Email dans Authentication → Providers et configurer l'URL du site dans Authentication → URL Configuration.

L'API OpenAI utilise l'endpoint Responses API documenté ici : https://developers.openai.com/api/reference/resources/responses/methods/create

La clé OpenAI doit être créée et gérée par le responsable adulte du projet, avec un budget et des limites d'utilisation appropriés. Ne pas envoyer la clé dans le chat ni la committer dans le dépôt.

## Accès aux cours

Les leçons et évaluations sont protégées par Row Level Security et visibles uniquement par un compte connecté ayant une inscription au statut `active` dans le domaine concerné. Le paiement en ligne n'étant pas encore connecté, aucune inscription payante ne peut être activée automatiquement pour le moment.

## Vérification locale

```bash
npm install
npm run build
npm run dev
```

## Encore à finaliser avant ouverture commerciale

- Exécuter les deux migrations et le seed dans Supabase.
- Déployer la fonction Edge et renseigner les secrets serveur.
- Connecter le prestataire de paiement et n'activer les inscriptions qu'après confirmation serveur.
- Tester les parcours avec un compte de test activé.
- Compléter la politique de publication et les procédures de support.
