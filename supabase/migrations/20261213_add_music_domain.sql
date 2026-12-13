-- HAIFY: six-month music curriculum (guitar and piano)
insert into public.domains (slug,title,category,description,icon,color,monthly_price_usd,duration_months)
values ('musique','Musique : guitare & piano','ARTS & MUSIQUE','Apprenez la guitare et le piano progressivement : rythme, accords, lecture, mélodie et pratique.','♫','peach',3.00,6)
on conflict (slug) do update set title=excluded.title,category=excluded.category,description=excluded.description,icon=excluded.icon,color=excluded.color,monthly_price_usd=excluded.monthly_price_usd,duration_months=excluded.duration_months;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Découvrir la guitare et le piano','Identifier les instruments, leur posture et les règles de pratique.','## Objectifs
Reconnaître les parties de la guitare et du piano et adopter une posture confortable.

## Cours
La guitare produit le son par vibration des cordes. Le piano actionne des marteaux qui frappent des cordes. À la guitare, repère la caisse, le manche, les frettes, les cordes et les mécaniques. Au piano, repère les touches blanches et noires, les groupes de deux et trois touches noires.

## Pratique guidée
**Guitare :** assieds-toi stablement, garde les épaules détendues et pose l’instrument sans forcer le poignet.

**Piano :** assieds-toi au centre du clavier, garde le dos naturel et arrondis légèrement les doigts.

## Exercice
Dessine ou décris cinq parties de chaque instrument. Explique comment installer ton corps avant de jouer.

## À retenir
Le confort, l’écoute et la régularité comptent davantage que la vitesse.',1,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Rythme, pulsation et silence','Comprendre la pulsation, les mesures et les valeurs rythmiques.','## Objectifs
Sentir une pulsation régulière et compter en quatre temps.

## Cours
La pulsation est le battement régulier de la musique. Une mesure organise les temps. En 4/4, on compte 1-2-3-4. Une noire vaut un temps, une blanche deux temps et une ronde quatre temps. Le silence est aussi une durée musicale.

## Pratique guitare
Frappe doucement les cordes étouffées sur chaque temps, puis alterne son et silence.

## Pratique piano
Joue une seule touche avec un doigt sur chaque temps, en comptant à voix haute.

## Exercice
Crée deux mesures en 4/4 avec des noires, blanches et silences. Tape-les sans instrument puis joue-les.',2,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Premières notes et cordes','Jouer des notes simples et reconnaître les hauteurs.','## Objectifs
Identifier les notes do, ré, mi, fa, sol, la, si.

## Cours
Les notes se répètent dans des octaves. Sur le piano, le do se trouve juste à gauche d’un groupe de deux touches noires. Sur la guitare, chaque corde à vide possède une hauteur précise ; en accordage standard, de la plus grave à la plus aiguë : mi, la, ré, sol, si, mi.

## Pratique guitare
Nomme les six cordes à vide, une par une, et écoute leur différence.

## Pratique piano
Repère tous les do visibles puis joue do-ré-mi-fa-sol en montant et en descendant.

## Exercice
Enregistre ou note une courte montée de cinq notes sur ton instrument.',3,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Coordination des mains','Développer une coordination simple et régulière.','## Objectifs
Coordonner geste, écoute et pulsation sans précipitation.

## Cours
La coordination se construit lentement. Commence avec un mouvement isolé, puis ajoute une deuxième action. Travaille lentement et arrête-toi si une tension apparaît.

## Guitare
La main qui tient le médiator ou pince les cordes joue quatre pulsations régulières ; l’autre main peut d’abord laisser les cordes à vide.

## Piano
La main droite joue cinq notes ascendantes puis descendantes. Ensuite, la main gauche joue une note tenue pendant quatre temps.

## Exercice
Réalise deux séries lentes et décris ce qui est facile ou difficile.',4,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Lire une grille et les accords','Comprendre les symboles d’accords et les diagrammes.','## Objectifs
Lire les symboles C, G, Am, F et comprendre une grille simple.

## Cours
Un accord rassemble plusieurs notes jouées ensemble ou successivement. Les lettres désignent les notes : C=do, D=ré, E=mi, F=fa, G=sol, A=la, B=si. Le suffixe m indique un accord mineur.

## Guitare
Apprends à lire un diagramme : cordes verticales, frettes horizontales, points pour les doigts. Commence par Am et Em à vitesse lente.

## Piano
Construis C majeur avec do-mi-sol et Am avec la-do-mi. Joue les notes ensemble, sans forcer.

## Exercice
Écris les notes de C et Am et explique la différence entre majeur et mineur.',5,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Premiers accords et accompagnement','Jouer des accords simples dans une pulsation stable.','## Objectifs
Enchaîner deux accords et accompagner une pulsation.

## Guitare
Travaille Em puis Am. Place les doigts près des frettes, corde par corde, et vérifie que chaque note sonne clairement. Utilise un mouvement descendant doux sur quatre temps.

## Piano
Joue C majeur puis Am en position fondamentale. Compte quatre temps entre les changements.

## Méthode
Répète très lentement, puis augmente légèrement la vitesse seulement si le son reste propre.

## Exercice
Enchaîne les deux accords pendant quatre mesures et note le tempo utilisé.',6,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Mélodie et lecture musicale','Lire une courte mélodie et comprendre la portée.','## Objectifs
Comprendre la portée, la clé de sol et le mouvement mélodique.

## Cours
La portée comporte cinq lignes et quatre interlignes. La clé de sol situe le sol de référence. Une mélodie avance par notes conjointes ou par sauts. Le rythme donne la durée de chaque note.

## Guitare
Joue une mélodie de trois à cinq notes sur une seule corde, lentement et avec un son régulier.

## Piano
Joue do-ré-mi-ré-do avec les doigts 1-2-3-2-1 de la main droite.

## Exercice
Écris ou dessine une mélodie de cinq notes et joue-la deux fois.',7,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Accords majeurs et mineurs','Distinguer les couleurs harmoniques majeures et mineures.','## Objectifs
Construire et écouter les triades majeures et mineures.

## Cours
Une triade majeure contient fondamentale, tierce majeure et quinte juste. Une triade mineure remplace la tierce majeure par une tierce mineure. Cette seule différence change la couleur de l’accord.

## Guitare
Compare les positions ouvertes de C et Am, puis G et Em si elles sont confortables.

## Piano
Compare C (do-mi-sol) et Cm (do-mi bémol-sol), puis A mineur (la-do-mi).

## Exercice
Joue deux accords majeurs et deux mineurs et décris ce que tu entends.',8,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Changer d’accord sans perdre le tempo','Fluidifier les transitions entre accords.','## Objectifs
Préparer les doigts avant le changement d’accord.

## Cours
Un changement propre se prépare en repérant les doigts communs, en anticipant la forme suivante et en gardant une pulsation lente.

## Guitare
Travaille Em-Am puis C-G. Déplace les doigts sans serrer excessivement le manche.

## Piano
Enchaîne C-G-Am-F en utilisant les renversements les plus proches pour limiter les déplacements.

## Exercice
Répète chaque transition pendant une minute à tempo lent. Note celle qui demande le plus de travail.',9,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Gammes et tonalités','Comprendre les gammes majeures et leurs notes.','## Objectifs
Construire une gamme majeure et reconnaître sa tonique.

## Cours
La gamme majeure suit le schéma ton-ton-demi-ton-ton-ton-ton-demi-ton. La tonalité donne un centre musical. La gamme de do majeur utilise les notes do, ré, mi, fa, sol, la, si.

## Guitare
Joue une gamme de do adaptée à une position simple, en nommant chaque note.

## Piano
Joue do majeur sur une octave avec doigtés progressifs 1-2-3-1-2-3-4-5.

## Exercice
Écris les sept notes de do majeur et joue-les en montant et descendant.',10,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Arpèges et accompagnements','Transformer un accord en motif d’accompagnement.','## Objectifs
Jouer les notes d’un accord séparément et garder la régularité.

## Cours
Un arpège joue successivement les notes d’un accord. Il peut soutenir une mélodie ou accompagner un chant.

## Guitare
Sur Em, joue les cordes une par une avec un mouvement régulier, en écoutant chaque note.

## Piano
Sur C majeur, joue do-sol-mi-sol puis répète. Garde une dynamique douce et égale.

## Exercice
Crée un motif d’arpège de quatre temps et répète-le huit fois.',11,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Nuances, articulation et expression','Donner une intention musicale à une phrase.','## Objectifs
Contrôler le volume, la durée et l’attaque des notes.

## Cours
La nuance indique l’intensité : piano signifie doux, forte signifie fort. Le crescendo augmente progressivement le volume. Le legato relie les notes ; le staccato les rend courtes et détachées.

## Guitare
Joue une même suite de notes doucement puis plus fort, sans sacrifier la qualité du son.

## Piano
Joue cinq notes en legato puis en staccato, à volume modéré.

## Exercice
Interprète une phrase de cinq notes avec deux nuances et explique ton choix.',12,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Construire une chanson simple','Associer harmonie, rythme et mélodie.','## Objectifs
Organiser une courte pièce avec une structure claire.

## Cours
Une chanson peut comporter une introduction, un couplet et un refrain. Une progression d’accords répétée crée un cadre. La mélodie doit rester adaptée à l’accompagnement.

## Guitare
Choisis deux ou trois accords appris et crée un motif rythmique régulier.

## Piano
Joue les accords à la main gauche et une mélodie courte à la main droite, très lentement.

## Exercice
Prépare une structure de huit mesures avec début, répétition et conclusion.',13,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Écoute et relevé musical','Développer l’écoute active et reproduire de courtes phrases.','## Objectifs
Repérer le rythme, la direction mélodique et les changements d’accords.

## Cours
L’écoute active consiste à isoler un élément : pulsation, basse, mélodie ou harmonie. On peut reproduire une courte phrase en la chantant avant de la jouer.

## Guitare
Écoute une phrase simple, chante-la, puis retrouve-la sur une corde.

## Piano
Reproduis une phrase de trois à cinq notes après l’avoir chantée.

## Exercice
Décris une musique que tu connais : tempo ressenti, instruments, rythme et caractère.',14,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Technique personnelle et routine','Construire une routine équilibrée de pratique.','## Objectifs
Planifier une séance courte, variée et régulière.

## Cours
Une séance peut contenir échauffement doux, technique, répertoire et bilan. La qualité d’attention est plus importante que la durée. Fais des pauses et évite toute posture douloureuse.

## Guitare
Routine proposée : accordage, cordes à vide, changements d’accords, morceau court.

## Piano
Routine proposée : posture, cinq notes, gamme, accords, morceau court.

## Exercice
Crée un planning hebdomadaire réaliste de quatre séances et définis un objectif pour chacune.',15,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.lessons (domain_slug,title,summary,content_md,position,published) values ('musique','Projet final : interpréter un morceau','Préparer et présenter une interprétation complète.','## Objectifs
Assembler rythme, notes, accords, coordination et expression.

## Préparation
Choisis un morceau adapté à ton niveau ou compose une pièce originale courte. Décompose-le en petites sections, travaille lentement, puis assemble-les.

## Guitare
Présente une introduction, une progression d’accords et une fin clairement marquée.

## Piano
Présente une mélodie accompagnée d’accords ou de basses simples, avec une dynamique maîtrisée.

## Évaluation personnelle
Vérifie la régularité, la justesse, la fluidité, la posture et l’expression. Enregistre ta prestation pour repérer un axe d’amélioration.

## Exercice final
Présente une interprétation de 1 à 2 minutes et rédige un bilan de tes progrès.',16,true) on conflict (domain_slug,position) do update set title=excluded.title,summary=excluded.summary,content_md=excluded.content_md,published=true;
insert into public.assessments (domain_slug,month_number,kind,title,questions,published) values ('musique',1,'monthly','Évaluation du mois 1', '[{"question":"Nomme cinq parties de la guitare et cinq éléments du clavier de piano."},{"question":"Explique la différence entre pulsation et mesure."},{"question":"Écris les notes de do à si dans l’ordre."}]'::jsonb,true) on conflict (domain_slug,month_number) where kind='monthly' do update set title=excluded.title,questions=excluded.questions,published=true;
insert into public.assessments (domain_slug,month_number,kind,title,questions,published) values ('musique',2,'monthly','Évaluation du mois 2', '[{"question":"Explique ce qu’est un accord majeur et un accord mineur."},{"question":"Décris comment jouer un accord Em à la guitare ou C majeur au piano."},{"question":"Propose un exercice de coordination de quatre temps."}]'::jsonb,true) on conflict (domain_slug,month_number) where kind='monthly' do update set title=excluded.title,questions=excluded.questions,published=true;
insert into public.assessments (domain_slug,month_number,kind,title,questions,published) values ('musique',3,'monthly','Évaluation du mois 3', '[{"question":"Explique comment lire une portée en clé de sol."},{"question":"Écris les notes de la gamme de do majeur."},{"question":"Décris une méthode pour changer d’accord sans perdre le tempo."}]'::jsonb,true) on conflict (domain_slug,month_number) where kind='monthly' do update set title=excluded.title,questions=excluded.questions,published=true;
insert into public.assessments (domain_slug,month_number,kind,title,questions,published) values ('musique',4,'monthly','Évaluation du mois 4', '[{"question":"Qu’est-ce qu’un arpège ?"},{"question":"Explique la différence entre legato et staccato."},{"question":"Construis une courte progression de deux ou trois accords."}]'::jsonb,true) on conflict (domain_slug,month_number) where kind='monthly' do update set title=excluded.title,questions=excluded.questions,published=true;
insert into public.assessments (domain_slug,month_number,kind,title,questions,published) values ('musique',5,'monthly','Évaluation du mois 5', '[{"question":"Décris une méthode d’écoute active."},{"question":"Propose une structure simple de chanson."},{"question":"Construis une routine de pratique adaptée à ton instrument."}]'::jsonb,true) on conflict (domain_slug,month_number) where kind='monthly' do update set title=excluded.title,questions=excluded.questions,published=true;
insert into public.assessments (domain_slug,month_number,kind,title,questions,published) values ('musique',6,'monthly','Évaluation du mois 6', '[{"question":"Présente le morceau choisi pour ton projet final et sa structure."},{"question":"Décris les difficultés rencontrées et les solutions essayées."},{"question":"Évalue ton rythme, ta précision, ta coordination et ton expression."}]'::jsonb,true) on conflict (domain_slug,month_number) where kind='monthly' do update set title=excluded.title,questions=excluded.questions,published=true;
insert into public.assessments (domain_slug,month_number,kind,title,questions,published) values ('musique',null,'final','Examen final — parcours musique','[{"question":"Présente ton interprétation finale et explique les choix musicaux effectués."},{"question":"Décris les éléments techniques que tu maîtrises désormais à la guitare ou au piano."},{"question":"Propose un plan de progression pour les trois prochains mois."}]'::jsonb,true) on conflict (domain_slug) where kind='final' do update set title=excluded.title,questions=excluded.questions,published=true;
