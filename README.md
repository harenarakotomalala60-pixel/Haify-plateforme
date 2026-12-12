# HAIFY — prototype pédagogique et fonctionnel

Branche de revue : `prototype/haify-complet`. La branche `main` reste inchangée. Le site n'est pas publié et aucun paiement réel n'est activé.

## Fonctionnalités présentes dans le prototype
- 6 domaines, 16 leçons chacun : 96 leçons.
- Chaque leçon contient objectifs, support, exemple, exercice et corrigé indicatif.
- 6 examens finaux, barème sur 100 et critères de correction.
- Authentification Supabase : inscription, connexion, déconnexion et réinitialisation du mot de passe.
- Profil apprenant créé automatiquement après inscription.
- Progression par leçon et historique des exercices enregistrés dans Supabase.
- Tuteur IA et correction IA des exercices et examens via des fonctions serveur.
- Notes d'examen enregistrées côté serveur ; seuil indicatif de réussite : 70/100.
- Attestation numérique HAIFY en cas de réussite. Elle ne constitue pas un diplôme officiel.
- Espace apprenant avec progression, résultats et accès aux domaines.
- Tableau d'administration avec apprenants, résultats et activation/suspension manuelle des accès.
- Quota IA commun de 30 requêtes par compte et par jour, appliqué par Supabase.
- Politiques Row Level Security pour limiter l'accès aux données de chaque apprenant.

## Configuration obligatoire

### 1. Supabase
1. Créer un projet Supabase.
2. Pour un projet neuf, exécuter une fois `supabase/schema.sql` dans SQL Editor.
3. Si l'ancien schéma HAIFY a déjà été appliqué, exécuter `supabase/migrations/202612120001_learning_admin_ai.sql` après celui-ci.
4. Dans Authentication > URL Configuration, définir l'URL du site et les URL de redirection de développement/production.
5. Régler la confirmation d'e-mail selon la politique de lancement souhaitée.

### 2. Variables d'environnement
Variables navigateur : `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
Variables serveur uniquement : `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `OPENAI_API_KEY`.

Ne jamais placer une clé privée ou service-role dans une variable `VITE_*`, dans GitHub ou dans le navigateur. La clé service-role est uniquement utilisée par l'API de correction côté serveur pour empêcher la falsification des notes.

### 3. Administrateur HAIFY
1. Créer d'abord un compte normal depuis l'inscription HAIFY.
2. Dans Supabase Authentication > Users, récupérer l'UUID du compte propriétaire.
3. Exécuter dans SQL Editor, en remplaçant l'UUID :
```sql
update public.profiles
set role = 'admin'
where id = 'UUID_DU_COMPTE_ADMIN';
``
Ne promouvoir que le compte du responsable autorisé. L'inscription publique ne permet jamais de choisir le rôle administrateur.

### 4. Hébergement
Déployer sur Vercel ou un hébergeur compatible avec Vite et les fonctions Node serverless du dossier `api/`. Configurer les variables d'environnement et les URL de redirection Supabase. Lancer `npm install` puis `npm run build`.

## Fonctionnement de la correction IA
Les routes `/api/tutor` et `/api/grade` vérifient le jeton Supabase côté serveur avant d'appeler OpenAI. La clé OpenAI reste côté serveur. Le quota est de 30 appels IA par utilisateur et par jour. Les notes sont calculées et enregistrées par le serveur, pas par le navigateur.

Les corrections IA sont des appréciations pédagogiques automatisées : elles doivent être testées sur des réponses variées et relues avant de servir à une certification formelle.

## À valider avant ouverture publique
- Renseigner les variables Supabase/OpenAI et appliquer le schéma ou la migration.
- Promouvoir le compte administrateur propriétaire.
- Tester inscription, e-mails, connexion, récupération du mot de passe et déconnexion.
- Tester progression, exercices, examens et droits administrateur avec plusieurs comptes.
- Vérifier coûts OpenAI, quotas, sauvegardes, suppression/export des données et sécurité.
- Faire relire les contenus pédagogiques et les critères de correction.
- Préparer politique de confidentialité, conditions d'utilisation et procédure de support, avec des règles adaptées aux apprenants mineurs.
- Choisir et intégrer ultérieurement un prestataire de paiement. Papi n'est pas intégré et aucun paiement ne peut être effectué.

## Démarrage local
```bash
npm install
npm run dev
``
