# HAIFY — Plateforme d’apprentissage

HAIFY est une plateforme éducative conçue pour aider chacun à développer ses compétences et son autonomie.

## Fonctionnalités présentes dans le dépôt

- Interface responsive en français.
- Six domaines de formation, avec un parcours prévu sur six mois.
- Connexion et création de compte par e-mail et mot de passe avec Supabase Auth.
- Profil membre créé automatiquement à l’inscription.
- Demande d’inscription à un domaine enregistrée dans Supabase.
- Espace membre affichant les demandes et leur statut.
- Base de données initiale pour les domaines, les leçons, les inscriptions et la progression.
- Politiques Row Level Security (RLS) pour isoler les données personnelles.

## Tarification

Le prix prévu est de **3 USD par mois et par domaine**. Le paiement en ligne n'est pas encore intégré : aucune somme n'est débitée et les demandes restent au statut `pending_payment`.

## Technologies

- React 18
- Vite 6
- Supabase JS v2

## Configuration

Le client Supabase est préconfiguré pour le projet HAIFY. Pour un autre environnement, définir les variables suivantes dans le fichier `.env` local ou dans les paramètres de l'hébergeur :

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

La clé Publishable est destinée à être utilisée dans le navigateur. Ne jamais placer une clé `service_role` ou une clé `secret` dans le frontend, dans Git ou dans les variables `VITE_*`.

## Initialiser la base de données Supabase

1. Ouvrir le [SQL Editor du projet HAIFY](https://supabase.com/dashboard/project/epxsluzidikbarkccsop/sql/new).
2. Ouvrir le fichier `supabase/migrations/202612120001_initial_haify_schema.sql` dans ce dépôt.
3. Copier tout son contenu dans une nouvelle requête SQL et cliquer sur **Run**.
4. Dans Supabase, ouvrir Authentication → URL Configuration et définir l'URL du site déployé ainsi que les URL de redirection autorisées.
5. Dans Authentication → Providers, vérifier que le fournisseur Email est activé.

La migration crée les tables et leurs politiques RLS. Elle ne crée pas de contenu de cours : les leçons doivent être ajoutées avant de proposer un parcours pédagogique complet.

## Développement local

```bash
npm install
npm run dev
```

Production : `npm run build`.

## Éléments qui nécessitent encore une activation externe

- Exécuter la migration SQL dans le projet Supabase.
- Déployer le site et configurer les URL de redirection e-mail.
- Ajouter et valider les contenus pédagogiques, exercices et examens.
- Connecter un prestataire de paiement et mettre à jour les inscriptions uniquement après confirmation serveur du paiement.
- Ajouter une interface d'administration sécurisée pour publier les leçons.

Aucun paiement n'est collecté par la version actuelle.
