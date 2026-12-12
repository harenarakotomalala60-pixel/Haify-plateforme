# HAIFY — Prototype de plateforme éducative

Branche de travail : `prototype/haify-complet`. La branche `main` reste inchangée et aucune publication publique n'a été effectuée.

## Fonctionnalités visibles
- Interface responsive en français.
- 6 domaines, 16 entrées de programme par domaine (96 leçons prévues).
- Parcours de 6 mois par domaine, à 3 USD/mois/domaine.
- Navigation des leçons, objectifs, support, exercice et correction indicative.
- Aperçu de l'évaluation finale, espace apprenant, inscription/connexion et administration en mode démonstration.

## Fondation technique ajoutée
- `supabase/schema.sql` : tables profils, progression, soumissions et accès aux domaines.
- Politiques Row Level Security pour cloisonner les données.
- `api/tutor.js` : fonction serveur d'exemple qui vérifie la session Supabase avant d'appeler OpenAI.
- `.env.example` : variables d'environnement nécessaires.
- `DEPLOIEMENT.md` : étapes de configuration et de mise en service.

## Paiement
Aucun prestataire de paiement n'est intégré. Aucun paiement réel n'est accepté et aucun parcours de redirection n'est activé.

## Limites à régler avant lancement
- Les 96 intitulés de leçons existent, mais les supports pédagogiques complets et vérifiés restent à rédiger.
- L'authentification, la sauvegarde de progression et l'administration doivent encore être raccordées à Supabase dans l'interface.
- La fonction IA nécessite une clé API côté serveur, des quotas et des tests.
- Le build et les tests doivent être exécutés après installation des dépendances.
- Il faut ajouter les documents légaux, les procédures de confidentialité/suppression des données et les règles adaptées aux apprenants mineurs.

## Démarrage local
```bash
npm install
npm run dev
``

Ne jamais exposer de clé privée ou de clé service-role dans le navigateur. Voir `DEPLOIEMENT.md` avant toute configuration.
