// HAIFY curriculum: 96 original lessons across six domains.
// Each lesson includes objectives, course notes, an explained example,
// a practical exercise, a worked correction and a knowledge check.
export const curriculum = {
  "version": 1,
  "language": "fr",
  "duration_months": 6,
  "domains": [
    {
      "slug": "informatique",
      "title": "Informatique",
      "month_names": [
        "Découvrir l’environnement numérique",
        "Comprendre le web et les données",
        "Penser comme un programmeur",
        "Construire des applications simples",
        "Créer et organiser un projet numérique",
        "Sécurité, autonomie et projet final"
      ],
      "lessons": 16
    },
    {
      "slug": "mathematiques",
      "title": "Mathématiques",
      "month_names": [
        "Calcul et nombres",
        "Algèbre et équations",
        "Fonctions et représentations",
        "Géométrie et mesures",
        "Statistiques et probabilités",
        "Raisonnement et résolution de problèmes"
      ],
      "lessons": 16
    },
    {
      "slug": "entrepreneuriat",
      "title": "Entrepreneuriat",
      "month_names": [
        "Observer un besoin et trouver une idée",
        "Valider le marché et les clients",
        "Construire une offre et un modèle économique",
        "Organiser les opérations et les finances",
        "Communiquer et vendre avec éthique",
        "Piloter et développer un projet"
      ],
      "lessons": 17
    },
    {
      "slug": "langues",
      "title": "Langues",
      "month_names": [
        "Se présenter et prononcer les sons",
        "Construire des phrases simples",
        "Parler du quotidien et du passé",
        "Exprimer projets et opinions",
        "Comprendre des textes et conversations",
        "Communiquer avec autonomie"
      ],
      "lessons": 16
    },
    {
      "slug": "sciences",
      "title": "Sciences",
      "month_names": [
        "Observer et mesurer",
        "Matière et transformations",
        "Énergie et mouvement",
        "Le vivant et l’environnement",
        "Terre, climat et ressources",
        "Démarche scientifique et applications"
      ],
      "lessons": 16
    },
    {
      "slug": "developpement-personnel",
      "title": "Développement personnel",
      "month_names": [
        "Se connaître et fixer un cap",
        "S’organiser et apprendre efficacement",
        "Communiquer et coopérer",
        "Gérer les difficultés et les émotions",
        "Prendre des décisions responsables",
        "Construire son autonomie et son projet"
      ],
      "lessons": 16
    }
  ],
  "lessons": [
    {
      "domain_slug": "informatique",
      "title": "Comprendre un ordinateur",
      "position": 1,
      "month_number": 1,
      "summary": "Identifier les composants et distinguer matériel et logiciel.",
      "objectives": [
        "Identifier les composants et distinguer matériel et logiciel."
      ],
      "content_md": "## Objectifs\nIdentifier les composants et distinguer matériel et logiciel.\n\n## Cours\nUn ordinateur reçoit des données, les traite, les stocke et restitue un résultat. Le processeur exécute les instructions ; la mémoire vive conserve temporairement les données en cours ; le stockage garde les fichiers même après l’arrêt.\n\n## Exemple expliqué\nLorsqu’on rédige un document, le processeur traite les actions, la RAM garde le document ouvert et le SSD enregistre le fichier.\n\n## Exercice pratique\nClasse cinq éléments de ton environnement en matériel ou logiciel et explique le rôle de deux composants.\n\n## Corrigé détaillé\nClavier et écran : matériel ; système d’exploitation et navigateur : logiciels. Le processeur exécute les instructions, la RAM sert au travail temporaire et le SSD conserve les données.\n\n## Vérification des acquis\n**Question :** Quel composant conserve les fichiers après l’arrêt ?\n\n**Réponse attendue :** Le stockage (SSD ou disque dur).",
      "example": "Lorsqu’on rédige un document, le processeur traite les actions, la RAM garde le document ouvert et le SSD enregistre le fichier.",
      "exercise": "Classe cinq éléments de ton environnement en matériel ou logiciel et explique le rôle de deux composants.",
      "correction": "Clavier et écran : matériel ; système d’exploitation et navigateur : logiciels. Le processeur exécute les instructions, la RAM sert au travail temporaire et le SSD conserve les données.",
      "quiz_question": "Quel composant conserve les fichiers après l’arrêt ?",
      "quiz_answer": "Le stockage (SSD ou disque dur)."
    },
    {
      "domain_slug": "informatique",
      "title": "Utiliser un système d’exploitation",
      "position": 2,
      "month_number": 1,
      "summary": "Organiser les fichiers, fenêtres, applications et paramètres.",
      "objectives": [
        "Organiser les fichiers, fenêtres, applications et paramètres."
      ],
      "content_md": "## Objectifs\nOrganiser les fichiers, fenêtres, applications et paramètres.\n\n## Cours\nLe système d’exploitation coordonne le matériel et les applications. Un fichier contient des données ; un dossier regroupe des fichiers. Une extension indique souvent le format, par exemple .pdf ou .jpg.\n\n## Exemple expliqué\nCréer un dossier « Études », puis des sous-dossiers « Maths » et « Informatique » permet de retrouver les documents.\n\n## Exercice pratique\nPropose une arborescence de dossiers pour ranger cours, devoirs et images.\n\n## Corrigé détaillé\nUne organisation possible : Études/Cours/Maths, Études/Cours/Informatique, Études/Devoirs et Études/Images. Les noms doivent être explicites et cohérents.\n\n## Vérification des acquis\n**Question :** À quoi sert principalement un dossier ?\n\n**Réponse attendue :** À regrouper et organiser des fichiers.",
      "example": "Créer un dossier « Études », puis des sous-dossiers « Maths » et « Informatique » permet de retrouver les documents.",
      "exercise": "Propose une arborescence de dossiers pour ranger cours, devoirs et images.",
      "correction": "Une organisation possible : Études/Cours/Maths, Études/Cours/Informatique, Études/Devoirs et Études/Images. Les noms doivent être explicites et cohérents.",
      "quiz_question": "À quoi sert principalement un dossier ?",
      "quiz_answer": "À regrouper et organiser des fichiers."
    },
    {
      "domain_slug": "informatique",
      "title": "Gérer les fichiers et formats",
      "position": 3,
      "month_number": 1,
      "summary": "Choisir un format adapté et éviter les pertes de données.",
      "objectives": [
        "Choisir un format adapté et éviter les pertes de données."
      ],
      "content_md": "## Objectifs\nChoisir un format adapté et éviter les pertes de données.\n\n## Cours\nLes formats définissent comment les informations sont encodées. PDF conserve généralement la mise en page ; DOCX est modifiable ; CSV stocke des données tabulaires ; PNG convient aux images avec transparence. Une sauvegarde est une copie indépendante.\n\n## Exemple expliqué\nPour transmettre un rapport final, le PDF évite que la mise en page change facilement ; le fichier DOCX reste utile pour les corrections.\n\n## Exercice pratique\nChoisis un format pour un rapport final, un tableau de données et une image transparente.\n\n## Corrigé détaillé\nRapport final : PDF ; données tabulaires : CSV ou XLSX ; image transparente : PNG. Le choix dépend de l’usage et des logiciels disponibles.\n\n## Vérification des acquis\n**Question :** Quel format est pratique pour échanger un document dont la mise en page doit rester stable ?\n\n**Réponse attendue :** PDF.",
      "example": "Pour transmettre un rapport final, le PDF évite que la mise en page change facilement ; le fichier DOCX reste utile pour les corrections.",
      "exercise": "Choisis un format pour un rapport final, un tableau de données et une image transparente.",
      "correction": "Rapport final : PDF ; données tabulaires : CSV ou XLSX ; image transparente : PNG. Le choix dépend de l’usage et des logiciels disponibles.",
      "quiz_question": "Quel format est pratique pour échanger un document dont la mise en page doit rester stable ?",
      "quiz_answer": "PDF."
    },
    {
      "domain_slug": "informatique",
      "title": "Naviguer sur Internet avec méthode",
      "position": 4,
      "month_number": 2,
      "summary": "Comprendre navigateur, moteur de recherche, URL et sources.",
      "objectives": [
        "Comprendre navigateur, moteur de recherche, URL et sources."
      ],
      "content_md": "## Objectifs\nComprendre navigateur, moteur de recherche, URL et sources.\n\n## Cours\nLe navigateur affiche les pages web. Le moteur de recherche indexe des pages et propose des résultats. Une URL identifie une ressource. Pour évaluer une information, vérifie l’auteur, la date, les preuves et la corroboration par d’autres sources fiables.\n\n## Exemple expliqué\nUne page institutionnelle datée et signée est souvent plus vérifiable qu’une publication anonyme sans références.\n\n## Exercice pratique\nTrouve un sujet d’actualité et rédige trois critères pour vérifier une page qui en parle.\n\n## Corrigé détaillé\nVérifier l’identité de l’auteur ou de l’organisme, la date de publication et les preuves citées ; comparer ensuite avec au moins une source indépendante.\n\n## Vérification des acquis\n**Question :** Quel élément aide à savoir qui est responsable d’une information ?\n\n**Réponse attendue :** L’auteur ou l’organisme éditeur clairement identifié.",
      "example": "Une page institutionnelle datée et signée est souvent plus vérifiable qu’une publication anonyme sans références.",
      "exercise": "Trouve un sujet d’actualité et rédige trois critères pour vérifier une page qui en parle.",
      "correction": "Vérifier l’identité de l’auteur ou de l’organisme, la date de publication et les preuves citées ; comparer ensuite avec au moins une source indépendante.",
      "quiz_question": "Quel élément aide à savoir qui est responsable d’une information ?",
      "quiz_answer": "L’auteur ou l’organisme éditeur clairement identifié."
    },
    {
      "domain_slug": "informatique",
      "title": "Comprendre le réseau et Internet",
      "position": 5,
      "month_number": 2,
      "summary": "Distinguer réseau local, routeur, adresse IP et Internet.",
      "objectives": [
        "Distinguer réseau local, routeur, adresse IP et Internet."
      ],
      "content_md": "## Objectifs\nDistinguer réseau local, routeur, adresse IP et Internet.\n\n## Cours\nUn réseau relie des appareils pour échanger des données. Le routeur dirige les paquets entre réseaux. Une adresse IP identifie une interface sur un réseau. Internet est un ensemble mondial de réseaux interconnectés.\n\n## Exemple expliqué\nÀ la maison, le téléphone et l’ordinateur rejoignent le routeur Wi-Fi, qui les relie au fournisseur d’accès.\n\n## Exercice pratique\nExplique le trajet général d’une requête lorsque tu ouvres un site web.\n\n## Corrigé détaillé\nL’appareil envoie une requête via le réseau local et le routeur ; elle traverse le fournisseur d’accès et Internet jusqu’au serveur, qui renvoie une réponse.\n\n## Vérification des acquis\n**Question :** Quel appareil dirige les données entre le réseau local et d’autres réseaux ?\n\n**Réponse attendue :** Le routeur.",
      "example": "À la maison, le téléphone et l’ordinateur rejoignent le routeur Wi-Fi, qui les relie au fournisseur d’accès.",
      "exercise": "Explique le trajet général d’une requête lorsque tu ouvres un site web.",
      "correction": "L’appareil envoie une requête via le réseau local et le routeur ; elle traverse le fournisseur d’accès et Internet jusqu’au serveur, qui renvoie une réponse.",
      "quiz_question": "Quel appareil dirige les données entre le réseau local et d’autres réseaux ?",
      "quiz_answer": "Le routeur."
    },
    {
      "domain_slug": "informatique",
      "title": "Découvrir le fonctionnement du Web",
      "position": 6,
      "month_number": 2,
      "summary": "Comprendre client, serveur, requête et réponse HTTP.",
      "objectives": [
        "Comprendre client, serveur, requête et réponse HTTP."
      ],
      "content_md": "## Objectifs\nComprendre client, serveur, requête et réponse HTTP.\n\n## Cours\nLe navigateur joue le rôle de client. Il envoie une requête à un serveur ; le serveur traite la demande et renvoie une réponse, souvent composée de HTML, CSS, JavaScript et de données.\n\n## Exemple expliqué\nQuand tu ouvres une page, le navigateur demande les ressources nécessaires et les assemble pour afficher l’interface.\n\n## Exercice pratique\nDessine en mots les étapes entre la saisie d’une adresse web et l’affichage d’une page.\n\n## Corrigé détaillé\nLe navigateur résout le nom de domaine, contacte le serveur, envoie une requête, reçoit les ressources puis les interprète pour afficher la page.\n\n## Vérification des acquis\n**Question :** Quel est le rôle du serveur web ?\n\n**Réponse attendue :** Recevoir les requêtes et renvoyer les ressources ou données demandées.",
      "example": "Quand tu ouvres une page, le navigateur demande les ressources nécessaires et les assemble pour afficher l’interface.",
      "exercise": "Dessine en mots les étapes entre la saisie d’une adresse web et l’affichage d’une page.",
      "correction": "Le navigateur résout le nom de domaine, contacte le serveur, envoie une requête, reçoit les ressources puis les interprète pour afficher la page.",
      "quiz_question": "Quel est le rôle du serveur web ?",
      "quiz_answer": "Recevoir les requêtes et renvoyer les ressources ou données demandées."
    },
    {
      "domain_slug": "informatique",
      "title": "Comprendre les données et les tableaux",
      "position": 7,
      "month_number": 3,
      "summary": "Structurer des données en lignes, colonnes et types.",
      "objectives": [
        "Structurer des données en lignes, colonnes et types."
      ],
      "content_md": "## Objectifs\nStructurer des données en lignes, colonnes et types.\n\n## Cours\nUne table organise des observations. Chaque ligne représente un enregistrement ; chaque colonne représente une variable. Les types (texte, nombre, date, booléen) évitent les confusions et facilitent les calculs.\n\n## Exemple expliqué\nDans une liste d’élèves, une ligne représente un élève et les colonnes peuvent être nom, classe et moyenne.\n\n## Exercice pratique\nCrée le schéma d’un tableau de suivi de dépenses avec quatre colonnes adaptées.\n\n## Corrigé détaillé\nDate, catégorie, description, montant. Chaque dépense occupe une ligne et le montant doit être numérique pour permettre une somme.\n\n## Vérification des acquis\n**Question :** Dans un tableau, que représente généralement une ligne ?\n\n**Réponse attendue :** Un enregistrement ou une observation.",
      "example": "Dans une liste d’élèves, une ligne représente un élève et les colonnes peuvent être nom, classe et moyenne.",
      "exercise": "Crée le schéma d’un tableau de suivi de dépenses avec quatre colonnes adaptées.",
      "correction": "Date, catégorie, description, montant. Chaque dépense occupe une ligne et le montant doit être numérique pour permettre une somme.",
      "quiz_question": "Dans un tableau, que représente généralement une ligne ?",
      "quiz_answer": "Un enregistrement ou une observation."
    },
    {
      "domain_slug": "informatique",
      "title": "Premiers pas en algorithmique",
      "position": 8,
      "month_number": 3,
      "summary": "Décrire une solution en étapes ordonnées et finies.",
      "objectives": [
        "Décrire une solution en étapes ordonnées et finies."
      ],
      "content_md": "## Objectifs\nDécrire une solution en étapes ordonnées et finies.\n\n## Cours\nUn algorithme est une suite finie d’instructions non ambiguës qui transforme des données d’entrée en résultat. Il doit être compréhensible, correct et terminer.\n\n## Exemple expliqué\nPour calculer une moyenne : lire les notes, les additionner, diviser par le nombre de notes, afficher le résultat.\n\n## Exercice pratique\nÉcris les étapes d’un algorithme qui calcule le périmètre d’un rectangle.\n\n## Corrigé détaillé\nLire longueur L et largeur l ; calculer P = 2 × (L + l) ; afficher P. Les entrées doivent être des nombres.\n\n## Vérification des acquis\n**Question :** Quelle propriété signifie qu’un algorithme doit finir ?\n\n**Réponse attendue :** La terminaison.",
      "example": "Pour calculer une moyenne : lire les notes, les additionner, diviser par le nombre de notes, afficher le résultat.",
      "exercise": "Écris les étapes d’un algorithme qui calcule le périmètre d’un rectangle.",
      "correction": "Lire longueur L et largeur l ; calculer P = 2 × (L + l) ; afficher P. Les entrées doivent être des nombres.",
      "quiz_question": "Quelle propriété signifie qu’un algorithme doit finir ?",
      "quiz_answer": "La terminaison."
    },
    {
      "domain_slug": "informatique",
      "title": "Variables et types de données",
      "position": 9,
      "month_number": 3,
      "summary": "Stocker et manipuler des valeurs avec des variables.",
      "objectives": [
        "Stocker et manipuler des valeurs avec des variables."
      ],
      "content_md": "## Objectifs\nStocker et manipuler des valeurs avec des variables.\n\n## Cours\nUne variable associe un nom à une valeur. Un type précise les opérations possibles : entier, réel, chaîne de caractères ou booléen. Choisir un type cohérent limite les erreurs.\n\n## Exemple expliqué\nprix = 12.5 stocke un réel ; quantite = 3 stocke un entier ; total = prix × quantite.\n\n## Exercice pratique\nDéclare les variables nécessaires pour mémoriser le nom d’un produit, son prix et sa quantité.\n\n## Corrigé détaillé\nnom : chaîne ; prix : réel ; quantité : entier ; total : réel calculé par prix × quantité.\n\n## Vérification des acquis\n**Question :** Quel type convient à une valeur vrai/faux ?\n\n**Réponse attendue :** Le type booléen.",
      "example": "prix = 12.5 stocke un réel ; quantite = 3 stocke un entier ; total = prix × quantite.",
      "exercise": "Déclare les variables nécessaires pour mémoriser le nom d’un produit, son prix et sa quantité.",
      "correction": "nom : chaîne ; prix : réel ; quantité : entier ; total : réel calculé par prix × quantité.",
      "quiz_question": "Quel type convient à une valeur vrai/faux ?",
      "quiz_answer": "Le type booléen."
    },
    {
      "domain_slug": "informatique",
      "title": "Conditions et décisions",
      "position": 10,
      "month_number": 4,
      "summary": "Utiliser si, sinon et des conditions logiques.",
      "objectives": [
        "Utiliser si, sinon et des conditions logiques."
      ],
      "content_md": "## Objectifs\nUtiliser si, sinon et des conditions logiques.\n\n## Cours\nUne condition est une expression évaluée à vrai ou faux. Une structure conditionnelle choisit une branche selon le résultat. ET, OU et NON combinent des conditions.\n\n## Exemple expliqué\nSi la moyenne est supérieure ou égale à 10, afficher « admis » ; sinon afficher « à renforcer ».\n\n## Exercice pratique\nÉcris la logique qui affiche « majeur » si l’âge est au moins 18, sinon « mineur ».\n\n## Corrigé détaillé\nSi age >= 18 alors afficher « majeur », sinon afficher « mineur ». La comparaison produit un booléen.\n\n## Vérification des acquis\n**Question :** Quel est le résultat de 7 >= 10 ?\n\n**Réponse attendue :** Faux.",
      "example": "Si la moyenne est supérieure ou égale à 10, afficher « admis » ; sinon afficher « à renforcer ».",
      "exercise": "Écris la logique qui affiche « majeur » si l’âge est au moins 18, sinon « mineur ».",
      "correction": "Si age >= 18 alors afficher « majeur », sinon afficher « mineur ». La comparaison produit un booléen.",
      "quiz_question": "Quel est le résultat de 7 >= 10 ?",
      "quiz_answer": "Faux."
    },
    {
      "domain_slug": "informatique",
      "title": "Boucles et répétitions",
      "position": 11,
      "month_number": 4,
      "summary": "Répéter une instruction avec une boucle contrôlée.",
      "objectives": [
        "Répéter une instruction avec une boucle contrôlée."
      ],
      "content_md": "## Objectifs\nRépéter une instruction avec une boucle contrôlée.\n\n## Cours\nUne boucle répète un bloc. Une boucle pour convient quand le nombre d’itérations est connu ; tant que convient quand la répétition dépend d’une condition. Il faut garantir une progression vers l’arrêt.\n\n## Exemple expliqué\nPour afficher les nombres de 1 à 5, une boucle pour fait varier un compteur de 1 à 5.\n\n## Exercice pratique\nDécris une boucle qui additionne les nombres de 1 à 10.\n\n## Corrigé détaillé\nInitialiser somme à 0 ; pour i de 1 à 10, ajouter i à somme ; afficher somme. Le résultat est 55.\n\n## Vérification des acquis\n**Question :** Pourquoi une boucle tant que peut-elle devenir infinie ?\n\n**Réponse attendue :** Parce que sa condition peut rester vraie si les variables ne progressent pas.",
      "example": "Pour afficher les nombres de 1 à 5, une boucle pour fait varier un compteur de 1 à 5.",
      "exercise": "Décris une boucle qui additionne les nombres de 1 à 10.",
      "correction": "Initialiser somme à 0 ; pour i de 1 à 10, ajouter i à somme ; afficher somme. Le résultat est 55.",
      "quiz_question": "Pourquoi une boucle tant que peut-elle devenir infinie ?",
      "quiz_answer": "Parce que sa condition peut rester vraie si les variables ne progressent pas."
    },
    {
      "domain_slug": "informatique",
      "title": "Fonctions et décomposition",
      "position": 12,
      "month_number": 4,
      "summary": "Découper un programme en fonctions réutilisables.",
      "objectives": [
        "Découper un programme en fonctions réutilisables."
      ],
      "content_md": "## Objectifs\nDécouper un programme en fonctions réutilisables.\n\n## Cours\nUne fonction regroupe des instructions qui réalisent une tâche précise. Elle peut recevoir des paramètres et renvoyer une valeur. La décomposition facilite les tests et la maintenance.\n\n## Exemple expliqué\nUne fonction aireRectangle(longueur, largeur) renvoie longueur × largeur.\n\n## Exercice pratique\nPropose une fonction qui convertit des degrés Celsius en Fahrenheit.\n\n## Corrigé détaillé\nconvertirCelsius(c) renvoie (c × 9/5) + 32. Le paramètre c est l’entrée et le résultat est la valeur convertie.\n\n## Vérification des acquis\n**Question :** Quel est l’intérêt principal d’une fonction ?\n\n**Réponse attendue :** Réutiliser une tâche clairement définie et isoler sa logique.",
      "example": "Une fonction aireRectangle(longueur, largeur) renvoie longueur × largeur.",
      "exercise": "Propose une fonction qui convertit des degrés Celsius en Fahrenheit.",
      "correction": "convertirCelsius(c) renvoie (c × 9/5) + 32. Le paramètre c est l’entrée et le résultat est la valeur convertie.",
      "quiz_question": "Quel est l’intérêt principal d’une fonction ?",
      "quiz_answer": "Réutiliser une tâche clairement définie et isoler sa logique."
    },
    {
      "domain_slug": "informatique",
      "title": "Découvrir HTML et la structure d’une page",
      "position": 13,
      "month_number": 5,
      "summary": "Construire la structure sémantique d’une page web.",
      "objectives": [
        "Construire la structure sémantique d’une page web."
      ],
      "content_md": "## Objectifs\nConstruire la structure sémantique d’une page web.\n\n## Cours\nHTML décrit le contenu : titres, paragraphes, liens, images, listes et formulaires. Les balises sémantiques comme header, main et footer donnent du sens à la structure.\n\n## Exemple expliqué\nUne page de présentation peut contenir un h1, un paragraphe, une liste de services et un lien de contact.\n\n## Exercice pratique\nDécris la structure HTML d’une page qui présente une association.\n\n## Corrigé détaillé\nUn header avec le nom, un main avec h1 et paragraphes, une section activités, une liste de projets et un footer avec les contacts.\n\n## Vérification des acquis\n**Question :** Quel langage décrit principalement la structure du contenu web ?\n\n**Réponse attendue :** HTML.",
      "example": "Une page de présentation peut contenir un h1, un paragraphe, une liste de services et un lien de contact.",
      "exercise": "Décris la structure HTML d’une page qui présente une association.",
      "correction": "Un header avec le nom, un main avec h1 et paragraphes, une section activités, une liste de projets et un footer avec les contacts.",
      "quiz_question": "Quel langage décrit principalement la structure du contenu web ?",
      "quiz_answer": "HTML."
    },
    {
      "domain_slug": "informatique",
      "title": "Mettre en forme avec CSS",
      "position": 14,
      "month_number": 5,
      "summary": "Appliquer couleurs, espacements, typographie et mise en page.",
      "objectives": [
        "Appliquer couleurs, espacements, typographie et mise en page."
      ],
      "content_md": "## Objectifs\nAppliquer couleurs, espacements, typographie et mise en page.\n\n## Cours\nCSS sépare la présentation du contenu. Une règle associe un sélecteur à des déclarations. Le modèle de boîte comprend contenu, padding, bordure et marge. Flexbox et Grid organisent les éléments.\n\n## Exemple expliqué\nUne carte peut avoir un padding de 16 px, une bordure discrète et un affichage flex pour aligner icône et texte.\n\n## Exercice pratique\nExplique comment centrer deux cartes côte à côte avec un espace régulier.\n\n## Corrigé détaillé\nUn conteneur en display:flex, gap défini et align-items approprié place les cartes sur une ligne ; flex-wrap permet le retour à la ligne sur petit écran.\n\n## Vérification des acquis\n**Question :** Quel espace se trouve entre le contenu et la bordure ?\n\n**Réponse attendue :** Le padding.",
      "example": "Une carte peut avoir un padding de 16 px, une bordure discrète et un affichage flex pour aligner icône et texte.",
      "exercise": "Explique comment centrer deux cartes côte à côte avec un espace régulier.",
      "correction": "Un conteneur en display:flex, gap défini et align-items approprié place les cartes sur une ligne ; flex-wrap permet le retour à la ligne sur petit écran.",
      "quiz_question": "Quel espace se trouve entre le contenu et la bordure ?",
      "quiz_answer": "Le padding."
    },
    {
      "domain_slug": "informatique",
      "title": "Découvrir JavaScript dans le navigateur",
      "position": 15,
      "month_number": 6,
      "summary": "Rendre une page interactive avec événements et fonctions.",
      "objectives": [
        "Rendre une page interactive avec événements et fonctions."
      ],
      "content_md": "## Objectifs\nRendre une page interactive avec événements et fonctions.\n\n## Cours\nJavaScript permet de réagir aux actions. Un événement comme click déclenche une fonction. Le DOM représente la structure de la page et peut être modifié par le script.\n\n## Exemple expliqué\nUn bouton « Afficher » peut écouter l’événement click puis révéler un message dans une zone dédiée.\n\n## Exercice pratique\nDécris le fonctionnement d’un bouton qui augmente un compteur à chaque clic.\n\n## Corrigé détaillé\nCréer une variable compteur initialisée à 0 ; à chaque clic, ajouter 1 puis mettre à jour le texte affiché. Le gestionnaire d’événement relie le clic à la fonction.\n\n## Vérification des acquis\n**Question :** Quel mécanisme déclenche une fonction lorsqu’un utilisateur clique ?\n\n**Réponse attendue :** Un écouteur ou gestionnaire d’événement.",
      "example": "Un bouton « Afficher » peut écouter l’événement click puis révéler un message dans une zone dédiée.",
      "exercise": "Décris le fonctionnement d’un bouton qui augmente un compteur à chaque clic.",
      "correction": "Créer une variable compteur initialisée à 0 ; à chaque clic, ajouter 1 puis mettre à jour le texte affiché. Le gestionnaire d’événement relie le clic à la fonction.",
      "quiz_question": "Quel mécanisme déclenche une fonction lorsqu’un utilisateur clique ?",
      "quiz_answer": "Un écouteur ou gestionnaire d’événement."
    },
    {
      "domain_slug": "informatique",
      "title": "Créer un mini-projet web et le tester",
      "position": 16,
      "month_number": 6,
      "summary": "Planifier, construire, vérifier et améliorer un petit site.",
      "objectives": [
        "Planifier, construire, vérifier et améliorer un petit site."
      ],
      "content_md": "## Objectifs\nPlanifier, construire, vérifier et améliorer un petit site.\n\n## Cours\nUn projet commence par un besoin et des critères de réussite. On découpe les tâches, construit une première version, teste les parcours et corrige les défauts. Les tests vérifient aussi l’affichage mobile et l’accessibilité.\n\n## Exemple expliqué\nPour une page de contact : définir les champs, créer le formulaire, vérifier les champs obligatoires et afficher un retour compréhensible.\n\n## Exercice pratique\nPropose un plan en cinq étapes pour créer un mini-site de présentation d’un club.\n\n## Corrigé détaillé\n1. Identifier le public et le contenu ; 2. dessiner les pages ; 3. créer la structure HTML ; 4. appliquer le CSS et les interactions ; 5. tester clavier, mobile, liens et formulaires.\n\n## Vérification des acquis\n**Question :** Quel est l’objectif d’un test fonctionnel ?\n\n**Réponse attendue :** Vérifier qu’une fonctionnalité réalise correctement le comportement attendu.",
      "example": "Pour une page de contact : définir les champs, créer le formulaire, vérifier les champs obligatoires et afficher un retour compréhensible.",
      "exercise": "Propose un plan en cinq étapes pour créer un mini-site de présentation d’un club.",
      "correction": "1. Identifier le public et le contenu ; 2. dessiner les pages ; 3. créer la structure HTML ; 4. appliquer le CSS et les interactions ; 5. tester clavier, mobile, liens et formulaires.",
      "quiz_question": "Quel est l’objectif d’un test fonctionnel ?",
      "quiz_answer": "Vérifier qu’une fonctionnalité réalise correctement le comportement attendu."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Nombres et opérations",
      "position": 1,
      "month_number": 1,
      "summary": "Maîtriser les opérations et les priorités de calcul.",
      "objectives": [
        "Maîtriser les opérations et les priorités de calcul."
      ],
      "content_md": "## Objectifs\nMaîtriser les opérations et les priorités de calcul.\n\n## Cours\nLes opérations suivent un ordre : parenthèses, puissances, multiplications et divisions, additions et soustractions. Les nombres relatifs se manipulent en tenant compte des signes.\n\n## Exemple expliqué\n3 + 2 × 5 = 13 car la multiplication est effectuée avant l’addition.\n\n## Exercice pratique\nCalcule 18 - 3 × (2 + 4) et justifie l’ordre.\n\n## Corrigé détaillé\nParenthèses : 2 + 4 = 6 ; multiplication : 3 × 6 = 18 ; soustraction : 18 - 18 = 0.\n\n## Vérification des acquis\n**Question :** Quelle opération est prioritaire entre addition et multiplication ?\n\n**Réponse attendue :** La multiplication.",
      "example": "3 + 2 × 5 = 13 car la multiplication est effectuée avant l’addition.",
      "exercise": "Calcule 18 - 3 × (2 + 4) et justifie l’ordre.",
      "correction": "Parenthèses : 2 + 4 = 6 ; multiplication : 3 × 6 = 18 ; soustraction : 18 - 18 = 0.",
      "quiz_question": "Quelle opération est prioritaire entre addition et multiplication ?",
      "quiz_answer": "La multiplication."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Fractions et nombres décimaux",
      "position": 2,
      "month_number": 1,
      "summary": "Comparer, simplifier et additionner des fractions.",
      "objectives": [
        "Comparer, simplifier et additionner des fractions."
      ],
      "content_md": "## Objectifs\nComparer, simplifier et additionner des fractions.\n\n## Cours\nUne fraction a un numérateur et un dénominateur non nul. Pour additionner des fractions, on les exprime avec un dénominateur commun. Simplifier consiste à diviser numérateur et dénominateur par un même diviseur.\n\n## Exemple expliqué\n1/2 + 1/3 = 3/6 + 2/6 = 5/6.\n\n## Exercice pratique\nCalcule 3/4 - 1/6.\n\n## Corrigé détaillé\nDénominateur commun 12 : 9/12 - 2/12 = 7/12.\n\n## Vérification des acquis\n**Question :** Comment obtenir un dénominateur commun ?\n\n**Réponse attendue :** En utilisant un multiple commun des dénominateurs.",
      "example": "1/2 + 1/3 = 3/6 + 2/6 = 5/6.",
      "exercise": "Calcule 3/4 - 1/6.",
      "correction": "Dénominateur commun 12 : 9/12 - 2/12 = 7/12.",
      "quiz_question": "Comment obtenir un dénominateur commun ?",
      "quiz_answer": "En utilisant un multiple commun des dénominateurs."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Pourcentages et proportionnalité",
      "position": 3,
      "month_number": 1,
      "summary": "Calculer une proportion, une hausse et une réduction.",
      "objectives": [
        "Calculer une proportion, une hausse et une réduction."
      ],
      "content_md": "## Objectifs\nCalculer une proportion, une hausse et une réduction.\n\n## Cours\nUn pourcentage p % représente p/100. Pour calculer p % d’une quantité Q, on fait Q × p/100. Une situation est proportionnelle si le quotient des grandeurs correspondantes est constant.\n\n## Exemple expliqué\nUne réduction de 20 % sur 50 donne 50 × 0,20 = 10, donc le prix réduit est 40.\n\n## Exercice pratique\nUn article coûte 80. Calcule son prix après une hausse de 15 %.\n\n## Corrigé détaillé\nHausse = 80 × 0,15 = 12 ; nouveau prix = 80 + 12 = 92.\n\n## Vérification des acquis\n**Question :** 15 % sous forme décimale vaut combien ?\n\n**Réponse attendue :** 0,15.",
      "example": "Une réduction de 20 % sur 50 donne 50 × 0,20 = 10, donc le prix réduit est 40.",
      "exercise": "Un article coûte 80. Calcule son prix après une hausse de 15 %.",
      "correction": "Hausse = 80 × 0,15 = 12 ; nouveau prix = 80 + 12 = 92.",
      "quiz_question": "15 % sous forme décimale vaut combien ?",
      "quiz_answer": "0,15."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Puissances et racines",
      "position": 4,
      "month_number": 2,
      "summary": "Utiliser les règles des puissances et comprendre la racine carrée.",
      "objectives": [
        "Utiliser les règles des puissances et comprendre la racine carrée."
      ],
      "content_md": "## Objectifs\nUtiliser les règles des puissances et comprendre la racine carrée.\n\n## Cours\nPour une même base, a^m × a^n = a^(m+n) et a^m/a^n = a^(m-n) si a non nul. La racine carrée positive de x est le nombre dont le carré vaut x.\n\n## Exemple expliqué\n2^3 × 2^2 = 2^5 = 32 ; √49 = 7.\n\n## Exercice pratique\nSimplifie 3^2 × 3^4 puis calcule √81.\n\n## Corrigé détaillé\n3^(2+4) = 3^6 = 729 ; √81 = 9.\n\n## Vérification des acquis\n**Question :** Combien vaut a^0 pour a non nul ?\n\n**Réponse attendue :** 1.",
      "example": "2^3 × 2^2 = 2^5 = 32 ; √49 = 7.",
      "exercise": "Simplifie 3^2 × 3^4 puis calcule √81.",
      "correction": "3^(2+4) = 3^6 = 729 ; √81 = 9.",
      "quiz_question": "Combien vaut a^0 pour a non nul ?",
      "quiz_answer": "1."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Expressions algébriques",
      "position": 5,
      "month_number": 2,
      "summary": "Réduire et développer des expressions littérales.",
      "objectives": [
        "Réduire et développer des expressions littérales."
      ],
      "content_md": "## Objectifs\nRéduire et développer des expressions littérales.\n\n## Cours\nUne expression littérale contient des nombres et des variables. On regroupe les termes semblables. La distributivité donne a(b+c)=ab+ac.\n\n## Exemple expliqué\n3x + 2x - 4 = 5x - 4 ; 2(x+3)=2x+6.\n\n## Exercice pratique\nRéduis 4a - 2 + 3a + 5 puis développe 3(x - 2).\n\n## Corrigé détaillé\n4a+3a=7a et -2+5=3, donc 7a+3 ; développement : 3x-6.\n\n## Vérification des acquis\n**Question :** Quels termes peut-on additionner directement ?\n\n**Réponse attendue :** Les termes semblables, ayant la même partie littérale.",
      "example": "3x + 2x - 4 = 5x - 4 ; 2(x+3)=2x+6.",
      "exercise": "Réduis 4a - 2 + 3a + 5 puis développe 3(x - 2).",
      "correction": "4a+3a=7a et -2+5=3, donc 7a+3 ; développement : 3x-6.",
      "quiz_question": "Quels termes peut-on additionner directement ?",
      "quiz_answer": "Les termes semblables, ayant la même partie littérale."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Équations du premier degré",
      "position": 6,
      "month_number": 2,
      "summary": "Résoudre une équation en conservant l’égalité.",
      "objectives": [
        "Résoudre une équation en conservant l’égalité."
      ],
      "content_md": "## Objectifs\nRésoudre une équation en conservant l’égalité.\n\n## Cours\nUne équation est une égalité contenant une inconnue. Toute opération effectuée sur un membre doit l’être aussi sur l’autre. On isole l’inconnue puis on vérifie.\n\n## Exemple expliqué\n2x+5=13 ; soustraire 5 donne 2x=8 ; diviser par 2 donne x=4.\n\n## Exercice pratique\nRésous 5x - 7 = 18 et vérifie.\n\n## Corrigé détaillé\nAjouter 7 : 5x=25 ; diviser par 5 : x=5. Vérification : 25-7=18.\n\n## Vérification des acquis\n**Question :** Quelle opération inverse l’addition de 7 ?\n\n**Réponse attendue :** La soustraction de 7.",
      "example": "2x+5=13 ; soustraire 5 donne 2x=8 ; diviser par 2 donne x=4.",
      "exercise": "Résous 5x - 7 = 18 et vérifie.",
      "correction": "Ajouter 7 : 5x=25 ; diviser par 5 : x=5. Vérification : 25-7=18.",
      "quiz_question": "Quelle opération inverse l’addition de 7 ?",
      "quiz_answer": "La soustraction de 7."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Systèmes de deux équations",
      "position": 7,
      "month_number": 3,
      "summary": "Résoudre deux équations à deux inconnues.",
      "objectives": [
        "Résoudre deux équations à deux inconnues."
      ],
      "content_md": "## Objectifs\nRésoudre deux équations à deux inconnues.\n\n## Cours\nUn système cherche les valeurs qui vérifient simultanément plusieurs équations. La substitution remplace une inconnue par une expression ; l’élimination combine les équations pour supprimer une inconnue.\n\n## Exemple expliqué\nx+y=7 et x-y=1 ; additionner donne 2x=8 donc x=4 et y=3.\n\n## Exercice pratique\nRésous x+y=10 et x-y=2.\n\n## Corrigé détaillé\nAddition : 2x=12, donc x=6 ; puis y=4. Vérifier les deux équations.\n\n## Vérification des acquis\n**Question :** Que signifie une solution d’un système ?\n\n**Réponse attendue :** Un couple de valeurs qui vérifie toutes les équations du système.",
      "example": "x+y=7 et x-y=1 ; additionner donne 2x=8 donc x=4 et y=3.",
      "exercise": "Résous x+y=10 et x-y=2.",
      "correction": "Addition : 2x=12, donc x=6 ; puis y=4. Vérifier les deux équations.",
      "quiz_question": "Que signifie une solution d’un système ?",
      "quiz_answer": "Un couple de valeurs qui vérifie toutes les équations du système."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Factorisation",
      "position": 8,
      "month_number": 3,
      "summary": "Mettre un facteur commun en évidence et utiliser les identités remarquables.",
      "objectives": [
        "Mettre un facteur commun en évidence et utiliser les identités remarquables."
      ],
      "content_md": "## Objectifs\nMettre un facteur commun en évidence et utiliser les identités remarquables.\n\n## Cours\nFactoriser transforme une somme en produit. On repère un facteur commun ou une identité : a²-b²=(a-b)(a+b), (a+b)²=a²+2ab+b².\n\n## Exemple expliqué\n6x+9 = 3(2x+3) ; x²-25=(x-5)(x+5).\n\n## Exercice pratique\nFactorise 4x² - 12x.\n\n## Corrigé détaillé\nLe facteur commun est 4x : 4x(x-3). Développer confirme le résultat.\n\n## Vérification des acquis\n**Question :** Comment vérifier une factorisation ?\n\n**Réponse attendue :** En développant le produit obtenu.",
      "example": "6x+9 = 3(2x+3) ; x²-25=(x-5)(x+5).",
      "exercise": "Factorise 4x² - 12x.",
      "correction": "Le facteur commun est 4x : 4x(x-3). Développer confirme le résultat.",
      "quiz_question": "Comment vérifier une factorisation ?",
      "quiz_answer": "En développant le produit obtenu."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Fonctions et images",
      "position": 9,
      "month_number": 3,
      "summary": "Comprendre une fonction, son domaine et l’image d’un nombre.",
      "objectives": [
        "Comprendre une fonction, son domaine et l’image d’un nombre."
      ],
      "content_md": "## Objectifs\nComprendre une fonction, son domaine et l’image d’un nombre.\n\n## Cours\nUne fonction associe à chaque valeur autorisée x une unique valeur f(x). L’image de x se calcule en remplaçant la variable dans l’expression. Un antécédent de y vérifie f(x)=y.\n\n## Exemple expliqué\nSi f(x)=2x+1, alors f(3)=7 ; 3 est un antécédent de 7.\n\n## Exercice pratique\nPour f(x)=x²-2, calcule f(-3) et cherche les antécédents de 2.\n\n## Corrigé détaillé\nf(-3)=9-2=7. Pour f(x)=2 : x²-2=2, donc x²=4 et x=-2 ou x=2.\n\n## Vérification des acquis\n**Question :** Combien d’images une fonction donne-t-elle à une valeur de son domaine ?\n\n**Réponse attendue :** Une seule.",
      "example": "Si f(x)=2x+1, alors f(3)=7 ; 3 est un antécédent de 7.",
      "exercise": "Pour f(x)=x²-2, calcule f(-3) et cherche les antécédents de 2.",
      "correction": "f(-3)=9-2=7. Pour f(x)=2 : x²-2=2, donc x²=4 et x=-2 ou x=2.",
      "quiz_question": "Combien d’images une fonction donne-t-elle à une valeur de son domaine ?",
      "quiz_answer": "Une seule."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Fonctions affines et droites",
      "position": 10,
      "month_number": 4,
      "summary": "Lire et interpréter pente et ordonnée à l’origine.",
      "objectives": [
        "Lire et interpréter pente et ordonnée à l’origine."
      ],
      "content_md": "## Objectifs\nLire et interpréter pente et ordonnée à l’origine.\n\n## Cours\nUne fonction affine s’écrit f(x)=ax+b. a est le coefficient directeur ; b est l’ordonnée à l’origine. Le signe de a indique si la droite monte ou descend lorsque x augmente.\n\n## Exemple expliqué\nf(x)=3x-2 a une pente 3 et coupe l’axe vertical en -2.\n\n## Exercice pratique\nDétermine a et b pour f(x)=-2x+5 et donne deux points de sa droite.\n\n## Corrigé détaillé\na=-2 et b=5. Pour x=0, y=5 ; pour x=1, y=3. Les points (0,5) et (1,3) définissent la droite.\n\n## Vérification des acquis\n**Question :** Que représente b dans f(x)=ax+b ?\n\n**Réponse attendue :** L’ordonnée à l’origine.",
      "example": "f(x)=3x-2 a une pente 3 et coupe l’axe vertical en -2.",
      "exercise": "Détermine a et b pour f(x)=-2x+5 et donne deux points de sa droite.",
      "correction": "a=-2 et b=5. Pour x=0, y=5 ; pour x=1, y=3. Les points (0,5) et (1,3) définissent la droite.",
      "quiz_question": "Que représente b dans f(x)=ax+b ?",
      "quiz_answer": "L’ordonnée à l’origine."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Lire un graphique",
      "position": 11,
      "month_number": 4,
      "summary": "Interpréter axes, échelles, points et variations.",
      "objectives": [
        "Interpréter axes, échelles, points et variations."
      ],
      "content_md": "## Objectifs\nInterpréter axes, échelles, points et variations.\n\n## Cours\nUn graphique traduit visuellement une relation. Il faut lire les unités, l’échelle, les coordonnées et les intervalles. Une courbe croissante monte quand x augmente ; décroissante, elle descend.\n\n## Exemple expliqué\nSi la courbe passe par (2,6), cela signifie que l’image de 2 vaut 6.\n\n## Exercice pratique\nSur un graphique de distance en fonction du temps, explique ce que signifie une pente plus forte.\n\n## Corrigé détaillé\nLa distance augmente plus rapidement par unité de temps : la vitesse moyenne représentée est plus grande si les axes sont distance et temps.\n\n## Vérification des acquis\n**Question :** Que lit-on sur l’axe horizontal dans un graphique classique de fonction ?\n\n**Réponse attendue :** La variable d’entrée x.",
      "example": "Si la courbe passe par (2,6), cela signifie que l’image de 2 vaut 6.",
      "exercise": "Sur un graphique de distance en fonction du temps, explique ce que signifie une pente plus forte.",
      "correction": "La distance augmente plus rapidement par unité de temps : la vitesse moyenne représentée est plus grande si les axes sont distance et temps.",
      "quiz_question": "Que lit-on sur l’axe horizontal dans un graphique classique de fonction ?",
      "quiz_answer": "La variable d’entrée x."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Géométrie plane et théorème de Pythagore",
      "position": 12,
      "month_number": 4,
      "summary": "Calculer longueurs, périmètres et aires dans les figures planes.",
      "objectives": [
        "Calculer longueurs, périmètres et aires dans les figures planes."
      ],
      "content_md": "## Objectifs\nCalculer longueurs, périmètres et aires dans les figures planes.\n\n## Cours\nDans un triangle rectangle, le carré de l’hypoténuse égale la somme des carrés des deux autres côtés. L’aire d’un rectangle vaut longueur × largeur ; celle d’un triangle vaut base × hauteur / 2.\n\n## Exemple expliqué\nUn triangle rectangle de côtés 3 et 4 a une hypoténuse √(9+16)=5.\n\n## Exercice pratique\nUn triangle rectangle a des côtés perpendiculaires de 6 cm et 8 cm. Calcule l’hypoténuse et l’aire.\n\n## Corrigé détaillé\nHypoténuse = √(36+64)=10 cm ; aire = 6×8/2 = 24 cm².\n\n## Vérification des acquis\n**Question :** Quel côté est l’hypoténuse ?\n\n**Réponse attendue :** Le côté opposé à l’angle droit.",
      "example": "Un triangle rectangle de côtés 3 et 4 a une hypoténuse √(9+16)=5.",
      "exercise": "Un triangle rectangle a des côtés perpendiculaires de 6 cm et 8 cm. Calcule l’hypoténuse et l’aire.",
      "correction": "Hypoténuse = √(36+64)=10 cm ; aire = 6×8/2 = 24 cm².",
      "quiz_question": "Quel côté est l’hypoténuse ?",
      "quiz_answer": "Le côté opposé à l’angle droit."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Volumes et unités",
      "position": 13,
      "month_number": 5,
      "summary": "Calculer des volumes et convertir des unités usuelles.",
      "objectives": [
        "Calculer des volumes et convertir des unités usuelles."
      ],
      "content_md": "## Objectifs\nCalculer des volumes et convertir des unités usuelles.\n\n## Cours\nLe volume mesure l’espace occupé. Un pavé droit a V=L×l×h ; un cube a V=c³. Les unités cubiques changent par facteur 1000 entre unités voisines de longueur au cube.\n\n## Exemple expliqué\nUn cube de côté 2 cm a un volume de 8 cm³.\n\n## Exercice pratique\nCalcule le volume d’une boîte de 30 cm × 20 cm × 10 cm.\n\n## Corrigé détaillé\nV=30×20×10=6000 cm³, soit 6 litres car 1000 cm³ = 1 litre.\n\n## Vérification des acquis\n**Question :** Combien de cm³ contient un litre ?\n\n**Réponse attendue :** 1000 cm³.",
      "example": "Un cube de côté 2 cm a un volume de 8 cm³.",
      "exercise": "Calcule le volume d’une boîte de 30 cm × 20 cm × 10 cm.",
      "correction": "V=30×20×10=6000 cm³, soit 6 litres car 1000 cm³ = 1 litre.",
      "quiz_question": "Combien de cm³ contient un litre ?",
      "quiz_answer": "1000 cm³."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Statistiques descriptives",
      "position": 14,
      "month_number": 5,
      "summary": "Calculer moyenne, médiane, mode et étendue.",
      "objectives": [
        "Calculer moyenne, médiane, mode et étendue."
      ],
      "content_md": "## Objectifs\nCalculer moyenne, médiane, mode et étendue.\n\n## Cours\nLa moyenne est la somme divisée par l’effectif. La médiane partage une série ordonnée en deux moitiés. Le mode est la valeur la plus fréquente ; l’étendue est maximum moins minimum.\n\n## Exemple expliqué\nPour 2, 3, 3, 8 : moyenne 4 ; médiane 3 ; mode 3 ; étendue 6.\n\n## Exercice pratique\nPour 4, 5, 5, 6, 10, calcule moyenne, médiane et étendue.\n\n## Corrigé détaillé\nMoyenne=30/5=6 ; médiane=5 ; étendue=10-4=6.\n\n## Vérification des acquis\n**Question :** Quelle mesure est peu sensible aux valeurs extrêmes : moyenne ou médiane ?\n\n**Réponse attendue :** La médiane.",
      "example": "Pour 2, 3, 3, 8 : moyenne 4 ; médiane 3 ; mode 3 ; étendue 6.",
      "exercise": "Pour 4, 5, 5, 6, 10, calcule moyenne, médiane et étendue.",
      "correction": "Moyenne=30/5=6 ; médiane=5 ; étendue=10-4=6.",
      "quiz_question": "Quelle mesure est peu sensible aux valeurs extrêmes : moyenne ou médiane ?",
      "quiz_answer": "La médiane."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Probabilités simples",
      "position": 15,
      "month_number": 6,
      "summary": "Décrire une expérience aléatoire et calculer une probabilité.",
      "objectives": [
        "Décrire une expérience aléatoire et calculer une probabilité."
      ],
      "content_md": "## Objectifs\nDécrire une expérience aléatoire et calculer une probabilité.\n\n## Cours\nUne probabilité est comprise entre 0 et 1. Dans une situation équiprobable, P(A)=nombre de cas favorables / nombre de cas possibles. L’événement contraire a une probabilité 1-P(A).\n\n## Exemple expliqué\nSur un dé équilibré, P(obtenir 6)=1/6.\n\n## Exercice pratique\nOn tire au hasard une carte parmi 10 cartes numérotées de 1 à 10. Quelle est la probabilité d’obtenir un nombre pair ?\n\n## Corrigé détaillé\nIl y a 5 nombres pairs sur 10, donc P=5/10=1/2.\n\n## Vérification des acquis\n**Question :** Quelle est la probabilité d’un événement impossible ?\n\n**Réponse attendue :** 0.",
      "example": "Sur un dé équilibré, P(obtenir 6)=1/6.",
      "exercise": "On tire au hasard une carte parmi 10 cartes numérotées de 1 à 10. Quelle est la probabilité d’obtenir un nombre pair ?",
      "correction": "Il y a 5 nombres pairs sur 10, donc P=5/10=1/2.",
      "quiz_question": "Quelle est la probabilité d’un événement impossible ?",
      "quiz_answer": "0."
    },
    {
      "domain_slug": "mathematiques",
      "title": "Méthode de résolution et démonstration",
      "position": 16,
      "month_number": 6,
      "summary": "Organiser une solution, justifier et vérifier un résultat.",
      "objectives": [
        "Organiser une solution, justifier et vérifier un résultat."
      ],
      "content_md": "## Objectifs\nOrganiser une solution, justifier et vérifier un résultat.\n\n## Cours\nUne résolution rigoureuse identifie les données, la question, les propriétés utiles, les calculs et la conclusion. Une démonstration relie chaque affirmation à une définition ou une propriété.\n\n## Exemple expliqué\nPour prouver que deux angles sont égaux, on identifie une propriété applicable puis on justifie son utilisation.\n\n## Exercice pratique\nRésous un problème de budget : 3 cahiers à 2,50 et un stylo à 1,80 ; budget 10. Reste-t-il assez ?\n\n## Corrigé détaillé\nCoût=3×2,50+1,80=9,30 ; reste=10-9,30=0,70. Oui, le budget suffit et il reste 0,70.\n\n## Vérification des acquis\n**Question :** Quelle étape permet de détecter une erreur de calcul ?\n\n**Réponse attendue :** La vérification du résultat par substitution, estimation ou calcul inverse.",
      "example": "Pour prouver que deux angles sont égaux, on identifie une propriété applicable puis on justifie son utilisation.",
      "exercise": "Résous un problème de budget : 3 cahiers à 2,50 et un stylo à 1,80 ; budget 10. Reste-t-il assez ?",
      "correction": "Coût=3×2,50+1,80=9,30 ; reste=10-9,30=0,70. Oui, le budget suffit et il reste 0,70.",
      "quiz_question": "Quelle étape permet de détecter une erreur de calcul ?",
      "quiz_answer": "La vérification du résultat par substitution, estimation ou calcul inverse."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Comprendre l’entrepreneuriat",
      "position": 1,
      "month_number": 1,
      "summary": "Définir la création de valeur et les responsabilités d’un projet.",
      "objectives": [
        "Définir la création de valeur et les responsabilités d’un projet."
      ],
      "content_md": "## Objectifs\nDéfinir la création de valeur et les responsabilités d’un projet.\n\n## Cours\nEntreprendre consiste à identifier un besoin, proposer une solution et organiser des ressources pour la rendre viable. La valeur peut être économique, sociale ou environnementale. Une idée n’est pas encore une entreprise : elle doit être testée.\n\n## Exemple expliqué\nUn service de livraison local répond à un problème de disponibilité, mais doit vérifier la demande, les coûts et les règles applicables.\n\n## Exercice pratique\nDécris un problème observé dans ton quartier et une solution possible sans supposer que tout le monde l’achètera.\n\n## Corrigé détaillé\nExemple : difficulté à trouver des fournitures scolaires. Solution : catalogue de commandes groupées. Il faut ensuite interroger des clients potentiels et calculer le coût réel.\n\n## Vérification des acquis\n**Question :** Une idée seule prouve-t-elle qu’un marché existe ?\n\n**Réponse attendue :** Non, il faut vérifier le besoin et la volonté de payer ou d’utiliser la solution.",
      "example": "Un service de livraison local répond à un problème de disponibilité, mais doit vérifier la demande, les coûts et les règles applicables.",
      "exercise": "Décris un problème observé dans ton quartier et une solution possible sans supposer que tout le monde l’achètera.",
      "correction": "Exemple : difficulté à trouver des fournitures scolaires. Solution : catalogue de commandes groupées. Il faut ensuite interroger des clients potentiels et calculer le coût réel.",
      "quiz_question": "Une idée seule prouve-t-elle qu’un marché existe ?",
      "quiz_answer": "Non, il faut vérifier le besoin et la volonté de payer ou d’utiliser la solution."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Observer les besoins des clients",
      "position": 2,
      "month_number": 1,
      "summary": "Distinguer problème, utilisateur et bénéficiaire.",
      "objectives": [
        "Distinguer problème, utilisateur et bénéficiaire."
      ],
      "content_md": "## Objectifs\nDistinguer problème, utilisateur et bénéficiaire.\n\n## Cours\nUn besoin client est une difficulté ou un objectif concret. L’utilisateur utilise la solution ; le payeur peut être une autre personne. L’observation et les entretiens servent à comprendre le contexte sans orienter les réponses.\n\n## Exemple expliqué\nPour une application scolaire, l’élève peut être utilisateur et le parent payeur.\n\n## Exercice pratique\nDéfinis utilisateur, bénéficiaire et payeur pour un service de transport scolaire.\n\n## Corrigé détaillé\nL’élève est utilisateur et bénéficiaire direct ; le parent peut être payeur ; l’établissement peut être partenaire ou prescripteur.\n\n## Vérification des acquis\n**Question :** Pourquoi poser des questions ouvertes pendant un entretien ?\n\n**Réponse attendue :** Pour laisser la personne décrire ses expériences sans lui suggérer la réponse.",
      "example": "Pour une application scolaire, l’élève peut être utilisateur et le parent payeur.",
      "exercise": "Définis utilisateur, bénéficiaire et payeur pour un service de transport scolaire.",
      "correction": "L’élève est utilisateur et bénéficiaire direct ; le parent peut être payeur ; l’établissement peut être partenaire ou prescripteur.",
      "quiz_question": "Pourquoi poser des questions ouvertes pendant un entretien ?",
      "quiz_answer": "Pour laisser la personne décrire ses expériences sans lui suggérer la réponse."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Formuler une proposition de valeur",
      "position": 3,
      "month_number": 1,
      "summary": "Expliquer à qui s’adresse l’offre et quel bénéfice elle apporte.",
      "objectives": [
        "Expliquer à qui s’adresse l’offre et quel bénéfice elle apporte."
      ],
      "content_md": "## Objectifs\nExpliquer à qui s’adresse l’offre et quel bénéfice elle apporte.\n\n## Cours\nUne proposition de valeur décrit le client ciblé, son problème et le bénéfice distinctif de la solution. Elle doit être précise et vérifiable, pas seulement annoncer que le produit est « meilleur ».\n\n## Exemple expliqué\n« Des repas équilibrés livrés aux étudiants près du campus à prix annoncé » est plus précis que « le meilleur service ».\n\n## Exercice pratique\nÉcris une proposition de valeur en une phrase pour un service de réparation de vélos.\n\n## Corrigé détaillé\nExemple : « Nous aidons les cyclistes du quartier à remettre leur vélo en état rapidement grâce à des réparations sur rendez-vous et un devis transparent. »\n\n## Vérification des acquis\n**Question :** Quels trois éléments doit-on retrouver dans une proposition de valeur ?\n\n**Réponse attendue :** Client ciblé, problème ou besoin, bénéfice de la solution.",
      "example": "« Des repas équilibrés livrés aux étudiants près du campus à prix annoncé » est plus précis que « le meilleur service ».",
      "exercise": "Écris une proposition de valeur en une phrase pour un service de réparation de vélos.",
      "correction": "Exemple : « Nous aidons les cyclistes du quartier à remettre leur vélo en état rapidement grâce à des réparations sur rendez-vous et un devis transparent. »",
      "quiz_question": "Quels trois éléments doit-on retrouver dans une proposition de valeur ?",
      "quiz_answer": "Client ciblé, problème ou besoin, bénéfice de la solution."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Étudier un marché",
      "position": 4,
      "month_number": 2,
      "summary": "Analyser clients, concurrents, tendances et contraintes.",
      "objectives": [
        "Analyser clients, concurrents, tendances et contraintes."
      ],
      "content_md": "## Objectifs\nAnalyser clients, concurrents, tendances et contraintes.\n\n## Cours\nUne étude de marché combine données secondaires (rapports, statistiques) et données primaires (entretiens, questionnaires). Elle examine la taille accessible, les concurrents, les prix, les habitudes et les contraintes réglementaires.\n\n## Exemple expliqué\nUn vendeur de jus compare les points de vente, les prix, les goûts demandés et les coûts de conservation.\n\n## Exercice pratique\nListe quatre informations à recueillir avant d’ouvrir une petite librairie.\n\n## Corrigé détaillé\nNombre de clients potentiels, livres recherchés, prix concurrents, coûts de stock et emplacement ; compléter avec des entretiens et observations.\n\n## Vérification des acquis\n**Question :** Pourquoi observer les concurrents ?\n\n**Réponse attendue :** Pour comprendre les alternatives existantes et identifier un positionnement réaliste.",
      "example": "Un vendeur de jus compare les points de vente, les prix, les goûts demandés et les coûts de conservation.",
      "exercise": "Liste quatre informations à recueillir avant d’ouvrir une petite librairie.",
      "correction": "Nombre de clients potentiels, livres recherchés, prix concurrents, coûts de stock et emplacement ; compléter avec des entretiens et observations.",
      "quiz_question": "Pourquoi observer les concurrents ?",
      "quiz_answer": "Pour comprendre les alternatives existantes et identifier un positionnement réaliste."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Construire un persona utile",
      "position": 5,
      "month_number": 2,
      "summary": "Créer un portrait fondé sur des observations, pas sur des stéréotypes.",
      "objectives": [
        "Créer un portrait fondé sur des observations, pas sur des stéréotypes."
      ],
      "content_md": "## Objectifs\nCréer un portrait fondé sur des observations, pas sur des stéréotypes.\n\n## Cours\nUn persona résume un segment réel : contexte, objectifs, difficultés, critères de choix et habitudes. Il doit s’appuyer sur des données d’entretiens ou d’observation et être révisé lorsque de nouvelles informations arrivent.\n\n## Exemple expliqué\nUn persona pour des cours du soir peut être un salarié avec horaires variables qui recherche des séances flexibles.\n\n## Exercice pratique\nCrée un persona pour un service de cours de soutien en indiquant trois besoins et deux freins.\n\n## Corrigé détaillé\nExemple : lycéenne avec emploi du temps chargé ; besoins : explications progressives et exercices corrigés ; freins : transport et coût. Ce portrait est une hypothèse à valider.\n\n## Vérification des acquis\n**Question :** Un persona doit-il être inventé sans enquête ?\n\n**Réponse attendue :** Non, il doit synthétiser des observations et hypothèses vérifiables.",
      "example": "Un persona pour des cours du soir peut être un salarié avec horaires variables qui recherche des séances flexibles.",
      "exercise": "Crée un persona pour un service de cours de soutien en indiquant trois besoins et deux freins.",
      "correction": "Exemple : lycéenne avec emploi du temps chargé ; besoins : explications progressives et exercices corrigés ; freins : transport et coût. Ce portrait est une hypothèse à valider.",
      "quiz_question": "Un persona doit-il être inventé sans enquête ?",
      "quiz_answer": "Non, il doit synthétiser des observations et hypothèses vérifiables."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Tester une idée à petite échelle",
      "position": 6,
      "month_number": 2,
      "summary": "Concevoir une expérience simple avant d’investir beaucoup.",
      "objectives": [
        "Concevoir une expérience simple avant d’investir beaucoup."
      ],
      "content_md": "## Objectifs\nConcevoir une expérience simple avant d’investir beaucoup.\n\n## Cours\nUn test de marché vérifie une hypothèse précise avec un coût limité. Un prototype, une maquette ou une précommande sans engagement peut recueillir des retours. Il faut définir à l’avance les critères de succès.\n\n## Exemple expliqué\nAvant de produire 500 unités, présenter un prototype à 15 clients ciblés permet d’identifier les défauts et l’intérêt réel.\n\n## Exercice pratique\nPropose une expérience de sept jours pour tester une idée de livraison de fruits.\n\n## Corrigé détaillé\nPrésenter une offre simple à un groupe ciblé, noter les demandes, les objections et les coûts de livraison ; définir un seuil de commandes avant le test.\n\n## Vérification des acquis\n**Question :** Pourquoi faut-il définir un critère de succès avant le test ?\n\n**Réponse attendue :** Pour éviter d’interpréter les résultats uniquement selon ses attentes.",
      "example": "Avant de produire 500 unités, présenter un prototype à 15 clients ciblés permet d’identifier les défauts et l’intérêt réel.",
      "exercise": "Propose une expérience de sept jours pour tester une idée de livraison de fruits.",
      "correction": "Présenter une offre simple à un groupe ciblé, noter les demandes, les objections et les coûts de livraison ; définir un seuil de commandes avant le test.",
      "quiz_question": "Pourquoi faut-il définir un critère de succès avant le test ?",
      "quiz_answer": "Pour éviter d’interpréter les résultats uniquement selon ses attentes."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Segmenter et choisir une cible",
      "position": 7,
      "month_number": 3,
      "summary": "Regrouper les clients selon besoins et comportements.",
      "objectives": [
        "Regrouper les clients selon besoins et comportements."
      ],
      "content_md": "## Objectifs\nRegrouper les clients selon besoins et comportements.\n\n## Cours\nLa segmentation regroupe des clients aux besoins similaires. Le ciblage choisit les segments que l’organisation peut servir. Une cible précise facilite le produit, le prix, le canal et le message.\n\n## Exemple expliqué\nUn service de repas peut cibler d’abord les étudiants d’un campus plutôt que « tout le monde ».\n\n## Exercice pratique\nSegmente les clients potentiels d’un service de réparation informatique.\n\n## Corrigé détaillé\nÉtudiants, petites entreprises, familles ; comparer fréquence du besoin, budget, urgence et accès pour choisir un segment initial.\n\n## Vérification des acquis\n**Question :** Quelle différence entre segment et cible ?\n\n**Réponse attendue :** Le segment est un groupe identifié ; la cible est le groupe que l’on décide de servir en priorité.",
      "example": "Un service de repas peut cibler d’abord les étudiants d’un campus plutôt que « tout le monde ».",
      "exercise": "Segmente les clients potentiels d’un service de réparation informatique.",
      "correction": "Étudiants, petites entreprises, familles ; comparer fréquence du besoin, budget, urgence et accès pour choisir un segment initial.",
      "quiz_question": "Quelle différence entre segment et cible ?",
      "quiz_answer": "Le segment est un groupe identifié ; la cible est le groupe que l’on décide de servir en priorité."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Définir un modèle économique",
      "position": 8,
      "month_number": 3,
      "summary": "Expliquer comment l’activité crée, délivre et capture de la valeur.",
      "objectives": [
        "Expliquer comment l’activité crée, délivre et capture de la valeur."
      ],
      "content_md": "## Objectifs\nExpliquer comment l’activité crée, délivre et capture de la valeur.\n\n## Cours\nLe modèle économique précise les clients, la proposition de valeur, les canaux, les revenus, les coûts, les partenaires et les ressources. Il doit être cohérent et testable.\n\n## Exemple expliqué\nUn abonnement mensuel apporte des revenus récurrents mais exige une valeur continue et une gestion des résiliations.\n\n## Exercice pratique\nPour un atelier de couture, identifie deux sources de revenus et trois coûts.\n\n## Corrigé détaillé\nRevenus : retouches et créations sur commande. Coûts : tissu et fournitures, main-d’œuvre, loyer/électricité. Vérifier la marge par commande.\n\n## Vérification des acquis\n**Question :** Que représente une source de revenus ?\n\n**Réponse attendue :** La manière dont l’activité reçoit de l’argent en échange de la valeur fournie.",
      "example": "Un abonnement mensuel apporte des revenus récurrents mais exige une valeur continue et une gestion des résiliations.",
      "exercise": "Pour un atelier de couture, identifie deux sources de revenus et trois coûts.",
      "correction": "Revenus : retouches et créations sur commande. Coûts : tissu et fournitures, main-d’œuvre, loyer/électricité. Vérifier la marge par commande.",
      "quiz_question": "Que représente une source de revenus ?",
      "quiz_answer": "La manière dont l’activité reçoit de l’argent en échange de la valeur fournie."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Calculer les coûts et le prix",
      "position": 9,
      "month_number": 3,
      "summary": "Distinguer coûts fixes, variables, coût unitaire et marge.",
      "objectives": [
        "Distinguer coûts fixes, variables, coût unitaire et marge."
      ],
      "content_md": "## Objectifs\nDistinguer coûts fixes, variables, coût unitaire et marge.\n\n## Cours\nLes coûts fixes évoluent peu avec le volume à court terme ; les coûts variables augmentent avec la production. Coût total = fixes + variables. Marge unitaire simplifiée = prix de vente - coût variable unitaire.\n\n## Exemple expliqué\nSi un produit coûte 4 à fabriquer et se vend 7, la marge sur coût variable est 3 avant coûts fixes et autres charges.\n\n## Exercice pratique\nUn artisan a 120 de coûts fixes, 3 de coût variable par article et vend 7. Calcule le résultat pour 40 articles vendus.\n\n## Corrigé détaillé\nChiffre d’affaires=40×7=280 ; coûts variables=40×3=120 ; coûts totaux=240 ; résultat simplifié=40.\n\n## Vérification des acquis\n**Question :** Pourquoi ne faut-il pas confondre marge et bénéfice net ?\n\n**Réponse attendue :** Parce que le bénéfice net tient compte de l’ensemble des charges, pas seulement du coût variable.",
      "example": "Si un produit coûte 4 à fabriquer et se vend 7, la marge sur coût variable est 3 avant coûts fixes et autres charges.",
      "exercise": "Un artisan a 120 de coûts fixes, 3 de coût variable par article et vend 7. Calcule le résultat pour 40 articles vendus.",
      "correction": "Chiffre d’affaires=40×7=280 ; coûts variables=40×3=120 ; coûts totaux=240 ; résultat simplifié=40.",
      "quiz_question": "Pourquoi ne faut-il pas confondre marge et bénéfice net ?",
      "quiz_answer": "Parce que le bénéfice net tient compte de l’ensemble des charges, pas seulement du coût variable."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Préparer un budget et une trésorerie",
      "position": 10,
      "month_number": 4,
      "summary": "Prévoir entrées, sorties et décalages de paiement.",
      "objectives": [
        "Prévoir entrées, sorties et décalages de paiement."
      ],
      "content_md": "## Objectifs\nPrévoir entrées, sorties et décalages de paiement.\n\n## Cours\nLe budget prévoit les recettes et dépenses sur une période. La trésorerie mesure l’argent disponible à un moment donné. Une activité peut être rentable sur papier mais manquer de liquidités si les clients paient tard.\n\n## Exemple expliqué\nUne commande peut être rentable mais exiger l’achat des matières premières avant le paiement du client.\n\n## Exercice pratique\nPrévois le solde de trésorerie : départ 200, encaissement 150, dépenses 90 et 80.\n\n## Corrigé détaillé\nSolde final=200+150-90-80=180. Les dates réelles des entrées et sorties doivent aussi être suivies.\n\n## Vérification des acquis\n**Question :** Que mesure la trésorerie ?\n\n**Réponse attendue :** L’argent disponible et les flux de liquidités.",
      "example": "Une commande peut être rentable mais exiger l’achat des matières premières avant le paiement du client.",
      "exercise": "Prévois le solde de trésorerie : départ 200, encaissement 150, dépenses 90 et 80.",
      "correction": "Solde final=200+150-90-80=180. Les dates réelles des entrées et sorties doivent aussi être suivies.",
      "quiz_question": "Que mesure la trésorerie ?",
      "quiz_answer": "L’argent disponible et les flux de liquidités."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Organiser les opérations",
      "position": 11,
      "month_number": 4,
      "summary": "Décrire les étapes nécessaires pour fournir le produit ou service.",
      "objectives": [
        "Décrire les étapes nécessaires pour fournir le produit ou service."
      ],
      "content_md": "## Objectifs\nDécrire les étapes nécessaires pour fournir le produit ou service.\n\n## Cours\nLes opérations couvrent approvisionnement, production, contrôle qualité, livraison et service après-vente. Une procédure simple réduit les oublis et rend la qualité plus régulière.\n\n## Exemple expliqué\nPour une commande de gâteau : confirmer la demande, acheter les ingrédients, produire, contrôler, emballer et remettre au client.\n\n## Exercice pratique\nÉtablis un processus en six étapes pour traiter une commande en ligne.\n\n## Corrigé détaillé\nRéception, confirmation et paiement selon les règles, préparation, contrôle, expédition/remise, suivi et gestion d’un éventuel problème.\n\n## Vérification des acquis\n**Question :** Pourquoi formaliser les étapes d’un processus ?\n\n**Réponse attendue :** Pour réduire les erreurs et rendre le service reproductible.",
      "example": "Pour une commande de gâteau : confirmer la demande, acheter les ingrédients, produire, contrôler, emballer et remettre au client.",
      "exercise": "Établis un processus en six étapes pour traiter une commande en ligne.",
      "correction": "Réception, confirmation et paiement selon les règles, préparation, contrôle, expédition/remise, suivi et gestion d’un éventuel problème.",
      "quiz_question": "Pourquoi formaliser les étapes d’un processus ?",
      "quiz_answer": "Pour réduire les erreurs et rendre le service reproductible."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Comprendre les bases juridiques et éthiques",
      "position": 12,
      "month_number": 4,
      "summary": "Identifier obligations, contrats, données et pratiques loyales.",
      "objectives": [
        "Identifier obligations, contrats, données et pratiques loyales."
      ],
      "content_md": "## Objectifs\nIdentifier obligations, contrats, données et pratiques loyales.\n\n## Cours\nUne activité doit respecter les règles locales : forme juridique, autorisations, fiscalité, droit du travail, protection des consommateurs et données personnelles. L’éthique implique transparence, honnêteté et absence de promesses trompeuses.\n\n## Exemple expliqué\nUne boutique annonce le prix total et les conditions de retour avant l’achat.\n\n## Exercice pratique\nCite trois vérifications à faire avant de vendre un produit alimentaire.\n\n## Corrigé détaillé\nVérifier autorisations et normes sanitaires applicables, étiquetage et traçabilité, conditions de conservation et information exacte du consommateur. Se renseigner auprès des autorités compétentes.\n\n## Vérification des acquis\n**Question :** Pourquoi une promesse commerciale doit-elle être vérifiable ?\n\n**Réponse attendue :** Pour ne pas tromper le client et préserver la confiance.",
      "example": "Une boutique annonce le prix total et les conditions de retour avant l’achat.",
      "exercise": "Cite trois vérifications à faire avant de vendre un produit alimentaire.",
      "correction": "Vérifier autorisations et normes sanitaires applicables, étiquetage et traçabilité, conditions de conservation et information exacte du consommateur. Se renseigner auprès des autorités compétentes.",
      "quiz_question": "Pourquoi une promesse commerciale doit-elle être vérifiable ?",
      "quiz_answer": "Pour ne pas tromper le client et préserver la confiance."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Construire une marque et un message",
      "position": 13,
      "month_number": 5,
      "summary": "Choisir une identité claire et cohérente.",
      "objectives": [
        "Choisir une identité claire et cohérente."
      ],
      "content_md": "## Objectifs\nChoisir une identité claire et cohérente.\n\n## Cours\nUne marque aide à reconnaître une offre. Son nom, son identité visuelle, son ton et sa promesse doivent correspondre à l’expérience réelle. Un message efficace est simple, concret et adapté au public.\n\n## Exemple expliqué\nUn atelier local peut mettre en avant la réparation durable, des délais annoncés et des tarifs transparents.\n\n## Exercice pratique\nRédige un message de présentation de 25 mots pour une petite boulangerie.\n\n## Corrigé détaillé\nExemple : « Du pain préparé chaque matin avec des ingrédients clairement indiqués, des formats variés et des commandes simples pour le quartier. »\n\n## Vérification des acquis\n**Question :** Une marque peut-elle promettre une qualité qu’elle ne garantit pas ?\n\n**Réponse attendue :** Non, la promesse doit correspondre à l’expérience réellement fournie.",
      "example": "Un atelier local peut mettre en avant la réparation durable, des délais annoncés et des tarifs transparents.",
      "exercise": "Rédige un message de présentation de 25 mots pour une petite boulangerie.",
      "correction": "Exemple : « Du pain préparé chaque matin avec des ingrédients clairement indiqués, des formats variés et des commandes simples pour le quartier. »",
      "quiz_question": "Une marque peut-elle promettre une qualité qu’elle ne garantit pas ?",
      "quiz_answer": "Non, la promesse doit correspondre à l’expérience réellement fournie."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Communiquer et choisir ses canaux",
      "position": 14,
      "month_number": 5,
      "summary": "Adapter le canal au public et mesurer les retours.",
      "objectives": [
        "Adapter le canal au public et mesurer les retours."
      ],
      "content_md": "## Objectifs\nAdapter le canal au public et mesurer les retours.\n\n## Cours\nLes canaux incluent présence physique, bouche-à-oreille, affiches, site et réseaux sociaux. On choisit selon les habitudes du public, le coût, l’accessibilité et la possibilité de mesurer les résultats.\n\n## Exemple expliqué\nUne affiche près d’un campus peut être plus pertinente qu’une campagne nationale pour un service local.\n\n## Exercice pratique\nChoisis deux canaux pour promouvoir un cours de quartier et justifie-les.\n\n## Corrigé détaillé\nAffiches auprès des lieux fréquentés et groupe d’information local avec autorisation ; mesurer les demandes et inscriptions attribuées à chaque canal.\n\n## Vérification des acquis\n**Question :** Quel indicateur permet de comparer le coût d’acquisition de deux canaux ?\n\n**Réponse attendue :** Le coût par client acquis.",
      "example": "Une affiche près d’un campus peut être plus pertinente qu’une campagne nationale pour un service local.",
      "exercise": "Choisis deux canaux pour promouvoir un cours de quartier et justifie-les.",
      "correction": "Affiches auprès des lieux fréquentés et groupe d’information local avec autorisation ; mesurer les demandes et inscriptions attribuées à chaque canal.",
      "quiz_question": "Quel indicateur permet de comparer le coût d’acquisition de deux canaux ?",
      "quiz_answer": "Le coût par client acquis."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Vendre et fidéliser avec respect",
      "position": 15,
      "month_number": 6,
      "summary": "Écouter, présenter l’offre, répondre et assurer le suivi.",
      "objectives": [
        "Écouter, présenter l’offre, répondre et assurer le suivi."
      ],
      "content_md": "## Objectifs\nÉcouter, présenter l’offre, répondre et assurer le suivi.\n\n## Cours\nUne vente éthique clarifie le besoin, présente les limites et le prix total, répond aux questions et laisse le choix. La fidélisation dépend de la qualité, de la fiabilité et du traitement des réclamations.\n\n## Exemple expliqué\nSi un service ne peut pas respecter un délai, prévenir le client avant la commande est plus responsable que promettre l’impossible.\n\n## Exercice pratique\nDécris une réponse professionnelle à un client mécontent qui a reçu sa commande en retard.\n\n## Corrigé détaillé\nReconnaître le retard, écouter les faits, présenter des excuses sans rejeter la faute, proposer une solution conforme aux engagements et expliquer comment éviter la répétition.\n\n## Vérification des acquis\n**Question :** Quel comportement renforce durablement la confiance ?\n\n**Réponse attendue :** La transparence et le respect des engagements.",
      "example": "Si un service ne peut pas respecter un délai, prévenir le client avant la commande est plus responsable que promettre l’impossible.",
      "exercise": "Décris une réponse professionnelle à un client mécontent qui a reçu sa commande en retard.",
      "correction": "Reconnaître le retard, écouter les faits, présenter des excuses sans rejeter la faute, proposer une solution conforme aux engagements et expliquer comment éviter la répétition.",
      "quiz_question": "Quel comportement renforce durablement la confiance ?",
      "quiz_answer": "La transparence et le respect des engagements."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Mesurer les résultats et améliorer",
      "position": 16,
      "month_number": 6,
      "summary": "Choisir des indicateurs et apprendre des résultats.",
      "objectives": [
        "Choisir des indicateurs et apprendre des résultats."
      ],
      "content_md": "## Objectifs\nChoisir des indicateurs et apprendre des résultats.\n\n## Cours\nUn indicateur doit être lié à un objectif : ventes, marge, retours, satisfaction, délai ou taux de réachat. Un tableau de bord suit peu d’indicateurs utiles et déclenche des décisions concrètes.\n\n## Exemple expliqué\nSi beaucoup de visiteurs consultent une offre mais peu demandent un devis, il faut examiner la clarté du prix et de l’appel à l’action.\n\n## Exercice pratique\nChoisis trois indicateurs pour un service de livraison et explique leur utilité.\n\n## Corrigé détaillé\nLivraisons à l’heure (fiabilité), coût par livraison (efficacité), satisfaction ou réclamations (qualité). Les suivre chaque semaine permet d’ajuster le processus.\n\n## Vérification des acquis\n**Question :** Pourquoi éviter de suivre trop d’indicateurs ?\n\n**Réponse attendue :** Parce qu’un tableau trop chargé masque les priorités et complique les décisions.",
      "example": "Si beaucoup de visiteurs consultent une offre mais peu demandent un devis, il faut examiner la clarté du prix et de l’appel à l’action.",
      "exercise": "Choisis trois indicateurs pour un service de livraison et explique leur utilité.",
      "correction": "Livraisons à l’heure (fiabilité), coût par livraison (efficacité), satisfaction ou réclamations (qualité). Les suivre chaque semaine permet d’ajuster le processus.",
      "quiz_question": "Pourquoi éviter de suivre trop d’indicateurs ?",
      "quiz_answer": "Parce qu’un tableau trop chargé masque les priorités et complique les décisions."
    },
    {
      "domain_slug": "entrepreneuriat",
      "title": "Présenter un plan d’affaires synthétique",
      "position": 17,
      "month_number": 6,
      "summary": "Assembler problème, solution, marché, opérations et finances.",
      "objectives": [
        "Assembler problème, solution, marché, opérations et finances."
      ],
      "content_md": "## Objectifs\nAssembler problème, solution, marché, opérations et finances.\n\n## Cours\nUn plan d’affaires présente le besoin, la cible, l’offre, la concurrence, le modèle de revenus, les moyens, les risques et les prévisions. Les hypothèses doivent être explicites et révisables.\n\n## Exemple expliqué\nUn plan de trois pages peut résumer un service local avant une présentation à un partenaire.\n\n## Exercice pratique\nPrépare le plan en huit rubriques d’une petite activité de vente de fruits.\n\n## Corrigé détaillé\nRésumé, problème, clientèle, proposition de valeur, étude de marché, opérations, budget et trésorerie, risques et étapes. Chaque chiffre doit être relié à une hypothèse.\n\n## Vérification des acquis\n**Question :** Quel est le rôle principal d’un plan d’affaires ?\n\n**Réponse attendue :** Organiser et tester la cohérence du projet et communiquer ses hypothèses aux partenaires.",
      "example": "Un plan de trois pages peut résumer un service local avant une présentation à un partenaire.",
      "exercise": "Prépare le plan en huit rubriques d’une petite activité de vente de fruits.",
      "correction": "Résumé, problème, clientèle, proposition de valeur, étude de marché, opérations, budget et trésorerie, risques et étapes. Chaque chiffre doit être relié à une hypothèse.",
      "quiz_question": "Quel est le rôle principal d’un plan d’affaires ?",
      "quiz_answer": "Organiser et tester la cohérence du projet et communiquer ses hypothèses aux partenaires."
    },
    {
      "domain_slug": "langues",
      "title": "Alphabet et sons essentiels en anglais",
      "position": 1,
      "month_number": 1,
      "summary": "Reconnaître l’alphabet anglais et quelques différences de sons.",
      "objectives": [
        "Reconnaître l’alphabet anglais et quelques différences de sons."
      ],
      "content_md": "## Objectifs\nReconnaître l’alphabet anglais et quelques différences de sons.\n\n## Cours\nL’anglais utilise 26 lettres. Le nom d’une lettre ne correspond pas toujours au son qu’elle produit dans un mot. Écouter, répéter et comparer des exemples aide à progresser. Les voyelles peuvent avoir plusieurs sons.\n\n## Exemple expliqué\nLe son de la lettre A dans « name » diffère de celui dans « cat ».\n\n## Exercice pratique\nÉpelle ton prénom en anglais et note trois mots contenant la lettre A.\n\n## Corrigé détaillé\nÉpeler consiste à donner le nom anglais de chaque lettre ; pour les mots, apprendre la prononciation complète plutôt que déduire le son depuis l’orthographe.\n\n## Vérification des acquis\n**Question :** Combien de lettres compte l’alphabet anglais ?\n\n**Réponse attendue :** 26.",
      "example": "Le son de la lettre A dans « name » diffère de celui dans « cat ».",
      "exercise": "Épelle ton prénom en anglais et note trois mots contenant la lettre A.",
      "correction": "Épeler consiste à donner le nom anglais de chaque lettre ; pour les mots, apprendre la prononciation complète plutôt que déduire le son depuis l’orthographe.",
      "quiz_question": "Combien de lettres compte l’alphabet anglais ?",
      "quiz_answer": "26."
    },
    {
      "domain_slug": "langues",
      "title": "Salutations et présentation",
      "position": 2,
      "month_number": 1,
      "summary": "Saluer, se présenter et demander des informations simples.",
      "objectives": [
        "Saluer, se présenter et demander des informations simples."
      ],
      "content_md": "## Objectifs\nSaluer, se présenter et demander des informations simples.\n\n## Cours\nLes expressions courantes incluent Hello, Good morning, My name is…, I am from…, Nice to meet you. Les questions peuvent commencer par What, Where, How ou Who.\n\n## Exemple expliqué\nA: Hello, what is your name? B: My name is Lina. Nice to meet you.\n\n## Exercice pratique\nÉcris un dialogue de quatre répliques pour deux personnes qui se rencontrent.\n\n## Corrigé détaillé\nExemple : Hello! / Hi! What is your name? / I’m Tiana. And you? / I’m Alex. Nice to meet you.\n\n## Vérification des acquis\n**Question :** Quelle question demande le nom d’une personne ?\n\n**Réponse attendue :** What is your name?",
      "example": "A: Hello, what is your name? B: My name is Lina. Nice to meet you.",
      "exercise": "Écris un dialogue de quatre répliques pour deux personnes qui se rencontrent.",
      "correction": "Exemple : Hello! / Hi! What is your name? / I’m Tiana. And you? / I’m Alex. Nice to meet you.",
      "quiz_question": "Quelle question demande le nom d’une personne ?",
      "quiz_answer": "What is your name?"
    },
    {
      "domain_slug": "langues",
      "title": "Pronoms personnels et verbe be",
      "position": 3,
      "month_number": 1,
      "summary": "Utiliser I, you, he, she, it, we, they avec am/is/are.",
      "objectives": [
        "Utiliser I, you, he, she, it, we, they avec am/is/are."
      ],
      "content_md": "## Objectifs\nUtiliser I, you, he, she, it, we, they avec am/is/are.\n\n## Cours\nLe verbe be sert à identifier, décrire et situer. Formes : I am, you are, he/she/it is, we/they are. La négation ajoute not ; l’interrogation place be avant le sujet.\n\n## Exemple expliqué\nShe is a student. They are friends. Are you ready?\n\n## Exercice pratique\nComplète : I __ happy. He __ at school. We __ ready.\n\n## Corrigé détaillé\nI am happy. He is at school. We are ready. Le sujet détermine la forme de be.\n\n## Vérification des acquis\n**Question :** Quelle forme de be accompagne « they » ?\n\n**Réponse attendue :** Are.",
      "example": "She is a student. They are friends. Are you ready?",
      "exercise": "Complète : I __ happy. He __ at school. We __ ready.",
      "correction": "I am happy. He is at school. We are ready. Le sujet détermine la forme de be.",
      "quiz_question": "Quelle forme de be accompagne « they » ?",
      "quiz_answer": "Are."
    },
    {
      "domain_slug": "langues",
      "title": "Articles, noms et pluriels",
      "position": 4,
      "month_number": 2,
      "summary": "Employer a, an, the et former les pluriels usuels.",
      "objectives": [
        "Employer a, an, the et former les pluriels usuels."
      ],
      "content_md": "## Objectifs\nEmployer a, an, the et former les pluriels usuels.\n\n## Cours\nA s’emploie devant un son consonne ; an devant un son voyelle. The désigne quelque chose d’identifié. Beaucoup de noms prennent -s au pluriel, mais certains sont irréguliers.\n\n## Exemple expliqué\na book, an apple, the teacher, two boxes, three children.\n\n## Exercice pratique\nCorrige : « She has an book and two pen. »\n\n## Corrigé détaillé\nShe has a book and two pens. Book commence par un son consonne ; pen prend -s au pluriel.\n\n## Vérification des acquis\n**Question :** Quel article indéfini précède généralement un son voyelle ?\n\n**Réponse attendue :** An.",
      "example": "a book, an apple, the teacher, two boxes, three children.",
      "exercise": "Corrige : « She has an book and two pen. »",
      "correction": "She has a book and two pens. Book commence par un son consonne ; pen prend -s au pluriel.",
      "quiz_question": "Quel article indéfini précède généralement un son voyelle ?",
      "quiz_answer": "An."
    },
    {
      "domain_slug": "langues",
      "title": "Présent simple et habitudes",
      "position": 5,
      "month_number": 2,
      "summary": "Décrire routines et faits généraux au présent simple.",
      "objectives": [
        "Décrire routines et faits généraux au présent simple."
      ],
      "content_md": "## Objectifs\nDécrire routines et faits généraux au présent simple.\n\n## Cours\nLe présent simple décrit habitudes et vérités générales. À la troisième personne du singulier, le verbe prend souvent -s. Les questions utilisent do/does ; la négation utilise do not/does not.\n\n## Exemple expliqué\nI study every day. She studies every day. Does he work here?\n\n## Exercice pratique\nTransforme « They play football » avec « she », puis forme une question.\n\n## Corrigé détaillé\nShe plays football. Does she play football? Après does, le verbe revient à sa forme de base.\n\n## Vérification des acquis\n**Question :** Quel auxiliaire utilise-t-on avec he/she/it dans une question au présent simple ?\n\n**Réponse attendue :** Does.",
      "example": "I study every day. She studies every day. Does he work here?",
      "exercise": "Transforme « They play football » avec « she », puis forme une question.",
      "correction": "She plays football. Does she play football? Après does, le verbe revient à sa forme de base.",
      "quiz_question": "Quel auxiliaire utilise-t-on avec he/she/it dans une question au présent simple ?",
      "quiz_answer": "Does."
    },
    {
      "domain_slug": "langues",
      "title": "Questions et mots interrogatifs",
      "position": 6,
      "month_number": 2,
      "summary": "Poser des questions claires avec what, where, when, why, who et how.",
      "objectives": [
        "Poser des questions claires avec what, where, when, why, who et how."
      ],
      "content_md": "## Objectifs\nPoser des questions claires avec what, where, when, why, who et how.\n\n## Cours\nLes mots interrogatifs précisent l’information recherchée. La structure courante est mot interrogatif + auxiliaire + sujet + verbe, ou mot interrogatif + be + sujet.\n\n## Exemple expliqué\nWhere do you live? What time is it? Why are you learning English?\n\n## Exercice pratique\nForme une question pour demander le lieu, l’heure et la raison d’une activité.\n\n## Corrigé détaillé\nWhere do you study? What time does the class start? Why do you practise English? L’auxiliaire dépend du temps et du sujet.\n\n## Vérification des acquis\n**Question :** Quel mot interrogatif demande une raison ?\n\n**Réponse attendue :** Why.",
      "example": "Where do you live? What time is it? Why are you learning English?",
      "exercise": "Forme une question pour demander le lieu, l’heure et la raison d’une activité.",
      "correction": "Where do you study? What time does the class start? Why do you practise English? L’auxiliaire dépend du temps et du sujet.",
      "quiz_question": "Quel mot interrogatif demande une raison ?",
      "quiz_answer": "Why."
    },
    {
      "domain_slug": "langues",
      "title": "Présent continu",
      "position": 7,
      "month_number": 3,
      "summary": "Décrire une action en cours avec be + verbe-ing.",
      "objectives": [
        "Décrire une action en cours avec be + verbe-ing."
      ],
      "content_md": "## Objectifs\nDécrire une action en cours avec be + verbe-ing.\n\n## Cours\nLe présent continu utilise am/is/are + forme en -ing. Il décrit une action en cours ou une situation temporaire. Il se distingue du présent simple qui décrit les habitudes.\n\n## Exemple expliqué\nI am reading now. She is working this week.\n\n## Exercice pratique\nMets au présent continu : « They study English now ».\n\n## Corrigé détaillé\nThey are studying English now. Are s’accorde avec they et study devient studying.\n\n## Vérification des acquis\n**Question :** Quel auxiliaire précède le verbe en -ing ?\n\n**Réponse attendue :** Am, is ou are.",
      "example": "I am reading now. She is working this week.",
      "exercise": "Mets au présent continu : « They study English now ».",
      "correction": "They are studying English now. Are s’accorde avec they et study devient studying.",
      "quiz_question": "Quel auxiliaire précède le verbe en -ing ?",
      "quiz_answer": "Am, is ou are."
    },
    {
      "domain_slug": "langues",
      "title": "Prépositions de lieu et de temps",
      "position": 8,
      "month_number": 3,
      "summary": "Employer in, on, at et les prépositions de position courantes.",
      "objectives": [
        "Employer in, on, at et les prépositions de position courantes."
      ],
      "content_md": "## Objectifs\nEmployer in, on, at et les prépositions de position courantes.\n\n## Cours\nIn indique souvent un espace ou une période ; on une surface ou un jour ; at un point précis ou une heure. Les usages ont des exceptions et s’apprennent avec des exemples.\n\n## Exemple expliqué\nin the room, on the table, at 8 o’clock, on Monday, in July.\n\n## Exercice pratique\nComplète : __ Monday, __ the morning, __ 7:30, __ the table.\n\n## Corrigé détaillé\nOn Monday, in the morning, at 7:30, on the table. La préposition dépend du type de repère.\n\n## Vérification des acquis\n**Question :** Quelle préposition accompagne souvent une heure précise ?\n\n**Réponse attendue :** At.",
      "example": "in the room, on the table, at 8 o’clock, on Monday, in July.",
      "exercise": "Complète : __ Monday, __ the morning, __ 7:30, __ the table.",
      "correction": "On Monday, in the morning, at 7:30, on the table. La préposition dépend du type de repère.",
      "quiz_question": "Quelle préposition accompagne souvent une heure précise ?",
      "quiz_answer": "At."
    },
    {
      "domain_slug": "langues",
      "title": "Passé simple des verbes réguliers",
      "position": 9,
      "month_number": 3,
      "summary": "Raconter un événement terminé avec le prétérit régulier.",
      "objectives": [
        "Raconter un événement terminé avec le prétérit régulier."
      ],
      "content_md": "## Objectifs\nRaconter un événement terminé avec le prétérit régulier.\n\n## Cours\nLe prétérit régulier ajoute généralement -ed au verbe. Les formes négatives et interrogatives utilisent did/did not + base verbale. La prononciation de -ed varie selon le son final.\n\n## Exemple expliqué\nI visited my aunt yesterday. Did you visit her? I did not visit her.\n\n## Exercice pratique\nTransforme « We watch a film » au passé puis pose une question.\n\n## Corrigé détaillé\nWe watched a film yesterday. Did we watch a film? Après did, on utilise watch et non watched.\n\n## Vérification des acquis\n**Question :** Quel auxiliaire sert à former une question au prétérit ?\n\n**Réponse attendue :** Did.",
      "example": "I visited my aunt yesterday. Did you visit her? I did not visit her.",
      "exercise": "Transforme « We watch a film » au passé puis pose une question.",
      "correction": "We watched a film yesterday. Did we watch a film? Après did, on utilise watch et non watched.",
      "quiz_question": "Quel auxiliaire sert à former une question au prétérit ?",
      "quiz_answer": "Did."
    },
    {
      "domain_slug": "langues",
      "title": "Verbes irréguliers fréquents",
      "position": 10,
      "month_number": 4,
      "summary": "Mémoriser les formes de base et de passé de verbes usuels.",
      "objectives": [
        "Mémoriser les formes de base et de passé de verbes usuels."
      ],
      "content_md": "## Objectifs\nMémoriser les formes de base et de passé de verbes usuels.\n\n## Cours\nLes verbes irréguliers ne suivent pas la règle -ed. Il faut apprendre leurs formes en contexte : go/went, have/had, see/saw, make/made, take/took.\n\n## Exemple expliqué\nYesterday I went to school. Last week we saw a new film.\n\n## Exercice pratique\nÉcris trois phrases au passé avec go, have et see.\n\n## Corrigé détaillé\nI went home. I had a lesson. I saw my friend. Les formes de passé sont went, had et saw.\n\n## Vérification des acquis\n**Question :** Quel est le prétérit de « go » ?\n\n**Réponse attendue :** Went.",
      "example": "Yesterday I went to school. Last week we saw a new film.",
      "exercise": "Écris trois phrases au passé avec go, have et see.",
      "correction": "I went home. I had a lesson. I saw my friend. Les formes de passé sont went, had et saw.",
      "quiz_question": "Quel est le prétérit de « go » ?",
      "quiz_answer": "Went."
    },
    {
      "domain_slug": "langues",
      "title": "Futur avec going to et will",
      "position": 11,
      "month_number": 4,
      "summary": "Exprimer intention, plan et décision future.",
      "objectives": [
        "Exprimer intention, plan et décision future."
      ],
      "content_md": "## Objectifs\nExprimer intention, plan et décision future.\n\n## Cours\nGoing to sert souvent à parler d’un projet ou d’une intention ; will peut exprimer une décision spontanée, une promesse ou une prédiction. Le contexte compte.\n\n## Exemple expliqué\nI am going to study tonight. I will help you.\n\n## Exercice pratique\nChoisis une forme pour un plan déjà décidé et une décision prise au moment de parler.\n\n## Corrigé détaillé\nPlan : I am going to visit my cousin on Saturday. Décision immédiate : I will answer the phone.\n\n## Vérification des acquis\n**Question :** Quelle forme exprime souvent une intention déjà prévue ?\n\n**Réponse attendue :** Be going to.",
      "example": "I am going to study tonight. I will help you.",
      "exercise": "Choisis une forme pour un plan déjà décidé et une décision prise au moment de parler.",
      "correction": "Plan : I am going to visit my cousin on Saturday. Décision immédiate : I will answer the phone.",
      "quiz_question": "Quelle forme exprime souvent une intention déjà prévue ?",
      "quiz_answer": "Be going to."
    },
    {
      "domain_slug": "langues",
      "title": "Exprimer capacité, obligation et conseil",
      "position": 12,
      "month_number": 4,
      "summary": "Employer can, must, have to et should.",
      "objectives": [
        "Employer can, must, have to et should."
      ],
      "content_md": "## Objectifs\nEmployer can, must, have to et should.\n\n## Cours\nCan exprime capacité ou permission ; must une obligation forte ; have to une nécessité ; should un conseil. Les modaux sont suivis de la base verbale.\n\n## Exemple expliqué\nYou can swim. You must wear a seat belt. You should rest.\n\n## Exercice pratique\nÉcris une phrase pour une capacité, une règle et un conseil.\n\n## Corrigé détaillé\nI can cook. Students must respect the rules. You should review your notes. Après un modal, le verbe reste à la base.\n\n## Vérification des acquis\n**Question :** Quel modal sert à donner un conseil ?\n\n**Réponse attendue :** Should.",
      "example": "You can swim. You must wear a seat belt. You should rest.",
      "exercise": "Écris une phrase pour une capacité, une règle et un conseil.",
      "correction": "I can cook. Students must respect the rules. You should review your notes. Après un modal, le verbe reste à la base.",
      "quiz_question": "Quel modal sert à donner un conseil ?",
      "quiz_answer": "Should."
    },
    {
      "domain_slug": "langues",
      "title": "Comparer et décrire",
      "position": 13,
      "month_number": 5,
      "summary": "Utiliser comparatifs, superlatifs et adjectifs descriptifs.",
      "objectives": [
        "Utiliser comparatifs, superlatifs et adjectifs descriptifs."
      ],
      "content_md": "## Objectifs\nUtiliser comparatifs, superlatifs et adjectifs descriptifs.\n\n## Cours\nLes adjectifs courts prennent souvent -er et -est ; les adjectifs longs utilisent more et most. Les formes irrégulières incluent good/better/best. Comparer exige d’identifier le critère.\n\n## Exemple expliqué\nThis book is cheaper than that one. It is the most interesting chapter.\n\n## Exercice pratique\nCompare deux villes avec deux adjectifs et écris un superlatif.\n\n## Corrigé détaillé\nAntananarivo is busier than my village. This is the most useful app. Les formes doivent correspondre à l’adjectif.\n\n## Vérification des acquis\n**Question :** Quel est le comparatif de « good » ?\n\n**Réponse attendue :** Better.",
      "example": "This book is cheaper than that one. It is the most interesting chapter.",
      "exercise": "Compare deux villes avec deux adjectifs et écris un superlatif.",
      "correction": "Antananarivo is busier than my village. This is the most useful app. Les formes doivent correspondre à l’adjectif.",
      "quiz_question": "Quel est le comparatif de « good » ?",
      "quiz_answer": "Better."
    },
    {
      "domain_slug": "langues",
      "title": "Lire un texte court avec stratégie",
      "position": 14,
      "month_number": 5,
      "summary": "Repérer idée principale, détails et mots inconnus.",
      "objectives": [
        "Repérer idée principale, détails et mots inconnus."
      ],
      "content_md": "## Objectifs\nRepérer idée principale, détails et mots inconnus.\n\n## Cours\nAvant de lire, observer le titre et le contexte. Pendant la lecture, chercher l’idée principale, les noms, dates et connecteurs. Déduire un mot inconnu grâce au contexte puis vérifier.\n\n## Exemple expliqué\nDans un texte sur une journée d’école, les mots first, then et finally indiquent l’ordre des actions.\n\n## Exercice pratique\nLis un court paragraphe de ton choix et résume-le en une phrase, puis relève deux détails.\n\n## Corrigé détaillé\nUn bon résumé exprime le sujet principal sans recopier tout le texte ; les détails doivent être explicitement présents dans le passage.\n\n## Vérification des acquis\n**Question :** Quel est l’objectif d’un résumé ?\n\n**Réponse attendue :** Restituer l’idée essentielle de façon concise.",
      "example": "Dans un texte sur une journée d’école, les mots first, then et finally indiquent l’ordre des actions.",
      "exercise": "Lis un court paragraphe de ton choix et résume-le en une phrase, puis relève deux détails.",
      "correction": "Un bon résumé exprime le sujet principal sans recopier tout le texte ; les détails doivent être explicitement présents dans le passage.",
      "quiz_question": "Quel est l’objectif d’un résumé ?",
      "quiz_answer": "Restituer l’idée essentielle de façon concise."
    },
    {
      "domain_slug": "langues",
      "title": "Écrire un e-mail simple et poli",
      "position": 15,
      "month_number": 6,
      "summary": "Organiser un message avec objet, salutation, demande et formule finale.",
      "objectives": [
        "Organiser un message avec objet, salutation, demande et formule finale."
      ],
      "content_md": "## Objectifs\nOrganiser un message avec objet, salutation, demande et formule finale.\n\n## Cours\nUn e-mail clair comporte un objet précis, une salutation adaptée, un message organisé, une demande explicite et une formule de clôture. Le ton dépend du destinataire.\n\n## Exemple expliqué\nSubject: Meeting request. Dear Ms Lee, Could we meet on Tuesday? Kind regards, …\n\n## Exercice pratique\nRédige un e-mail de cinq phrases pour demander une information sur un cours.\n\n## Corrigé détaillé\nObjet précis ; salutation ; présentation ; question claire ; remerciement et clôture. Exemple : « Could you tell me the class schedule? »\n\n## Vérification des acquis\n**Question :** Quel élément aide le destinataire à comprendre immédiatement le sujet ?\n\n**Réponse attendue :** L’objet du message.",
      "example": "Subject: Meeting request. Dear Ms Lee, Could we meet on Tuesday? Kind regards, …",
      "exercise": "Rédige un e-mail de cinq phrases pour demander une information sur un cours.",
      "correction": "Objet précis ; salutation ; présentation ; question claire ; remerciement et clôture. Exemple : « Could you tell me the class schedule? »",
      "quiz_question": "Quel élément aide le destinataire à comprendre immédiatement le sujet ?",
      "quiz_answer": "L’objet du message."
    },
    {
      "domain_slug": "langues",
      "title": "Conversation, opinion et bilan",
      "position": 16,
      "month_number": 6,
      "summary": "Participer à un échange et exprimer un avis avec justification.",
      "objectives": [
        "Participer à un échange et exprimer un avis avec justification."
      ],
      "content_md": "## Objectifs\nParticiper à un échange et exprimer un avis avec justification.\n\n## Cours\nPour donner son avis : I think…, In my opinion… Pour nuancer : however, because, for example. Une conversation équilibrée écoute l’autre, demande des précisions et justifie ses idées.\n\n## Exemple expliqué\nI think online learning is useful because it is flexible. However, students also need practice.\n\n## Exercice pratique\nÉcris un avis de quatre phrases sur l’apprentissage en ligne avec une raison et une nuance.\n\n## Corrigé détaillé\nExemple : I think online learning is useful because it saves travel time. However, it requires discipline. Students should plan their study time.\n\n## Vérification des acquis\n**Question :** Quel connecteur introduit souvent une opposition ?\n\n**Réponse attendue :** However.",
      "example": "I think online learning is useful because it is flexible. However, students also need practice.",
      "exercise": "Écris un avis de quatre phrases sur l’apprentissage en ligne avec une raison et une nuance.",
      "correction": "Exemple : I think online learning is useful because it saves travel time. However, it requires discipline. Students should plan their study time.",
      "quiz_question": "Quel connecteur introduit souvent une opposition ?",
      "quiz_answer": "However."
    },
    {
      "domain_slug": "sciences",
      "title": "La démarche scientifique",
      "position": 1,
      "month_number": 1,
      "summary": "Formuler une question, une hypothèse et un protocole vérifiable.",
      "objectives": [
        "Formuler une question, une hypothèse et un protocole vérifiable."
      ],
      "content_md": "## Objectifs\nFormuler une question, une hypothèse et un protocole vérifiable.\n\n## Cours\nLa démarche scientifique part d’une question précise. Une hypothèse propose une explication testable. Un protocole décrit les variables, les mesures, le matériel et les conditions. Les résultats doivent pouvoir être discutés et reproduits.\n\n## Exemple expliqué\nPour tester l’effet de la lumière sur une plante, garder l’eau et le sol identiques et faire varier l’exposition lumineuse.\n\n## Exercice pratique\nPropose une expérience simple pour tester si la température influence la dissolution du sucre.\n\n## Corrigé détaillé\nUtiliser des volumes d’eau égaux, des masses de sucre égales et des températures différentes ; mélanger de façon identique et mesurer le temps de dissolution. La température est la variable testée.\n\n## Vérification des acquis\n**Question :** Pourquoi ne faire varier qu’une variable principale à la fois ?\n\n**Réponse attendue :** Pour mieux attribuer les différences observées à cette variable.",
      "example": "Pour tester l’effet de la lumière sur une plante, garder l’eau et le sol identiques et faire varier l’exposition lumineuse.",
      "exercise": "Propose une expérience simple pour tester si la température influence la dissolution du sucre.",
      "correction": "Utiliser des volumes d’eau égaux, des masses de sucre égales et des températures différentes ; mélanger de façon identique et mesurer le temps de dissolution. La température est la variable testée.",
      "quiz_question": "Pourquoi ne faire varier qu’une variable principale à la fois ?",
      "quiz_answer": "Pour mieux attribuer les différences observées à cette variable."
    },
    {
      "domain_slug": "sciences",
      "title": "Mesures, unités et incertitudes",
      "position": 2,
      "month_number": 1,
      "summary": "Choisir une unité et comprendre la précision d’une mesure.",
      "objectives": [
        "Choisir une unité et comprendre la précision d’une mesure."
      ],
      "content_md": "## Objectifs\nChoisir une unité et comprendre la précision d’une mesure.\n\n## Cours\nUne mesure associe une valeur et une unité. Le système international utilise notamment mètre, kilogramme, seconde, kelvin et ampère. Toute mesure comporte une incertitude liée à l’instrument et à la méthode.\n\n## Exemple expliqué\nUne règle graduée au millimètre ne justifie pas d’annoncer une longueur avec une précision infinie.\n\n## Exercice pratique\nMesure une longueur avec une règle et explique pourquoi deux personnes peuvent obtenir des valeurs légèrement différentes.\n\n## Corrigé détaillé\nLa lecture dépend de l’alignement, de l’épaisseur du trait et de la résolution de la règle. Il faut annoncer une valeur cohérente avec la précision de l’instrument.\n\n## Vérification des acquis\n**Question :** Pourquoi écrire l’unité après une valeur ?\n\n**Réponse attendue :** Pour préciser la grandeur mesurée et éviter les ambiguïtés.",
      "example": "Une règle graduée au millimètre ne justifie pas d’annoncer une longueur avec une précision infinie.",
      "exercise": "Mesure une longueur avec une règle et explique pourquoi deux personnes peuvent obtenir des valeurs légèrement différentes.",
      "correction": "La lecture dépend de l’alignement, de l’épaisseur du trait et de la résolution de la règle. Il faut annoncer une valeur cohérente avec la précision de l’instrument.",
      "quiz_question": "Pourquoi écrire l’unité après une valeur ?",
      "quiz_answer": "Pour préciser la grandeur mesurée et éviter les ambiguïtés."
    },
    {
      "domain_slug": "sciences",
      "title": "Matière et états physiques",
      "position": 3,
      "month_number": 1,
      "summary": "Décrire solide, liquide et gaz à l’échelle macroscopique.",
      "objectives": [
        "Décrire solide, liquide et gaz à l’échelle macroscopique."
      ],
      "content_md": "## Objectifs\nDécrire solide, liquide et gaz à l’échelle macroscopique.\n\n## Cours\nUn solide garde généralement sa forme ; un liquide prend la forme du récipient ; un gaz occupe le volume disponible. Les changements d’état incluent fusion, solidification, vaporisation et condensation.\n\n## Exemple expliqué\nLa glace fond en eau liquide ; l’eau liquide se vaporise en vapeur d’eau.\n\n## Exercice pratique\nClasse fusion, évaporation et condensation comme changements d’état et indique le sens.\n\n## Corrigé détaillé\nFusion : solide vers liquide ; évaporation : liquide vers gaz ; condensation : gaz vers liquide.\n\n## Vérification des acquis\n**Question :** Comment appelle-t-on le passage du liquide au gaz ?\n\n**Réponse attendue :** La vaporisation.",
      "example": "La glace fond en eau liquide ; l’eau liquide se vaporise en vapeur d’eau.",
      "exercise": "Classe fusion, évaporation et condensation comme changements d’état et indique le sens.",
      "correction": "Fusion : solide vers liquide ; évaporation : liquide vers gaz ; condensation : gaz vers liquide.",
      "quiz_question": "Comment appelle-t-on le passage du liquide au gaz ?",
      "quiz_answer": "La vaporisation."
    },
    {
      "domain_slug": "sciences",
      "title": "Atomes, molécules et éléments",
      "position": 4,
      "month_number": 2,
      "summary": "Distinguer atome, molécule et élément chimique.",
      "objectives": [
        "Distinguer atome, molécule et élément chimique."
      ],
      "content_md": "## Objectifs\nDistinguer atome, molécule et élément chimique.\n\n## Cours\nUn atome est une unité de base de la matière. Un élément est défini par le nombre de protons de ses atomes. Une molécule est un assemblage d’atomes liés. Les formules indiquent les types et nombres d’atomes.\n\n## Exemple expliqué\nH₂O contient deux atomes d’hydrogène et un atome d’oxygène.\n\n## Exercice pratique\nDécris la composition de CO₂ et de O₂.\n\n## Corrigé détaillé\nCO₂ contient un carbone et deux oxygènes ; O₂ contient deux atomes d’oxygène liés. O₂ est une molécule formée d’un seul élément.\n\n## Vérification des acquis\n**Question :** Qu’est-ce qui définit un élément chimique ?\n\n**Réponse attendue :** Son nombre de protons.",
      "example": "H₂O contient deux atomes d’hydrogène et un atome d’oxygène.",
      "exercise": "Décris la composition de CO₂ et de O₂.",
      "correction": "CO₂ contient un carbone et deux oxygènes ; O₂ contient deux atomes d’oxygène liés. O₂ est une molécule formée d’un seul élément.",
      "quiz_question": "Qu’est-ce qui définit un élément chimique ?",
      "quiz_answer": "Son nombre de protons."
    },
    {
      "domain_slug": "sciences",
      "title": "Mélanges et séparation",
      "position": 5,
      "month_number": 2,
      "summary": "Identifier mélange homogène, hétérogène et méthodes de séparation.",
      "objectives": [
        "Identifier mélange homogène, hétérogène et méthodes de séparation."
      ],
      "content_md": "## Objectifs\nIdentifier mélange homogène, hétérogène et méthodes de séparation.\n\n## Cours\nUn mélange homogène présente une seule phase visible ; un mélange hétérogène en présente plusieurs. Filtration sépare un solide insoluble d’un liquide ; décantation exploite une différence de densité ; évaporation peut récupérer un soluté.\n\n## Exemple expliqué\nLe sable dans l’eau forme un mélange hétérogène que l’on peut filtrer.\n\n## Exercice pratique\nPropose une méthode pour séparer du sable et de l’eau, puis du sel dissous dans l’eau.\n\n## Corrigé détaillé\nFiltrer sable/eau retient le sable. Pour récupérer le sel, évaporer l’eau ou cristalliser la solution dans des conditions adaptées.\n\n## Vérification des acquis\n**Question :** La filtration sépare-t-elle le sel déjà dissous dans l’eau ?\n\n**Réponse attendue :** Non, les ions ou molécules dissous passent avec le liquide.",
      "example": "Le sable dans l’eau forme un mélange hétérogène que l’on peut filtrer.",
      "exercise": "Propose une méthode pour séparer du sable et de l’eau, puis du sel dissous dans l’eau.",
      "correction": "Filtrer sable/eau retient le sable. Pour récupérer le sel, évaporer l’eau ou cristalliser la solution dans des conditions adaptées.",
      "quiz_question": "La filtration sépare-t-elle le sel déjà dissous dans l’eau ?",
      "quiz_answer": "Non, les ions ou molécules dissous passent avec le liquide."
    },
    {
      "domain_slug": "sciences",
      "title": "Réactions chimiques et conservation",
      "position": 6,
      "month_number": 2,
      "summary": "Comprendre réactifs, produits et conservation des atomes.",
      "objectives": [
        "Comprendre réactifs, produits et conservation des atomes."
      ],
      "content_md": "## Objectifs\nComprendre réactifs, produits et conservation des atomes.\n\n## Cours\nUne réaction transforme des réactifs en produits. Les atomes sont réorganisés mais ne disparaissent pas. Une équation équilibrée conserve le nombre de chaque type d’atome de part et d’autre.\n\n## Exemple expliqué\n2H₂ + O₂ → 2H₂O contient quatre H et deux O de chaque côté.\n\n## Exercice pratique\nVérifie si H₂ + O₂ → H₂O est équilibrée et corrige-la.\n\n## Corrigé détaillé\nElle ne l’est pas : deux O à gauche et un à droite. Équation équilibrée : 2H₂ + O₂ → 2H₂O.\n\n## Vérification des acquis\n**Question :** Que conserve une équation chimique équilibrée ?\n\n**Réponse attendue :** Le nombre d’atomes de chaque élément.",
      "example": "2H₂ + O₂ → 2H₂O contient quatre H et deux O de chaque côté.",
      "exercise": "Vérifie si H₂ + O₂ → H₂O est équilibrée et corrige-la.",
      "correction": "Elle ne l’est pas : deux O à gauche et un à droite. Équation équilibrée : 2H₂ + O₂ → 2H₂O.",
      "quiz_question": "Que conserve une équation chimique équilibrée ?",
      "quiz_answer": "Le nombre d’atomes de chaque élément."
    },
    {
      "domain_slug": "sciences",
      "title": "Mouvement et vitesse",
      "position": 7,
      "month_number": 3,
      "summary": "Calculer une vitesse moyenne et interpréter une trajectoire.",
      "objectives": [
        "Calculer une vitesse moyenne et interpréter une trajectoire."
      ],
      "content_md": "## Objectifs\nCalculer une vitesse moyenne et interpréter une trajectoire.\n\n## Cours\nLa vitesse moyenne vaut distance parcourue divisée par durée. Il faut utiliser des unités cohérentes. Une trajectoire décrit le chemin suivi ; le mouvement dépend du référentiel choisi.\n\n## Exemple expliqué\nParcourir 100 m en 20 s donne une vitesse moyenne de 5 m/s.\n\n## Exercice pratique\nUn véhicule parcourt 150 km en 3 h. Calcule sa vitesse moyenne.\n\n## Corrigé détaillé\nv=150/3=50 km/h. Cela ne signifie pas que la vitesse a été constante à chaque instant.\n\n## Vérification des acquis\n**Question :** Quelle formule relie vitesse moyenne, distance et durée ?\n\n**Réponse attendue :** v = distance / durée.",
      "example": "Parcourir 100 m en 20 s donne une vitesse moyenne de 5 m/s.",
      "exercise": "Un véhicule parcourt 150 km en 3 h. Calcule sa vitesse moyenne.",
      "correction": "v=150/3=50 km/h. Cela ne signifie pas que la vitesse a été constante à chaque instant.",
      "quiz_question": "Quelle formule relie vitesse moyenne, distance et durée ?",
      "quiz_answer": "v = distance / durée."
    },
    {
      "domain_slug": "sciences",
      "title": "Forces et équilibre",
      "position": 8,
      "month_number": 3,
      "summary": "Identifier les forces et comprendre leurs effets.",
      "objectives": [
        "Identifier les forces et comprendre leurs effets."
      ],
      "content_md": "## Objectifs\nIdentifier les forces et comprendre leurs effets.\n\n## Cours\nUne force est une interaction caractérisée par une direction, un sens et une intensité. Les forces peuvent modifier le mouvement ou déformer un objet. À l’équilibre, la résultante des forces est nulle.\n\n## Exemple expliqué\nUn livre immobile sur une table subit son poids vers le bas et la force de support de la table vers le haut.\n\n## Exercice pratique\nNomme les deux forces principales exercées sur un livre immobile posé sur une table.\n\n## Corrigé détaillé\nLe poids exercé par la Terre vers le bas et la force de contact de la table vers le haut ; elles se compensent si le livre reste immobile.\n\n## Vérification des acquis\n**Question :** Que signifie une résultante des forces nulle ?\n\n**Réponse attendue :** Les forces se compensent ; l’accélération est nulle.",
      "example": "Un livre immobile sur une table subit son poids vers le bas et la force de support de la table vers le haut.",
      "exercise": "Nomme les deux forces principales exercées sur un livre immobile posé sur une table.",
      "correction": "Le poids exercé par la Terre vers le bas et la force de contact de la table vers le haut ; elles se compensent si le livre reste immobile.",
      "quiz_question": "Que signifie une résultante des forces nulle ?",
      "quiz_answer": "Les forces se compensent ; l’accélération est nulle."
    },
    {
      "domain_slug": "sciences",
      "title": "Énergie et transformations",
      "position": 9,
      "month_number": 3,
      "summary": "Identifier formes d’énergie et conversions.",
      "objectives": [
        "Identifier formes d’énergie et conversions."
      ],
      "content_md": "## Objectifs\nIdentifier formes d’énergie et conversions.\n\n## Cours\nL’énergie peut être cinétique, potentielle, thermique, chimique, électrique ou lumineuse. Elle se transfère et se transforme ; le bilan doit tenir compte des pertes vers l’environnement, souvent sous forme thermique.\n\n## Exemple expliqué\nUne lampe convertit l’énergie électrique en lumière et en chaleur.\n\n## Exercice pratique\nDécris les conversions d’énergie dans un ventilateur électrique.\n\n## Corrigé détaillé\nÉnergie électrique vers énergie mécanique de rotation, avec une partie dissipée sous forme de chaleur et de son.\n\n## Vérification des acquis\n**Question :** L’énergie disparaît-elle lors d’une conversion ?\n\n**Réponse attendue :** Non, elle se transforme ou se transfère.",
      "example": "Une lampe convertit l’énergie électrique en lumière et en chaleur.",
      "exercise": "Décris les conversions d’énergie dans un ventilateur électrique.",
      "correction": "Énergie électrique vers énergie mécanique de rotation, avec une partie dissipée sous forme de chaleur et de son.",
      "quiz_question": "L’énergie disparaît-elle lors d’une conversion ?",
      "quiz_answer": "Non, elle se transforme ou se transfère."
    },
    {
      "domain_slug": "sciences",
      "title": "Électricité et circuits simples",
      "position": 10,
      "month_number": 4,
      "summary": "Comprendre tension, courant, résistance et circuit fermé.",
      "objectives": [
        "Comprendre tension, courant, résistance et circuit fermé."
      ],
      "content_md": "## Objectifs\nComprendre tension, courant, résistance et circuit fermé.\n\n## Cours\nLe courant électrique circule dans un circuit fermé. La tension se mesure en volts, le courant en ampères et la résistance en ohms. Pour un conducteur ohmique, U=R×I dans les conditions où la loi d’Ohm s’applique.\n\n## Exemple expliqué\nUne résistance de 10 Ω traversée par 0,2 A a une tension de 2 V.\n\n## Exercice pratique\nCalcule la tension aux bornes d’une résistance de 5 Ω traversée par 0,4 A.\n\n## Corrigé détaillé\nU=R×I=5×0,4=2 V. Les unités sont cohérentes : Ω×A=V.\n\n## Vérification des acquis\n**Question :** Quelle unité mesure l’intensité du courant ?\n\n**Réponse attendue :** L’ampère.",
      "example": "Une résistance de 10 Ω traversée par 0,2 A a une tension de 2 V.",
      "exercise": "Calcule la tension aux bornes d’une résistance de 5 Ω traversée par 0,4 A.",
      "correction": "U=R×I=5×0,4=2 V. Les unités sont cohérentes : Ω×A=V.",
      "quiz_question": "Quelle unité mesure l’intensité du courant ?",
      "quiz_answer": "L’ampère."
    },
    {
      "domain_slug": "sciences",
      "title": "Cellules et organisation du vivant",
      "position": 11,
      "month_number": 4,
      "summary": "Comprendre cellule, tissu, organe et organisme.",
      "objectives": [
        "Comprendre cellule, tissu, organe et organisme."
      ],
      "content_md": "## Objectifs\nComprendre cellule, tissu, organe et organisme.\n\n## Cours\nLa cellule est l’unité structurale et fonctionnelle du vivant. Des cellules semblables peuvent former un tissu ; plusieurs tissus constituent un organe ; les organes coopèrent dans un organisme.\n\n## Exemple expliqué\nLes cellules musculaires forment du tissu musculaire qui participe au fonctionnement d’un organe.\n\n## Exercice pratique\nReplace dans l’ordre : organe, cellule, organisme, tissu.\n\n## Corrigé détaillé\nCellule → tissu → organe → organisme. Cette organisation décrit des niveaux d’assemblage du vivant.\n\n## Vérification des acquis\n**Question :** Quelle est l’unité de base du vivant ?\n\n**Réponse attendue :** La cellule.",
      "example": "Les cellules musculaires forment du tissu musculaire qui participe au fonctionnement d’un organe.",
      "exercise": "Replace dans l’ordre : organe, cellule, organisme, tissu.",
      "correction": "Cellule → tissu → organe → organisme. Cette organisation décrit des niveaux d’assemblage du vivant.",
      "quiz_question": "Quelle est l’unité de base du vivant ?",
      "quiz_answer": "La cellule."
    },
    {
      "domain_slug": "sciences",
      "title": "Nutrition et fonctionnement du corps",
      "position": 12,
      "month_number": 4,
      "summary": "Relier alimentation, digestion, respiration et circulation.",
      "objectives": [
        "Relier alimentation, digestion, respiration et circulation."
      ],
      "content_md": "## Objectifs\nRelier alimentation, digestion, respiration et circulation.\n\n## Cours\nLes aliments apportent nutriments et énergie. La digestion transforme les aliments en molécules absorbables. La respiration permet aux cellules d’utiliser l’oxygène pour libérer de l’énergie ; la circulation transporte gaz et nutriments.\n\n## Exemple expliqué\nAprès digestion, le glucose absorbé passe dans le sang et peut être utilisé par les cellules.\n\n## Exercice pratique\nExplique le lien entre intestin grêle, sang et cellules.\n\n## Corrigé détaillé\nL’intestin grêle absorbe des nutriments ; le sang les transporte vers les organes et les cellules qui les utilisent. L’oxygène est aussi transporté par le sang.\n\n## Vérification des acquis\n**Question :** Quel système transporte les nutriments dans l’organisme ?\n\n**Réponse attendue :** Le système circulatoire, notamment le sang.",
      "example": "Après digestion, le glucose absorbé passe dans le sang et peut être utilisé par les cellules.",
      "exercise": "Explique le lien entre intestin grêle, sang et cellules.",
      "correction": "L’intestin grêle absorbe des nutriments ; le sang les transporte vers les organes et les cellules qui les utilisent. L’oxygène est aussi transporté par le sang.",
      "quiz_question": "Quel système transporte les nutriments dans l’organisme ?",
      "quiz_answer": "Le système circulatoire, notamment le sang."
    },
    {
      "domain_slug": "sciences",
      "title": "Écosystèmes et biodiversité",
      "position": 13,
      "month_number": 5,
      "summary": "Décrire interactions entre êtres vivants et milieu.",
      "objectives": [
        "Décrire interactions entre êtres vivants et milieu."
      ],
      "content_md": "## Objectifs\nDécrire interactions entre êtres vivants et milieu.\n\n## Cours\nUn écosystème comprend un milieu et les êtres vivants qui y interagissent. Les producteurs, consommateurs et décomposeurs participent aux flux de matière et d’énergie. La biodiversité concerne la diversité des gènes, espèces et écosystèmes.\n\n## Exemple expliqué\nDans une prairie, les plantes produisent de la matière, les herbivores les consomment et les décomposeurs recyclent les éléments.\n\n## Exercice pratique\nConstruis une chaîne alimentaire simple de trois niveaux et explique le rôle des décomposeurs.\n\n## Corrigé détaillé\nHerbe → sauterelle → oiseau ; les décomposeurs transforment les restes organiques et rendent des éléments minéraux disponibles pour les producteurs.\n\n## Vérification des acquis\n**Question :** Quel rôle jouent les décomposeurs ?\n\n**Réponse attendue :** Ils recyclent la matière organique en éléments réutilisables dans l’écosystème.",
      "example": "Dans une prairie, les plantes produisent de la matière, les herbivores les consomment et les décomposeurs recyclent les éléments.",
      "exercise": "Construis une chaîne alimentaire simple de trois niveaux et explique le rôle des décomposeurs.",
      "correction": "Herbe → sauterelle → oiseau ; les décomposeurs transforment les restes organiques et rendent des éléments minéraux disponibles pour les producteurs.",
      "quiz_question": "Quel rôle jouent les décomposeurs ?",
      "quiz_answer": "Ils recyclent la matière organique en éléments réutilisables dans l’écosystème."
    },
    {
      "domain_slug": "sciences",
      "title": "Terre, atmosphère et climat",
      "position": 14,
      "month_number": 5,
      "summary": "Distinguer météo, climat et facteurs du système climatique.",
      "objectives": [
        "Distinguer météo, climat et facteurs du système climatique."
      ],
      "content_md": "## Objectifs\nDistinguer météo, climat et facteurs du système climatique.\n\n## Cours\nLa météo décrit l’état de l’atmosphère à court terme ; le climat résume des statistiques sur de longues périodes. Le climat dépend notamment du rayonnement solaire, de l’atmosphère, des océans, des surfaces et des activités humaines.\n\n## Exemple expliqué\nUne journée fraîche ne contredit pas une tendance de réchauffement observée sur plusieurs décennies.\n\n## Exercice pratique\nExplique pourquoi météo et climat ne sont pas synonymes.\n\n## Corrigé détaillé\nLa météo concerne un lieu et un moment ; le climat décrit des tendances et statistiques sur une longue durée et une région.\n\n## Vérification des acquis\n**Question :** Le climat se décrit-il à partir d’une seule journée ?\n\n**Réponse attendue :** Non, il nécessite des observations sur une longue période.",
      "example": "Une journée fraîche ne contredit pas une tendance de réchauffement observée sur plusieurs décennies.",
      "exercise": "Explique pourquoi météo et climat ne sont pas synonymes.",
      "correction": "La météo concerne un lieu et un moment ; le climat décrit des tendances et statistiques sur une longue durée et une région.",
      "quiz_question": "Le climat se décrit-il à partir d’une seule journée ?",
      "quiz_answer": "Non, il nécessite des observations sur une longue période."
    },
    {
      "domain_slug": "sciences",
      "title": "Ressources, pollution et durabilité",
      "position": 15,
      "month_number": 6,
      "summary": "Analyser les impacts et les choix de gestion des ressources.",
      "objectives": [
        "Analyser les impacts et les choix de gestion des ressources."
      ],
      "content_md": "## Objectifs\nAnalyser les impacts et les choix de gestion des ressources.\n\n## Cours\nLes ressources renouvelables se régénèrent à l’échelle humaine si leur usage reste soutenable ; les non renouvelables sont limitées à cette échelle. Réduire, réutiliser et recycler peuvent limiter certains impacts, sans supprimer tous les coûts environnementaux.\n\n## Exemple expliqué\nRéparer un appareil prolonge sa durée de vie et évite une partie des impacts liés à la fabrication d’un neuf.\n\n## Exercice pratique\nPropose trois actions pour réduire les déchets d’un établissement scolaire et indique une limite possible.\n\n## Corrigé détaillé\nRéduire les emballages, réutiliser le papier et trier les matières recyclables. Limite : le tri ne remplace pas la réduction à la source et dépend des filières locales.\n\n## Vérification des acquis\n**Question :** Quelle action intervient avant le recyclage dans la hiérarchie des déchets ?\n\n**Réponse attendue :** La prévention ou réduction à la source.",
      "example": "Réparer un appareil prolonge sa durée de vie et évite une partie des impacts liés à la fabrication d’un neuf.",
      "exercise": "Propose trois actions pour réduire les déchets d’un établissement scolaire et indique une limite possible.",
      "correction": "Réduire les emballages, réutiliser le papier et trier les matières recyclables. Limite : le tri ne remplace pas la réduction à la source et dépend des filières locales.",
      "quiz_question": "Quelle action intervient avant le recyclage dans la hiérarchie des déchets ?",
      "quiz_answer": "La prévention ou réduction à la source."
    },
    {
      "domain_slug": "sciences",
      "title": "Lire des données et communiquer un résultat scientifique",
      "position": 16,
      "month_number": 6,
      "summary": "Présenter méthode, données, limites et conclusion.",
      "objectives": [
        "Présenter méthode, données, limites et conclusion."
      ],
      "content_md": "## Objectifs\nPrésenter méthode, données, limites et conclusion.\n\n## Cours\nUn résultat scientifique doit préciser la question, le protocole, les observations, les unités et les limites. Un graphique adapté aide à repérer tendances et écarts. Une conclusion ne doit pas dépasser ce que les données permettent d’affirmer.\n\n## Exemple expliqué\nUn graphique en courbe convient souvent pour montrer l’évolution d’une température dans le temps.\n\n## Exercice pratique\nRédige la structure d’un court compte rendu d’expérience sur la germination.\n\n## Corrigé détaillé\nQuestion et hypothèse ; matériel et protocole ; mesures avec unités ; tableau ou graphique ; interprétation ; conclusion prudente ; limites et pistes d’amélioration.\n\n## Vérification des acquis\n**Question :** Pourquoi faut-il mentionner les limites d’une expérience ?\n\n**Réponse attendue :** Pour montrer ce que les données permettent réellement de conclure et ce qui reste incertain.",
      "example": "Un graphique en courbe convient souvent pour montrer l’évolution d’une température dans le temps.",
      "exercise": "Rédige la structure d’un court compte rendu d’expérience sur la germination.",
      "correction": "Question et hypothèse ; matériel et protocole ; mesures avec unités ; tableau ou graphique ; interprétation ; conclusion prudente ; limites et pistes d’amélioration.",
      "quiz_question": "Pourquoi faut-il mentionner les limites d’une expérience ?",
      "quiz_answer": "Pour montrer ce que les données permettent réellement de conclure et ce qui reste incertain."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Identifier ses forces et ses besoins",
      "position": 1,
      "month_number": 1,
      "summary": "Faire un bilan réaliste de ses compétences et axes de progrès.",
      "objectives": [
        "Faire un bilan réaliste de ses compétences et axes de progrès."
      ],
      "content_md": "## Objectifs\nFaire un bilan réaliste de ses compétences et axes de progrès.\n\n## Cours\nL’auto-évaluation consiste à décrire des comportements observables, pas à se coller une étiquette. Distinguer ce que l’on sait faire, ce que l’on apprend et l’aide dont on a besoin rend les objectifs plus concrets.\n\n## Exemple expliqué\n« Je sais résumer un texte de deux pages » est plus précis que « je suis intelligent ».\n\n## Exercice pratique\nÉcris deux compétences observables, une difficulté actuelle et une ressource pour progresser.\n\n## Corrigé détaillé\nExemple : compétence : expliquer une idée à l’oral ; difficulté : planifier les devoirs ; ressource : agenda et demande de clarification à un enseignant.\n\n## Vérification des acquis\n**Question :** Pourquoi décrire un comportement plutôt que se définir par une étiquette ?\n\n**Réponse attendue :** Parce qu’un comportement précis peut être observé, évalué et amélioré.",
      "example": "« Je sais résumer un texte de deux pages » est plus précis que « je suis intelligent ».",
      "exercise": "Écris deux compétences observables, une difficulté actuelle et une ressource pour progresser.",
      "correction": "Exemple : compétence : expliquer une idée à l’oral ; difficulté : planifier les devoirs ; ressource : agenda et demande de clarification à un enseignant.",
      "quiz_question": "Pourquoi décrire un comportement plutôt que se définir par une étiquette ?",
      "quiz_answer": "Parce qu’un comportement précis peut être observé, évalué et amélioré."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Définir un objectif utile",
      "position": 2,
      "month_number": 1,
      "summary": "Formuler un objectif précis, réaliste et mesurable.",
      "objectives": [
        "Formuler un objectif précis, réaliste et mesurable."
      ],
      "content_md": "## Objectifs\nFormuler un objectif précis, réaliste et mesurable.\n\n## Cours\nUn objectif efficace précise le résultat attendu, un indicateur, une échéance et les moyens. Il doit être ajustable selon les contraintes et ne pas dépendre entièrement d’autrui.\n\n## Exemple expliqué\n« Réviser les fractions 20 minutes trois fois cette semaine et réussir 8 exercices sur 10 » est vérifiable.\n\n## Exercice pratique\nTransforme « je veux être meilleur en anglais » en objectif mesurable sur deux semaines.\n\n## Corrigé détaillé\nExemple : apprendre 30 mots, écrire quatre courts paragraphes et comprendre un dialogue simple d’ici deux semaines ; vérifier les acquis par un quiz.\n\n## Vérification des acquis\n**Question :** Quel élément rend un objectif mesurable ?\n\n**Réponse attendue :** Un indicateur observable permettant de vérifier le résultat.",
      "example": "« Réviser les fractions 20 minutes trois fois cette semaine et réussir 8 exercices sur 10 » est vérifiable.",
      "exercise": "Transforme « je veux être meilleur en anglais » en objectif mesurable sur deux semaines.",
      "correction": "Exemple : apprendre 30 mots, écrire quatre courts paragraphes et comprendre un dialogue simple d’ici deux semaines ; vérifier les acquis par un quiz.",
      "quiz_question": "Quel élément rend un objectif mesurable ?",
      "quiz_answer": "Un indicateur observable permettant de vérifier le résultat."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Valeurs et responsabilité",
      "position": 3,
      "month_number": 1,
      "summary": "Relier ses choix à des valeurs et assumer leurs conséquences.",
      "objectives": [
        "Relier ses choix à des valeurs et assumer leurs conséquences."
      ],
      "content_md": "## Objectifs\nRelier ses choix à des valeurs et assumer leurs conséquences.\n\n## Cours\nLes valeurs sont des principes qui orientent les décisions : honnêteté, respect, solidarité, responsabilité. La responsabilité consiste à reconnaître ses choix, réparer si possible et apprendre de leurs conséquences.\n\n## Exemple expliqué\nReconnaître une erreur dans un travail collectif et proposer une correction manifeste la responsabilité.\n\n## Exercice pratique\nChoisis une valeur importante et décris une action concrète qui la traduit dans une équipe.\n\n## Corrigé détaillé\nValeur : respect. Action : écouter sans interrompre, demander l’avis des personnes moins entendues et tenir compte des désaccords.\n\n## Vérification des acquis\n**Question :** Une valeur se manifeste surtout par quoi ?\n\n**Réponse attendue :** Par des choix et des comportements concrets.",
      "example": "Reconnaître une erreur dans un travail collectif et proposer une correction manifeste la responsabilité.",
      "exercise": "Choisis une valeur importante et décris une action concrète qui la traduit dans une équipe.",
      "correction": "Valeur : respect. Action : écouter sans interrompre, demander l’avis des personnes moins entendues et tenir compte des désaccords.",
      "quiz_question": "Une valeur se manifeste surtout par quoi ?",
      "quiz_answer": "Par des choix et des comportements concrets."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Planifier son temps",
      "position": 4,
      "month_number": 2,
      "summary": "Transformer des tâches en planning réaliste.",
      "objectives": [
        "Transformer des tâches en planning réaliste."
      ],
      "content_md": "## Objectifs\nTransformer des tâches en planning réaliste.\n\n## Cours\nPlanifier consiste à lister les tâches, estimer leur durée, identifier les priorités et réserver des marges. Un planning doit inclure repos, imprévus et temps de transition.\n\n## Exemple expliqué\nPrévoir une séance de 25 minutes avec une pause courte peut rendre une tâche plus facile à commencer.\n\n## Exercice pratique\nOrganise trois tâches scolaires et une activité personnelle sur une journée sans remplir chaque minute.\n\n## Corrigé détaillé\nClasser selon échéance et importance, attribuer des blocs réalistes, laisser une marge et prévoir les pauses. Ajuster le plan si une tâche prend plus de temps.\n\n## Vérification des acquis\n**Question :** Pourquoi garder une marge dans un planning ?\n\n**Réponse attendue :** Pour absorber les imprévus et éviter qu’un retard désorganise toute la journée.",
      "example": "Prévoir une séance de 25 minutes avec une pause courte peut rendre une tâche plus facile à commencer.",
      "exercise": "Organise trois tâches scolaires et une activité personnelle sur une journée sans remplir chaque minute.",
      "correction": "Classer selon échéance et importance, attribuer des blocs réalistes, laisser une marge et prévoir les pauses. Ajuster le plan si une tâche prend plus de temps.",
      "quiz_question": "Pourquoi garder une marge dans un planning ?",
      "quiz_answer": "Pour absorber les imprévus et éviter qu’un retard désorganise toute la journée."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Prendre des notes efficacement",
      "position": 5,
      "month_number": 2,
      "summary": "Sélectionner les idées principales et organiser l’information.",
      "objectives": [
        "Sélectionner les idées principales et organiser l’information."
      ],
      "content_md": "## Objectifs\nSélectionner les idées principales et organiser l’information.\n\n## Cours\nDe bonnes notes ne recopient pas tout. Elles identifient les notions, définitions, exemples et questions. Les titres, mots-clés, schémas et résumés facilitent la révision.\n\n## Exemple expliqué\nAprès un cours, écrire cinq idées principales et une question non résolue aide à vérifier la compréhension.\n\n## Exercice pratique\nTransforme un paragraphe de cours en cinq mots-clés et deux questions de révision.\n\n## Corrigé détaillé\nLes mots-clés doivent représenter les concepts essentiels ; les questions doivent demander une explication ou une application, pas seulement une reconnaissance.\n\n## Vérification des acquis\n**Question :** Pourquoi reformuler avec ses propres mots ?\n\n**Réponse attendue :** Pour vérifier qu’on a compris et renforcer la mémorisation.",
      "example": "Après un cours, écrire cinq idées principales et une question non résolue aide à vérifier la compréhension.",
      "exercise": "Transforme un paragraphe de cours en cinq mots-clés et deux questions de révision.",
      "correction": "Les mots-clés doivent représenter les concepts essentiels ; les questions doivent demander une explication ou une application, pas seulement une reconnaissance.",
      "quiz_question": "Pourquoi reformuler avec ses propres mots ?",
      "quiz_answer": "Pour vérifier qu’on a compris et renforcer la mémorisation."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Apprendre et mémoriser durablement",
      "position": 6,
      "month_number": 2,
      "summary": "Utiliser rappel actif, répétition espacée et pratique variée.",
      "objectives": [
        "Utiliser rappel actif, répétition espacée et pratique variée."
      ],
      "content_md": "## Objectifs\nUtiliser rappel actif, répétition espacée et pratique variée.\n\n## Cours\nLe rappel actif consiste à retrouver une information sans regarder la réponse. La répétition espacée répartit les révisions dans le temps. Les exercices d’application aident à transférer les connaissances.\n\n## Exemple expliqué\nRéviser une définition le jour même, deux jours plus tard puis une semaine après peut aider davantage qu’une seule longue relecture.\n\n## Exercice pratique\nPrépare un calendrier de révision pour une notion étudiée aujourd’hui.\n\n## Corrigé détaillé\nExemple : rappel sans notes aujourd’hui, nouvel essai dans deux jours, exercice dans une semaine, puis révision de contrôle deux semaines après.\n\n## Vérification des acquis\n**Question :** Quelle méthode consiste à essayer de retrouver une réponse sans consulter le cours ?\n\n**Réponse attendue :** Le rappel actif.",
      "example": "Réviser une définition le jour même, deux jours plus tard puis une semaine après peut aider davantage qu’une seule longue relecture.",
      "exercise": "Prépare un calendrier de révision pour une notion étudiée aujourd’hui.",
      "correction": "Exemple : rappel sans notes aujourd’hui, nouvel essai dans deux jours, exercice dans une semaine, puis révision de contrôle deux semaines après.",
      "quiz_question": "Quelle méthode consiste à essayer de retrouver une réponse sans consulter le cours ?",
      "quiz_answer": "Le rappel actif."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Concentration et environnement de travail",
      "position": 7,
      "month_number": 3,
      "summary": "Réduire les distractions et préparer une tâche faisable.",
      "objectives": [
        "Réduire les distractions et préparer une tâche faisable."
      ],
      "content_md": "## Objectifs\nRéduire les distractions et préparer une tâche faisable.\n\n## Cours\nLa concentration dépend de la clarté de la tâche, de l’environnement, de la fatigue et des interruptions. Préparer le matériel, désactiver les notifications non nécessaires et découper le travail aide à commencer.\n\n## Exemple expliqué\nPour rédiger un devoir, préparer le plan et fermer les onglets non utiles réduit les changements d’attention.\n\n## Exercice pratique\nRepère trois distractions possibles et propose une adaptation raisonnable pour chacune.\n\n## Corrigé détaillé\nTéléphone : le mettre en mode silencieux pendant une séance ; bruit : choisir un lieu plus calme ; tâche floue : écrire la première action précise.\n\n## Vérification des acquis\n**Question :** Pourquoi découper une tâche complexe ?\n\n**Réponse attendue :** Pour réduire la charge mentale et rendre le démarrage plus facile.",
      "example": "Pour rédiger un devoir, préparer le plan et fermer les onglets non utiles réduit les changements d’attention.",
      "exercise": "Repère trois distractions possibles et propose une adaptation raisonnable pour chacune.",
      "correction": "Téléphone : le mettre en mode silencieux pendant une séance ; bruit : choisir un lieu plus calme ; tâche floue : écrire la première action précise.",
      "quiz_question": "Pourquoi découper une tâche complexe ?",
      "quiz_answer": "Pour réduire la charge mentale et rendre le démarrage plus facile."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Écoute active et empathie",
      "position": 8,
      "month_number": 3,
      "summary": "Écouter pour comprendre sans supposer les intentions de l’autre.",
      "objectives": [
        "Écouter pour comprendre sans supposer les intentions de l’autre."
      ],
      "content_md": "## Objectifs\nÉcouter pour comprendre sans supposer les intentions de l’autre.\n\n## Cours\nL’écoute active utilise attention, questions ouvertes, reformulation et vérification. L’empathie cherche à comprendre le point de vue d’autrui sans nécessairement être d’accord.\n\n## Exemple expliqué\n« Si je comprends bien, tu es inquiet à cause du délai. C’est bien cela ? » vérifie la compréhension.\n\n## Exercice pratique\nÉcris deux questions ouvertes à poser à un camarade qui rencontre une difficulté dans un projet.\n\n## Corrigé détaillé\n« Qu’est-ce qui te bloque le plus ? » et « De quel soutien aurais-tu besoin ? » sont ouvertes et laissent la personne expliquer.\n\n## Vérification des acquis\n**Question :** Quelle technique vérifie qu’on a bien compris l’autre ?\n\n**Réponse attendue :** La reformulation suivie d’une confirmation.",
      "example": "« Si je comprends bien, tu es inquiet à cause du délai. C’est bien cela ? » vérifie la compréhension.",
      "exercise": "Écris deux questions ouvertes à poser à un camarade qui rencontre une difficulté dans un projet.",
      "correction": "« Qu’est-ce qui te bloque le plus ? » et « De quel soutien aurais-tu besoin ? » sont ouvertes et laissent la personne expliquer.",
      "quiz_question": "Quelle technique vérifie qu’on a bien compris l’autre ?",
      "quiz_answer": "La reformulation suivie d’une confirmation."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "S’exprimer clairement et avec respect",
      "position": 9,
      "month_number": 3,
      "summary": "Structurer une idée et adapter le message au contexte.",
      "objectives": [
        "Structurer une idée et adapter le message au contexte."
      ],
      "content_md": "## Objectifs\nStructurer une idée et adapter le message au contexte.\n\n## Cours\nUn message clair présente le fait, l’impact et la demande. Utiliser « je » pour décrire son expérience évite les accusations globales. Le ton et le moment influencent la réception.\n\n## Exemple expliqué\n« Je n’ai pas reçu les informations à temps ; peux-tu les partager avant jeudi ? » est plus concret qu’une accusation.\n\n## Exercice pratique\nReformule une critique agressive en demande respectueuse.\n\n## Corrigé détaillé\nDécrire un fait observable, expliquer son effet et formuler une demande précise, sans insulte ni généralisation.\n\n## Vérification des acquis\n**Question :** Quel type de phrase favorise un échange moins accusateur ?\n\n**Réponse attendue :** Une phrase en « je » centrée sur les faits et le besoin.",
      "example": "« Je n’ai pas reçu les informations à temps ; peux-tu les partager avant jeudi ? » est plus concret qu’une accusation.",
      "exercise": "Reformule une critique agressive en demande respectueuse.",
      "correction": "Décrire un fait observable, expliquer son effet et formuler une demande précise, sans insulte ni généralisation.",
      "quiz_question": "Quel type de phrase favorise un échange moins accusateur ?",
      "quiz_answer": "Une phrase en « je » centrée sur les faits et le besoin."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Coopérer et partager les responsabilités",
      "position": 10,
      "month_number": 4,
      "summary": "Répartir les rôles et suivre un objectif commun.",
      "objectives": [
        "Répartir les rôles et suivre un objectif commun."
      ],
      "content_md": "## Objectifs\nRépartir les rôles et suivre un objectif commun.\n\n## Cours\nUne équipe fonctionne mieux quand l’objectif, les rôles, les délais et les règles de communication sont clairs. Le suivi permet de repérer tôt les obstacles et de rééquilibrer la charge.\n\n## Exemple expliqué\nDans un exposé, répartir recherche, rédaction, visuels et présentation, puis faire une relecture commune.\n\n## Exercice pratique\nPropose une répartition de rôles pour un projet scolaire à quatre personnes.\n\n## Corrigé détaillé\nUn coordinateur suit les échéances ; deux personnes recherchent et vérifient les sources ; une personne prépare le support ; tous relisent et chaque rôle peut être ajusté selon les compétences.\n\n## Vérification des acquis\n**Question :** Pourquoi les responsabilités doivent-elles être explicites ?\n\n**Réponse attendue :** Pour éviter les tâches oubliées, les doublons et les malentendus.",
      "example": "Dans un exposé, répartir recherche, rédaction, visuels et présentation, puis faire une relecture commune.",
      "exercise": "Propose une répartition de rôles pour un projet scolaire à quatre personnes.",
      "correction": "Un coordinateur suit les échéances ; deux personnes recherchent et vérifient les sources ; une personne prépare le support ; tous relisent et chaque rôle peut être ajusté selon les compétences.",
      "quiz_question": "Pourquoi les responsabilités doivent-elles être explicites ?",
      "quiz_answer": "Pour éviter les tâches oubliées, les doublons et les malentendus."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Comprendre et réguler le stress",
      "position": 11,
      "month_number": 4,
      "summary": "Repérer les signes de tension et choisir des stratégies saines.",
      "objectives": [
        "Repérer les signes de tension et choisir des stratégies saines."
      ],
      "content_md": "## Objectifs\nRepérer les signes de tension et choisir des stratégies saines.\n\n## Cours\nLe stress est une réponse à une demande perçue. Des stratégies utiles peuvent inclure pause, respiration calme, préparation, activité physique adaptée, sommeil régulier et demande de soutien. Si la détresse persiste, en parler à un adulte de confiance ou à un professionnel est important.\n\n## Exemple expliqué\nAvant une présentation, préparer les premières phrases et répéter dans un cadre rassurant peut réduire l’incertitude.\n\n## Exercice pratique\nListe deux sources de stress scolaire et deux stratégies sûres pour y faire face.\n\n## Corrigé détaillé\nExemples : échéance proche → découper le travail ; peur de parler → s’entraîner progressivement et demander un retour bienveillant. Les besoins diffèrent selon les personnes.\n\n## Vérification des acquis\n**Question :** Une stratégie saine doit-elle augmenter la pression ou aider à retrouver des repères ?\n\n**Réponse attendue :** Elle doit aider à retrouver des repères et du soutien.",
      "example": "Avant une présentation, préparer les premières phrases et répéter dans un cadre rassurant peut réduire l’incertitude.",
      "exercise": "Liste deux sources de stress scolaire et deux stratégies sûres pour y faire face.",
      "correction": "Exemples : échéance proche → découper le travail ; peur de parler → s’entraîner progressivement et demander un retour bienveillant. Les besoins diffèrent selon les personnes.",
      "quiz_question": "Une stratégie saine doit-elle augmenter la pression ou aider à retrouver des repères ?",
      "quiz_answer": "Elle doit aider à retrouver des repères et du soutien."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Résoudre un conflit",
      "position": 12,
      "month_number": 4,
      "summary": "Décrire le désaccord et chercher une solution acceptable.",
      "objectives": [
        "Décrire le désaccord et chercher une solution acceptable."
      ],
      "content_md": "## Objectifs\nDécrire le désaccord et chercher une solution acceptable.\n\n## Cours\nUn conflit peut être traité en séparant les faits des interprétations, en laissant chaque personne parler, en identifiant les besoins et en convenant d’actions vérifiables. Si la sécurité est menacée, demander l’aide d’un adulte responsable.\n\n## Exemple expliqué\nDeux élèves se disputent sur la répartition du travail ; ils peuvent relire les tâches prévues et convenir d’une nouvelle répartition.\n\n## Exercice pratique\nÉcris les étapes d’une discussion pour résoudre un désaccord sur un travail de groupe.\n\n## Corrigé détaillé\nDécrire le problème sans attaque ; écouter chaque point de vue ; identifier le besoin commun ; proposer des solutions ; décider qui fait quoi et quand ; vérifier l’accord.\n\n## Vérification des acquis\n**Question :** Quel est le premier objectif d’une médiation ?\n\n**Réponse attendue :** Comprendre les points de vue et clarifier le désaccord.",
      "example": "Deux élèves se disputent sur la répartition du travail ; ils peuvent relire les tâches prévues et convenir d’une nouvelle répartition.",
      "exercise": "Écris les étapes d’une discussion pour résoudre un désaccord sur un travail de groupe.",
      "correction": "Décrire le problème sans attaque ; écouter chaque point de vue ; identifier le besoin commun ; proposer des solutions ; décider qui fait quoi et quand ; vérifier l’accord.",
      "quiz_question": "Quel est le premier objectif d’une médiation ?",
      "quiz_answer": "Comprendre les points de vue et clarifier le désaccord."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Prendre une décision raisonnée",
      "position": 13,
      "month_number": 5,
      "summary": "Comparer options, conséquences, risques et valeurs.",
      "objectives": [
        "Comparer options, conséquences, risques et valeurs."
      ],
      "content_md": "## Objectifs\nComparer options, conséquences, risques et valeurs.\n\n## Cours\nUne décision réfléchie identifie le problème, les options, les informations manquantes, les conséquences probables et les valeurs concernées. On peut demander conseil et revoir la décision si de nouvelles données apparaissent.\n\n## Exemple expliqué\nChoisir un trajet exige de comparer temps, coût, accessibilité et sécurité plutôt que le seul critère de rapidité.\n\n## Exercice pratique\nCompare deux options pour organiser une sortie scolaire avec trois critères.\n\n## Corrigé détaillé\nÉtablir les critères avant de choisir : coût total, durée, accessibilité et encadrement. Comparer les options avec les mêmes critères et expliquer les compromis.\n\n## Vérification des acquis\n**Question :** Pourquoi définir les critères avant de comparer ?\n\n**Réponse attendue :** Pour limiter les décisions biaisées par une préférence déjà formée.",
      "example": "Choisir un trajet exige de comparer temps, coût, accessibilité et sécurité plutôt que le seul critère de rapidité.",
      "exercise": "Compare deux options pour organiser une sortie scolaire avec trois critères.",
      "correction": "Établir les critères avant de choisir : coût total, durée, accessibilité et encadrement. Comparer les options avec les mêmes critères et expliquer les compromis.",
      "quiz_question": "Pourquoi définir les critères avant de comparer ?",
      "quiz_answer": "Pour limiter les décisions biaisées par une préférence déjà formée."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Esprit critique et information",
      "position": 14,
      "month_number": 5,
      "summary": "Vérifier les sources et distinguer faits, opinions et interprétations.",
      "objectives": [
        "Vérifier les sources et distinguer faits, opinions et interprétations."
      ],
      "content_md": "## Objectifs\nVérifier les sources et distinguer faits, opinions et interprétations.\n\n## Cours\nUn fait peut être vérifié par des preuves ; une opinion exprime un jugement ; une interprétation explique un fait. Vérifier l’auteur, la date, la méthode, les intérêts possibles et la confirmation indépendante réduit le risque de désinformation.\n\n## Exemple expliqué\nUn titre spectaculaire ne suffit pas : lire l’article, retrouver l’étude citée et vérifier sa date.\n\n## Exercice pratique\nÉvalue une publication en ligne avec quatre questions de vérification.\n\n## Corrigé détaillé\nQui publie ? Quelle preuve est fournie ? Quand l’information a-t-elle été produite ? D’autres sources fiables confirment-elles le point ? Distinguer ensuite les faits des commentaires.\n\n## Vérification des acquis\n**Question :** Une opinion devient-elle automatiquement un fait parce qu’elle est populaire ?\n\n**Réponse attendue :** Non, sa popularité ne remplace pas les preuves.",
      "example": "Un titre spectaculaire ne suffit pas : lire l’article, retrouver l’étude citée et vérifier sa date.",
      "exercise": "Évalue une publication en ligne avec quatre questions de vérification.",
      "correction": "Qui publie ? Quelle preuve est fournie ? Quand l’information a-t-elle été produite ? D’autres sources fiables confirment-elles le point ? Distinguer ensuite les faits des commentaires.",
      "quiz_question": "Une opinion devient-elle automatiquement un fait parce qu’elle est populaire ?",
      "quiz_answer": "Non, sa popularité ne remplace pas les preuves."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Construire un projet personnel",
      "position": 15,
      "month_number": 6,
      "summary": "Relier intérêts, compétences, ressources et étapes.",
      "objectives": [
        "Relier intérêts, compétences, ressources et étapes."
      ],
      "content_md": "## Objectifs\nRelier intérêts, compétences, ressources et étapes.\n\n## Cours\nUn projet personnel est une direction que l’on transforme en étapes. Il peut évoluer avec l’expérience. Il faut distinguer les objectifs à court terme, les compétences à développer, les ressources disponibles et les personnes pouvant accompagner.\n\n## Exemple expliqué\nUn objectif de formation peut être découpé en recherche d’informations, prérequis, calendrier, exercices et bilan.\n\n## Exercice pratique\nRédige un mini-plan de projet sur trois mois avec un objectif, trois étapes et un indicateur.\n\n## Corrigé détaillé\nDéfinir un résultat concret ; mois 1 : explorer et choisir ; mois 2 : apprendre et pratiquer ; mois 3 : produire une réalisation ; indicateur : résultat démontrable et retour reçu.\n\n## Vérification des acquis\n**Question :** Pourquoi un projet doit-il pouvoir évoluer ?\n\n**Réponse attendue :** Parce que les expériences et informations nouvelles peuvent modifier les priorités et les moyens.",
      "example": "Un objectif de formation peut être découpé en recherche d’informations, prérequis, calendrier, exercices et bilan.",
      "exercise": "Rédige un mini-plan de projet sur trois mois avec un objectif, trois étapes et un indicateur.",
      "correction": "Définir un résultat concret ; mois 1 : explorer et choisir ; mois 2 : apprendre et pratiquer ; mois 3 : produire une réalisation ; indicateur : résultat démontrable et retour reçu.",
      "quiz_question": "Pourquoi un projet doit-il pouvoir évoluer ?",
      "quiz_answer": "Parce que les expériences et informations nouvelles peuvent modifier les priorités et les moyens."
    },
    {
      "domain_slug": "developpement-personnel",
      "title": "Autonomie, intégrité et bilan final",
      "position": 16,
      "month_number": 6,
      "summary": "Évaluer ses progrès et continuer à apprendre de façon responsable.",
      "objectives": [
        "Évaluer ses progrès et continuer à apprendre de façon responsable."
      ],
      "content_md": "## Objectifs\nÉvaluer ses progrès et continuer à apprendre de façon responsable.\n\n## Cours\nL’autonomie n’est pas tout faire seul : c’est savoir agir, demander de l’aide, vérifier les informations et reconnaître ses limites. Un bilan compare objectifs, résultats, difficultés et prochaines actions.\n\n## Exemple expliqué\nUn portfolio rassemble réalisations, retours et réflexions pour montrer une progression concrète.\n\n## Exercice pratique\nRédige un bilan en quatre parties : objectif, preuve de progrès, difficulté, prochaine action.\n\n## Corrigé détaillé\nDécrire l’objectif initial, joindre une preuve observable, expliquer une difficulté sans se dévaloriser et choisir une action réaliste à tester ensuite.\n\n## Vérification des acquis\n**Question :** Demander de l’aide est-il contraire à l’autonomie ?\n\n**Réponse attendue :** Non, savoir identifier quand et à qui demander de l’aide fait partie de l’autonomie.",
      "example": "Un portfolio rassemble réalisations, retours et réflexions pour montrer une progression concrète.",
      "exercise": "Rédige un bilan en quatre parties : objectif, preuve de progrès, difficulté, prochaine action.",
      "correction": "Décrire l’objectif initial, joindre une preuve observable, expliquer une difficulté sans se dévaloriser et choisir une action réaliste à tester ensuite.",
      "quiz_question": "Demander de l’aide est-il contraire à l’autonomie ?",
      "quiz_answer": "Non, savoir identifier quand et à qui demander de l’aide fait partie de l’autonomie."
    }
  ],
  "assessments": [
    {
      "domain_slug": "informatique",
      "month_number": 1,
      "title": "Évaluation du mois 1 — Informatique",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel composant conserve les fichiers après l’arrêt ?",
          "answer": "Le stockage (SSD ou disque dur).",
          "lesson_title": "Comprendre un ordinateur"
        },
        {
          "question": "À quoi sert principalement un dossier ?",
          "answer": "À regrouper et organiser des fichiers.",
          "lesson_title": "Utiliser un système d’exploitation"
        },
        {
          "question": "Quel format est pratique pour échanger un document dont la mise en page doit rester stable ?",
          "answer": "PDF.",
          "lesson_title": "Gérer les fichiers et formats"
        }
      ]
    },
    {
      "domain_slug": "informatique",
      "month_number": 2,
      "title": "Évaluation du mois 2 — Informatique",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel élément aide à savoir qui est responsable d’une information ?",
          "answer": "L’auteur ou l’organisme éditeur clairement identifié.",
          "lesson_title": "Naviguer sur Internet avec méthode"
        },
        {
          "question": "Quel appareil dirige les données entre le réseau local et d’autres réseaux ?",
          "answer": "Le routeur.",
          "lesson_title": "Comprendre le réseau et Internet"
        },
        {
          "question": "Quel est le rôle du serveur web ?",
          "answer": "Recevoir les requêtes et renvoyer les ressources ou données demandées.",
          "lesson_title": "Découvrir le fonctionnement du Web"
        }
      ]
    },
    {
      "domain_slug": "informatique",
      "month_number": 3,
      "title": "Évaluation du mois 3 — Informatique",
      "kind": "monthly",
      "questions": [
        {
          "question": "Dans un tableau, que représente généralement une ligne ?",
          "answer": "Un enregistrement ou une observation.",
          "lesson_title": "Comprendre les données et les tableaux"
        },
        {
          "question": "Quelle propriété signifie qu’un algorithme doit finir ?",
          "answer": "La terminaison.",
          "lesson_title": "Premiers pas en algorithmique"
        },
        {
          "question": "Quel type convient à une valeur vrai/faux ?",
          "answer": "Le type booléen.",
          "lesson_title": "Variables et types de données"
        }
      ]
    },
    {
      "domain_slug": "informatique",
      "month_number": 4,
      "title": "Évaluation du mois 4 — Informatique",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel est le résultat de 7 >= 10 ?",
          "answer": "Faux.",
          "lesson_title": "Conditions et décisions"
        },
        {
          "question": "Pourquoi une boucle tant que peut-elle devenir infinie ?",
          "answer": "Parce que sa condition peut rester vraie si les variables ne progressent pas.",
          "lesson_title": "Boucles et répétitions"
        },
        {
          "question": "Quel est l’intérêt principal d’une fonction ?",
          "answer": "Réutiliser une tâche clairement définie et isoler sa logique.",
          "lesson_title": "Fonctions et décomposition"
        }
      ]
    },
    {
      "domain_slug": "informatique",
      "month_number": 5,
      "title": "Évaluation du mois 5 — Informatique",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel langage décrit principalement la structure du contenu web ?",
          "answer": "HTML.",
          "lesson_title": "Découvrir HTML et la structure d’une page"
        },
        {
          "question": "Quel espace se trouve entre le contenu et la bordure ?",
          "answer": "Le padding.",
          "lesson_title": "Mettre en forme avec CSS"
        }
      ]
    },
    {
      "domain_slug": "informatique",
      "month_number": 6,
      "title": "Évaluation du mois 6 — Informatique",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel mécanisme déclenche une fonction lorsqu’un utilisateur clique ?",
          "answer": "Un écouteur ou gestionnaire d’événement.",
          "lesson_title": "Découvrir JavaScript dans le navigateur"
        },
        {
          "question": "Quel est l’objectif d’un test fonctionnel ?",
          "answer": "Vérifier qu’une fonctionnalité réalise correctement le comportement attendu.",
          "lesson_title": "Créer un mini-projet web et le tester"
        }
      ]
    },
    {
      "domain_slug": "informatique",
      "month_number": null,
      "title": "Examen final — Informatique",
      "kind": "final",
      "questions": [
        {
          "question": "Quel composant conserve les fichiers après l’arrêt ?",
          "answer": "Le stockage (SSD ou disque dur).",
          "lesson_title": "Comprendre un ordinateur"
        },
        {
          "question": "Quel format est pratique pour échanger un document dont la mise en page doit rester stable ?",
          "answer": "PDF.",
          "lesson_title": "Gérer les fichiers et formats"
        },
        {
          "question": "Quel appareil dirige les données entre le réseau local et d’autres réseaux ?",
          "answer": "Le routeur.",
          "lesson_title": "Comprendre le réseau et Internet"
        },
        {
          "question": "Dans un tableau, que représente généralement une ligne ?",
          "answer": "Un enregistrement ou une observation.",
          "lesson_title": "Comprendre les données et les tableaux"
        },
        {
          "question": "Quel type convient à une valeur vrai/faux ?",
          "answer": "Le type booléen.",
          "lesson_title": "Variables et types de données"
        },
        {
          "question": "Quel est l’intérêt principal d’une fonction ?",
          "answer": "Réutiliser une tâche clairement définie et isoler sa logique.",
          "lesson_title": "Fonctions et décomposition"
        },
        {
          "question": "Quel est l’objectif d’un test fonctionnel ?",
          "answer": "Vérifier qu’une fonctionnalité réalise correctement le comportement attendu.",
          "lesson_title": "Créer un mini-projet web et le tester"
        }
      ]
    },
    {
      "domain_slug": "mathematiques",
      "month_number": 1,
      "title": "Évaluation du mois 1 — Mathématiques",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quelle opération est prioritaire entre addition et multiplication ?",
          "answer": "La multiplication.",
          "lesson_title": "Nombres et opérations"
        },
        {
          "question": "Comment obtenir un dénominateur commun ?",
          "answer": "En utilisant un multiple commun des dénominateurs.",
          "lesson_title": "Fractions et nombres décimaux"
        },
        {
          "question": "15 % sous forme décimale vaut combien ?",
          "answer": "0,15.",
          "lesson_title": "Pourcentages et proportionnalité"
        }
      ]
    },
    {
      "domain_slug": "mathematiques",
      "month_number": 2,
      "title": "Évaluation du mois 2 — Mathématiques",
      "kind": "monthly",
      "questions": [
        {
          "question": "Combien vaut a^0 pour a non nul ?",
          "answer": "1.",
          "lesson_title": "Puissances et racines"
        },
        {
          "question": "Quels termes peut-on additionner directement ?",
          "answer": "Les termes semblables, ayant la même partie littérale.",
          "lesson_title": "Expressions algébriques"
        },
        {
          "question": "Quelle opération inverse l’addition de 7 ?",
          "answer": "La soustraction de 7.",
          "lesson_title": "Équations du premier degré"
        }
      ]
    },
    {
      "domain_slug": "mathematiques",
      "month_number": 3,
      "title": "Évaluation du mois 3 — Mathématiques",
      "kind": "monthly",
      "questions": [
        {
          "question": "Que signifie une solution d’un système ?",
          "answer": "Un couple de valeurs qui vérifie toutes les équations du système.",
          "lesson_title": "Systèmes de deux équations"
        },
        {
          "question": "Comment vérifier une factorisation ?",
          "answer": "En développant le produit obtenu.",
          "lesson_title": "Factorisation"
        },
        {
          "question": "Combien d’images une fonction donne-t-elle à une valeur de son domaine ?",
          "answer": "Une seule.",
          "lesson_title": "Fonctions et images"
        }
      ]
    },
    {
      "domain_slug": "mathematiques",
      "month_number": 4,
      "title": "Évaluation du mois 4 — Mathématiques",
      "kind": "monthly",
      "questions": [
        {
          "question": "Que représente b dans f(x)=ax+b ?",
          "answer": "L’ordonnée à l’origine.",
          "lesson_title": "Fonctions affines et droites"
        },
        {
          "question": "Que lit-on sur l’axe horizontal dans un graphique classique de fonction ?",
          "answer": "La variable d’entrée x.",
          "lesson_title": "Lire un graphique"
        },
        {
          "question": "Quel côté est l’hypoténuse ?",
          "answer": "Le côté opposé à l’angle droit.",
          "lesson_title": "Géométrie plane et théorème de Pythagore"
        }
      ]
    },
    {
      "domain_slug": "mathematiques",
      "month_number": 5,
      "title": "Évaluation du mois 5 — Mathématiques",
      "kind": "monthly",
      "questions": [
        {
          "question": "Combien de cm³ contient un litre ?",
          "answer": "1000 cm³.",
          "lesson_title": "Volumes et unités"
        },
        {
          "question": "Quelle mesure est peu sensible aux valeurs extrêmes : moyenne ou médiane ?",
          "answer": "La médiane.",
          "lesson_title": "Statistiques descriptives"
        }
      ]
    },
    {
      "domain_slug": "mathematiques",
      "month_number": 6,
      "title": "Évaluation du mois 6 — Mathématiques",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quelle est la probabilité d’un événement impossible ?",
          "answer": "0.",
          "lesson_title": "Probabilités simples"
        },
        {
          "question": "Quelle étape permet de détecter une erreur de calcul ?",
          "answer": "La vérification du résultat par substitution, estimation ou calcul inverse.",
          "lesson_title": "Méthode de résolution et démonstration"
        }
      ]
    },
    {
      "domain_slug": "mathematiques",
      "month_number": null,
      "title": "Examen final — Mathématiques",
      "kind": "final",
      "questions": [
        {
          "question": "Quelle opération est prioritaire entre addition et multiplication ?",
          "answer": "La multiplication.",
          "lesson_title": "Nombres et opérations"
        },
        {
          "question": "15 % sous forme décimale vaut combien ?",
          "answer": "0,15.",
          "lesson_title": "Pourcentages et proportionnalité"
        },
        {
          "question": "Quels termes peut-on additionner directement ?",
          "answer": "Les termes semblables, ayant la même partie littérale.",
          "lesson_title": "Expressions algébriques"
        },
        {
          "question": "Que signifie une solution d’un système ?",
          "answer": "Un couple de valeurs qui vérifie toutes les équations du système.",
          "lesson_title": "Systèmes de deux équations"
        },
        {
          "question": "Combien d’images une fonction donne-t-elle à une valeur de son domaine ?",
          "answer": "Une seule.",
          "lesson_title": "Fonctions et images"
        },
        {
          "question": "Quel côté est l’hypoténuse ?",
          "answer": "Le côté opposé à l’angle droit.",
          "lesson_title": "Géométrie plane et théorème de Pythagore"
        },
        {
          "question": "Quelle étape permet de détecter une erreur de calcul ?",
          "answer": "La vérification du résultat par substitution, estimation ou calcul inverse.",
          "lesson_title": "Méthode de résolution et démonstration"
        }
      ]
    },
    {
      "domain_slug": "entrepreneuriat",
      "month_number": 1,
      "title": "Évaluation du mois 1 — Entrepreneuriat",
      "kind": "monthly",
      "questions": [
        {
          "question": "Une idée seule prouve-t-elle qu’un marché existe ?",
          "answer": "Non, il faut vérifier le besoin et la volonté de payer ou d’utiliser la solution.",
          "lesson_title": "Comprendre l’entrepreneuriat"
        },
        {
          "question": "Pourquoi poser des questions ouvertes pendant un entretien ?",
          "answer": "Pour laisser la personne décrire ses expériences sans lui suggérer la réponse.",
          "lesson_title": "Observer les besoins des clients"
        },
        {
          "question": "Quels trois éléments doit-on retrouver dans une proposition de valeur ?",
          "answer": "Client ciblé, problème ou besoin, bénéfice de la solution.",
          "lesson_title": "Formuler une proposition de valeur"
        }
      ]
    },
    {
      "domain_slug": "entrepreneuriat",
      "month_number": 2,
      "title": "Évaluation du mois 2 — Entrepreneuriat",
      "kind": "monthly",
      "questions": [
        {
          "question": "Pourquoi observer les concurrents ?",
          "answer": "Pour comprendre les alternatives existantes et identifier un positionnement réaliste.",
          "lesson_title": "Étudier un marché"
        },
        {
          "question": "Un persona doit-il être inventé sans enquête ?",
          "answer": "Non, il doit synthétiser des observations et hypothèses vérifiables.",
          "lesson_title": "Construire un persona utile"
        },
        {
          "question": "Pourquoi faut-il définir un critère de succès avant le test ?",
          "answer": "Pour éviter d’interpréter les résultats uniquement selon ses attentes.",
          "lesson_title": "Tester une idée à petite échelle"
        }
      ]
    },
    {
      "domain_slug": "entrepreneuriat",
      "month_number": 3,
      "title": "Évaluation du mois 3 — Entrepreneuriat",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quelle différence entre segment et cible ?",
          "answer": "Le segment est un groupe identifié ; la cible est le groupe que l’on décide de servir en priorité.",
          "lesson_title": "Segmenter et choisir une cible"
        },
        {
          "question": "Que représente une source de revenus ?",
          "answer": "La manière dont l’activité reçoit de l’argent en échange de la valeur fournie.",
          "lesson_title": "Définir un modèle économique"
        },
        {
          "question": "Pourquoi ne faut-il pas confondre marge et bénéfice net ?",
          "answer": "Parce que le bénéfice net tient compte de l’ensemble des charges, pas seulement du coût variable.",
          "lesson_title": "Calculer les coûts et le prix"
        }
      ]
    },
    {
      "domain_slug": "entrepreneuriat",
      "month_number": 4,
      "title": "Évaluation du mois 4 — Entrepreneuriat",
      "kind": "monthly",
      "questions": [
        {
          "question": "Que mesure la trésorerie ?",
          "answer": "L’argent disponible et les flux de liquidités.",
          "lesson_title": "Préparer un budget et une trésorerie"
        },
        {
          "question": "Pourquoi formaliser les étapes d’un processus ?",
          "answer": "Pour réduire les erreurs et rendre le service reproductible.",
          "lesson_title": "Organiser les opérations"
        },
        {
          "question": "Pourquoi une promesse commerciale doit-elle être vérifiable ?",
          "answer": "Pour ne pas tromper le client et préserver la confiance.",
          "lesson_title": "Comprendre les bases juridiques et éthiques"
        }
      ]
    },
    {
      "domain_slug": "entrepreneuriat",
      "month_number": 5,
      "title": "Évaluation du mois 5 — Entrepreneuriat",
      "kind": "monthly",
      "questions": [
        {
          "question": "Une marque peut-elle promettre une qualité qu’elle ne garantit pas ?",
          "answer": "Non, la promesse doit correspondre à l’expérience réellement fournie.",
          "lesson_title": "Construire une marque et un message"
        },
        {
          "question": "Quel indicateur permet de comparer le coût d’acquisition de deux canaux ?",
          "answer": "Le coût par client acquis.",
          "lesson_title": "Communiquer et choisir ses canaux"
        }
      ]
    },
    {
      "domain_slug": "entrepreneuriat",
      "month_number": 6,
      "title": "Évaluation du mois 6 — Entrepreneuriat",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel comportement renforce durablement la confiance ?",
          "answer": "La transparence et le respect des engagements.",
          "lesson_title": "Vendre et fidéliser avec respect"
        },
        {
          "question": "Pourquoi éviter de suivre trop d’indicateurs ?",
          "answer": "Parce qu’un tableau trop chargé masque les priorités et complique les décisions.",
          "lesson_title": "Mesurer les résultats et améliorer"
        },
        {
          "question": "Quel est le rôle principal d’un plan d’affaires ?",
          "answer": "Organiser et tester la cohérence du projet et communiquer ses hypothèses aux partenaires.",
          "lesson_title": "Présenter un plan d’affaires synthétique"
        }
      ]
    },
    {
      "domain_slug": "entrepreneuriat",
      "month_number": null,
      "title": "Examen final — Entrepreneuriat",
      "kind": "final",
      "questions": [
        {
          "question": "Une idée seule prouve-t-elle qu’un marché existe ?",
          "answer": "Non, il faut vérifier le besoin et la volonté de payer ou d’utiliser la solution.",
          "lesson_title": "Comprendre l’entrepreneuriat"
        },
        {
          "question": "Quels trois éléments doit-on retrouver dans une proposition de valeur ?",
          "answer": "Client ciblé, problème ou besoin, bénéfice de la solution.",
          "lesson_title": "Formuler une proposition de valeur"
        },
        {
          "question": "Un persona doit-il être inventé sans enquête ?",
          "answer": "Non, il doit synthétiser des observations et hypothèses vérifiables.",
          "lesson_title": "Construire un persona utile"
        },
        {
          "question": "Quelle différence entre segment et cible ?",
          "answer": "Le segment est un groupe identifié ; la cible est le groupe que l’on décide de servir en priorité.",
          "lesson_title": "Segmenter et choisir une cible"
        },
        {
          "question": "Pourquoi ne faut-il pas confondre marge et bénéfice net ?",
          "answer": "Parce que le bénéfice net tient compte de l’ensemble des charges, pas seulement du coût variable.",
          "lesson_title": "Calculer les coûts et le prix"
        },
        {
          "question": "Pourquoi une promesse commerciale doit-elle être vérifiable ?",
          "answer": "Pour ne pas tromper le client et préserver la confiance.",
          "lesson_title": "Comprendre les bases juridiques et éthiques"
        },
        {
          "question": "Pourquoi éviter de suivre trop d’indicateurs ?",
          "answer": "Parce qu’un tableau trop chargé masque les priorités et complique les décisions.",
          "lesson_title": "Mesurer les résultats et améliorer"
        }
      ]
    },
    {
      "domain_slug": "langues",
      "month_number": 1,
      "title": "Évaluation du mois 1 — Langues",
      "kind": "monthly",
      "questions": [
        {
          "question": "Combien de lettres compte l’alphabet anglais ?",
          "answer": "26.",
          "lesson_title": "Alphabet et sons essentiels en anglais"
        },
        {
          "question": "Quelle question demande le nom d’une personne ?",
          "answer": "What is your name?",
          "lesson_title": "Salutations et présentation"
        },
        {
          "question": "Quelle forme de be accompagne « they » ?",
          "answer": "Are.",
          "lesson_title": "Pronoms personnels et verbe be"
        }
      ]
    },
    {
      "domain_slug": "langues",
      "month_number": 2,
      "title": "Évaluation du mois 2 — Langues",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel article indéfini précède généralement un son voyelle ?",
          "answer": "An.",
          "lesson_title": "Articles, noms et pluriels"
        },
        {
          "question": "Quel auxiliaire utilise-t-on avec he/she/it dans une question au présent simple ?",
          "answer": "Does.",
          "lesson_title": "Présent simple et habitudes"
        },
        {
          "question": "Quel mot interrogatif demande une raison ?",
          "answer": "Why.",
          "lesson_title": "Questions et mots interrogatifs"
        }
      ]
    },
    {
      "domain_slug": "langues",
      "month_number": 3,
      "title": "Évaluation du mois 3 — Langues",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel auxiliaire précède le verbe en -ing ?",
          "answer": "Am, is ou are.",
          "lesson_title": "Présent continu"
        },
        {
          "question": "Quelle préposition accompagne souvent une heure précise ?",
          "answer": "At.",
          "lesson_title": "Prépositions de lieu et de temps"
        },
        {
          "question": "Quel auxiliaire sert à former une question au prétérit ?",
          "answer": "Did.",
          "lesson_title": "Passé simple des verbes réguliers"
        }
      ]
    },
    {
      "domain_slug": "langues",
      "month_number": 4,
      "title": "Évaluation du mois 4 — Langues",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel est le prétérit de « go » ?",
          "answer": "Went.",
          "lesson_title": "Verbes irréguliers fréquents"
        },
        {
          "question": "Quelle forme exprime souvent une intention déjà prévue ?",
          "answer": "Be going to.",
          "lesson_title": "Futur avec going to et will"
        },
        {
          "question": "Quel modal sert à donner un conseil ?",
          "answer": "Should.",
          "lesson_title": "Exprimer capacité, obligation et conseil"
        }
      ]
    },
    {
      "domain_slug": "langues",
      "month_number": 5,
      "title": "Évaluation du mois 5 — Langues",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel est le comparatif de « good » ?",
          "answer": "Better.",
          "lesson_title": "Comparer et décrire"
        },
        {
          "question": "Quel est l’objectif d’un résumé ?",
          "answer": "Restituer l’idée essentielle de façon concise.",
          "lesson_title": "Lire un texte court avec stratégie"
        }
      ]
    },
    {
      "domain_slug": "langues",
      "month_number": 6,
      "title": "Évaluation du mois 6 — Langues",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel élément aide le destinataire à comprendre immédiatement le sujet ?",
          "answer": "L’objet du message.",
          "lesson_title": "Écrire un e-mail simple et poli"
        },
        {
          "question": "Quel connecteur introduit souvent une opposition ?",
          "answer": "However.",
          "lesson_title": "Conversation, opinion et bilan"
        }
      ]
    },
    {
      "domain_slug": "langues",
      "month_number": null,
      "title": "Examen final — Langues",
      "kind": "final",
      "questions": [
        {
          "question": "Combien de lettres compte l’alphabet anglais ?",
          "answer": "26.",
          "lesson_title": "Alphabet et sons essentiels en anglais"
        },
        {
          "question": "Quelle forme de be accompagne « they » ?",
          "answer": "Are.",
          "lesson_title": "Pronoms personnels et verbe be"
        },
        {
          "question": "Quel auxiliaire utilise-t-on avec he/she/it dans une question au présent simple ?",
          "answer": "Does.",
          "lesson_title": "Présent simple et habitudes"
        },
        {
          "question": "Quel auxiliaire précède le verbe en -ing ?",
          "answer": "Am, is ou are.",
          "lesson_title": "Présent continu"
        },
        {
          "question": "Quel auxiliaire sert à former une question au prétérit ?",
          "answer": "Did.",
          "lesson_title": "Passé simple des verbes réguliers"
        },
        {
          "question": "Quel modal sert à donner un conseil ?",
          "answer": "Should.",
          "lesson_title": "Exprimer capacité, obligation et conseil"
        },
        {
          "question": "Quel connecteur introduit souvent une opposition ?",
          "answer": "However.",
          "lesson_title": "Conversation, opinion et bilan"
        }
      ]
    },
    {
      "domain_slug": "sciences",
      "month_number": 1,
      "title": "Évaluation du mois 1 — Sciences",
      "kind": "monthly",
      "questions": [
        {
          "question": "Pourquoi ne faire varier qu’une variable principale à la fois ?",
          "answer": "Pour mieux attribuer les différences observées à cette variable.",
          "lesson_title": "La démarche scientifique"
        },
        {
          "question": "Pourquoi écrire l’unité après une valeur ?",
          "answer": "Pour préciser la grandeur mesurée et éviter les ambiguïtés.",
          "lesson_title": "Mesures, unités et incertitudes"
        },
        {
          "question": "Comment appelle-t-on le passage du liquide au gaz ?",
          "answer": "La vaporisation.",
          "lesson_title": "Matière et états physiques"
        }
      ]
    },
    {
      "domain_slug": "sciences",
      "month_number": 2,
      "title": "Évaluation du mois 2 — Sciences",
      "kind": "monthly",
      "questions": [
        {
          "question": "Qu’est-ce qui définit un élément chimique ?",
          "answer": "Son nombre de protons.",
          "lesson_title": "Atomes, molécules et éléments"
        },
        {
          "question": "La filtration sépare-t-elle le sel déjà dissous dans l’eau ?",
          "answer": "Non, les ions ou molécules dissous passent avec le liquide.",
          "lesson_title": "Mélanges et séparation"
        },
        {
          "question": "Que conserve une équation chimique équilibrée ?",
          "answer": "Le nombre d’atomes de chaque élément.",
          "lesson_title": "Réactions chimiques et conservation"
        }
      ]
    },
    {
      "domain_slug": "sciences",
      "month_number": 3,
      "title": "Évaluation du mois 3 — Sciences",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quelle formule relie vitesse moyenne, distance et durée ?",
          "answer": "v = distance / durée.",
          "lesson_title": "Mouvement et vitesse"
        },
        {
          "question": "Que signifie une résultante des forces nulle ?",
          "answer": "Les forces se compensent ; l’accélération est nulle.",
          "lesson_title": "Forces et équilibre"
        },
        {
          "question": "L’énergie disparaît-elle lors d’une conversion ?",
          "answer": "Non, elle se transforme ou se transfère.",
          "lesson_title": "Énergie et transformations"
        }
      ]
    },
    {
      "domain_slug": "sciences",
      "month_number": 4,
      "title": "Évaluation du mois 4 — Sciences",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quelle unité mesure l’intensité du courant ?",
          "answer": "L’ampère.",
          "lesson_title": "Électricité et circuits simples"
        },
        {
          "question": "Quelle est l’unité de base du vivant ?",
          "answer": "La cellule.",
          "lesson_title": "Cellules et organisation du vivant"
        },
        {
          "question": "Quel système transporte les nutriments dans l’organisme ?",
          "answer": "Le système circulatoire, notamment le sang.",
          "lesson_title": "Nutrition et fonctionnement du corps"
        }
      ]
    },
    {
      "domain_slug": "sciences",
      "month_number": 5,
      "title": "Évaluation du mois 5 — Sciences",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quel rôle jouent les décomposeurs ?",
          "answer": "Ils recyclent la matière organique en éléments réutilisables dans l’écosystème.",
          "lesson_title": "Écosystèmes et biodiversité"
        },
        {
          "question": "Le climat se décrit-il à partir d’une seule journée ?",
          "answer": "Non, il nécessite des observations sur une longue période.",
          "lesson_title": "Terre, atmosphère et climat"
        }
      ]
    },
    {
      "domain_slug": "sciences",
      "month_number": 6,
      "title": "Évaluation du mois 6 — Sciences",
      "kind": "monthly",
      "questions": [
        {
          "question": "Quelle action intervient avant le recyclage dans la hiérarchie des déchets ?",
          "answer": "La prévention ou réduction à la source.",
          "lesson_title": "Ressources, pollution et durabilité"
        },
        {
          "question": "Pourquoi faut-il mentionner les limites d’une expérience ?",
          "answer": "Pour montrer ce que les données permettent réellement de conclure et ce qui reste incertain.",
          "lesson_title": "Lire des données et communiquer un résultat scientifique"
        }
      ]
    },
    {
      "domain_slug": "sciences",
      "month_number": null,
      "title": "Examen final — Sciences",
      "kind": "final",
      "questions": [
        {
          "question": "Pourquoi ne faire varier qu’une variable principale à la fois ?",
          "answer": "Pour mieux attribuer les différences observées à cette variable.",
          "lesson_title": "La démarche scientifique"
        },
        {
          "question": "Comment appelle-t-on le passage du liquide au gaz ?",
          "answer": "La vaporisation.",
          "lesson_title": "Matière et états physiques"
        },
        {
          "question": "La filtration sépare-t-elle le sel déjà dissous dans l’eau ?",
          "answer": "Non, les ions ou molécules dissous passent avec le liquide.",
          "lesson_title": "Mélanges et séparation"
        },
        {
          "question": "Quelle formule relie vitesse moyenne, distance et durée ?",
          "answer": "v = distance / durée.",
          "lesson_title": "Mouvement et vitesse"
        },
        {
          "question": "L’énergie disparaît-elle lors d’une conversion ?",
          "answer": "Non, elle se transforme ou se transfère.",
          "lesson_title": "Énergie et transformations"
        },
        {
          "question": "Quel système transporte les nutriments dans l’organisme ?",
          "answer": "Le système circulatoire, notamment le sang.",
          "lesson_title": "Nutrition et fonctionnement du corps"
        },
        {
          "question": "Pourquoi faut-il mentionner les limites d’une expérience ?",
          "answer": "Pour montrer ce que les données permettent réellement de conclure et ce qui reste incertain.",
          "lesson_title": "Lire des données et communiquer un résultat scientifique"
        }
      ]
    },
    {
      "domain_slug": "developpement-personnel",
      "month_number": 1,
      "title": "Évaluation du mois 1 — Développement personnel",
      "kind": "monthly",
      "questions": [
        {
          "question": "Pourquoi décrire un comportement plutôt que se définir par une étiquette ?",
          "answer": "Parce qu’un comportement précis peut être observé, évalué et amélioré.",
          "lesson_title": "Identifier ses forces et ses besoins"
        },
        {
          "question": "Quel élément rend un objectif mesurable ?",
          "answer": "Un indicateur observable permettant de vérifier le résultat.",
          "lesson_title": "Définir un objectif utile"
        },
        {
          "question": "Une valeur se manifeste surtout par quoi ?",
          "answer": "Par des choix et des comportements concrets.",
          "lesson_title": "Valeurs et responsabilité"
        }
      ]
    },
    {
      "domain_slug": "developpement-personnel",
      "month_number": 2,
      "title": "Évaluation du mois 2 — Développement personnel",
      "kind": "monthly",
      "questions": [
        {
          "question": "Pourquoi garder une marge dans un planning ?",
          "answer": "Pour absorber les imprévus et éviter qu’un retard désorganise toute la journée.",
          "lesson_title": "Planifier son temps"
        },
        {
          "question": "Pourquoi reformuler avec ses propres mots ?",
          "answer": "Pour vérifier qu’on a compris et renforcer la mémorisation.",
          "lesson_title": "Prendre des notes efficacement"
        },
        {
          "question": "Quelle méthode consiste à essayer de retrouver une réponse sans consulter le cours ?",
          "answer": "Le rappel actif.",
          "lesson_title": "Apprendre et mémoriser durablement"
        }
      ]
    },
    {
      "domain_slug": "developpement-personnel",
      "month_number": 3,
      "title": "Évaluation du mois 3 — Développement personnel",
      "kind": "monthly",
      "questions": [
        {
          "question": "Pourquoi découper une tâche complexe ?",
          "answer": "Pour réduire la charge mentale et rendre le démarrage plus facile.",
          "lesson_title": "Concentration et environnement de travail"
        },
        {
          "question": "Quelle technique vérifie qu’on a bien compris l’autre ?",
          "answer": "La reformulation suivie d’une confirmation.",
          "lesson_title": "Écoute active et empathie"
        },
        {
          "question": "Quel type de phrase favorise un échange moins accusateur ?",
          "answer": "Une phrase en « je » centrée sur les faits et le besoin.",
          "lesson_title": "S’exprimer clairement et avec respect"
        }
      ]
    },
    {
      "domain_slug": "developpement-personnel",
      "month_number": 4,
      "title": "Évaluation du mois 4 — Développement personnel",
      "kind": "monthly",
      "questions": [
        {
          "question": "Pourquoi les responsabilités doivent-elles être explicites ?",
          "answer": "Pour éviter les tâches oubliées, les doublons et les malentendus.",
          "lesson_title": "Coopérer et partager les responsabilités"
        },
        {
          "question": "Une stratégie saine doit-elle augmenter la pression ou aider à retrouver des repères ?",
          "answer": "Elle doit aider à retrouver des repères et du soutien.",
          "lesson_title": "Comprendre et réguler le stress"
        },
        {
          "question": "Quel est le premier objectif d’une médiation ?",
          "answer": "Comprendre les points de vue et clarifier le désaccord.",
          "lesson_title": "Résoudre un conflit"
        }
      ]
    },
    {
      "domain_slug": "developpement-personnel",
      "month_number": 5,
      "title": "Évaluation du mois 5 — Développement personnel",
      "kind": "monthly",
      "questions": [
        {
          "question": "Pourquoi définir les critères avant de comparer ?",
          "answer": "Pour limiter les décisions biaisées par une préférence déjà formée.",
          "lesson_title": "Prendre une décision raisonnée"
        },
        {
          "question": "Une opinion devient-elle automatiquement un fait parce qu’elle est populaire ?",
          "answer": "Non, sa popularité ne remplace pas les preuves.",
          "lesson_title": "Esprit critique et information"
        }
      ]
    },
    {
      "domain_slug": "developpement-personnel",
      "month_number": 6,
      "title": "Évaluation du mois 6 — Développement personnel",
      "kind": "monthly",
      "questions": [
        {
          "question": "Pourquoi un projet doit-il pouvoir évoluer ?",
          "answer": "Parce que les expériences et informations nouvelles peuvent modifier les priorités et les moyens.",
          "lesson_title": "Construire un projet personnel"
        },
        {
          "question": "Demander de l’aide est-il contraire à l’autonomie ?",
          "answer": "Non, savoir identifier quand et à qui demander de l’aide fait partie de l’autonomie.",
          "lesson_title": "Autonomie, intégrité et bilan final"
        }
      ]
    },
    {
      "domain_slug": "developpement-personnel",
      "month_number": null,
      "title": "Examen final — Développement personnel",
      "kind": "final",
      "questions": [
        {
          "question": "Pourquoi décrire un comportement plutôt que se définir par une étiquette ?",
          "answer": "Parce qu’un comportement précis peut être observé, évalué et amélioré.",
          "lesson_title": "Identifier ses forces et ses besoins"
        },
        {
          "question": "Une valeur se manifeste surtout par quoi ?",
          "answer": "Par des choix et des comportements concrets.",
          "lesson_title": "Valeurs et responsabilité"
        },
        {
          "question": "Pourquoi reformuler avec ses propres mots ?",
          "answer": "Pour vérifier qu’on a compris et renforcer la mémorisation.",
          "lesson_title": "Prendre des notes efficacement"
        },
        {
          "question": "Pourquoi découper une tâche complexe ?",
          "answer": "Pour réduire la charge mentale et rendre le démarrage plus facile.",
          "lesson_title": "Concentration et environnement de travail"
        },
        {
          "question": "Quel type de phrase favorise un échange moins accusateur ?",
          "answer": "Une phrase en « je » centrée sur les faits et le besoin.",
          "lesson_title": "S’exprimer clairement et avec respect"
        },
        {
          "question": "Quel est le premier objectif d’une médiation ?",
          "answer": "Comprendre les points de vue et clarifier le désaccord.",
          "lesson_title": "Résoudre un conflit"
        },
        {
          "question": "Demander de l’aide est-il contraire à l’autonomie ?",
          "answer": "Non, savoir identifier quand et à qui demander de l’aide fait partie de l’autonomie.",
          "lesson_title": "Autonomie, intégrité et bilan final"
        }
      ]
    }
  ]
};
export const domainCurriculum = curriculum.domains;
export const lessons = curriculum.lessons;
export const assessments = curriculum.assessments;
