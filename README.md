# HAIFY — Prototype complet de la plateforme éducative

Ce dépôt contient le prototype interactif de HAIFY, conçu pour être examiné avant toute publication publique.

## Aperçu du prototype
- Site responsive (mobile et ordinateur), interface française.
- Accueil, catalogue de 6 domaines et programme de 16 leçons par domaine (96 entrées de programme).
- Fiche de domaine, navigation entre leçons, objectifs, support pédagogique, exercice et correction indicative.
- Écran d'évaluation finale en démonstration.
- Espace apprenant, inscription/connexion en maquette.
- Écran de paiement de démonstration avec MVola, Orange Money, Airtel Money et carte.
- Maquette d'administration et indicateurs.
- Prix affiché : 3 USD par mois et par domaine ; parcours de 6 mois.

## Lancer le prototype
```bash
npm install
npm run dev
```
Puis ouvrir l'adresse locale indiquée par Vite.

## Important : limites actuelles
Ce prototype est une interface de démonstration. Il n'est pas encore un service prêt à recevoir des clients :
- aucun compte n'est créé et aucune donnée n'est sauvegardée ;
- aucun paiement réel n'est lancé ; Papi n'est pas encore connecté ;
- les contenus pédagogiques sont des bases de démonstration, pas les 96 cours complets ;
- le tuteur IA et la correction automatique ne sont pas connectés ;
- il manque un backend sécurisé, une base de données, les règles d'accès, les webhooks de paiement, la protection des données, les tests et la validation juridique/opérationnelle.

Les clés API de paiement et d'IA ne doivent jamais être placées dans le code du navigateur. Elles devront être conservées côté serveur.

## Branche de revue
`prototype/haify-complet` — la branche `main` n'est pas modifiée par ce prototype.
