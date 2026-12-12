# HAIFY — Prototype pédagogique

Branche de revue : `prototype/haify-complet`. La branche `main` reste inchangée. Aucune publication publique ni aucun paiement réel n'est activé.

## Programme pédagogique rédigé
- 6 domaines : informatique, mathématiques, entrepreneuriat, langues (anglais), sciences et développement personnel.
- 16 leçons par domaine, soit 96 leçons.
- Chaque leçon comprend objectifs, support de cours, exemple expliqué, exercice et corrigé indicatif.
- Un examen final par domaine, avec 7 questions, barème total de 100 points et corrigés/critères attendus.
- Les contenus sont accessibles depuis les pages de leçons et d'évaluation de l'interface.

Les contenus constituent une première version pédagogique complète à relire et à faire valider par des enseignants compétents avant usage certifiant. Les examens de langues comprennent aussi des activités orales/écoute qui nécessitent un support audio ou une évaluation humaine pour être notées correctement.

## Fondation technique
- Schéma Supabase initial : profils, progression, soumissions et accès aux domaines.
- Politiques Row Level Security.
- Exemple de fonction serveur pour le tuteur IA, avec authentification Supabase.
- Variables d'environnement documentées dans `.env.example`.

## À terminer avant une ouverture réelle
- Relier les formulaires d'inscription/connexion et la progression à Supabase.
- Configurer et tester le tuteur IA, les quotas et les coûts.
- Construire une administration opérationnelle.
- Tester l'ensemble (build, tests fonctionnels, sécurité, mobile et accessibilité).
- Préparer confidentialité, conditions d'utilisation, gestion des comptes et règles adaptées aux apprenants mineurs.

## Paiements
Aucun prestataire de paiement n'est intégré. Aucun paiement ni prélèvement n'est possible dans ce prototype.

## Lancer localement
```bash
npm install
npm run dev
``
Voir `DEPLOIEMENT.md` pour les étapes de configuration. Ne jamais exposer de clé privée dans le navigateur.
