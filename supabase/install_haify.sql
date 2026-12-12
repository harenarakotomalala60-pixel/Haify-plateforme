-- HAIFY one-shot database installer.
-- Executes schema, assessment tables, admin access and all curriculum content.
-- Safe to re-run: tables/indexes/policies are guarded and seed rows use ON CONFLICT DO NOTHING.
begin;


-- ============================================================
-- SOURCE: supabase/migrations/202612120001_initial_haify_schema.sql
-- ============================================================
-- HAIFY initial Supabase schema
-- Apply this file once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.domains (
  slug text primary key,
  title text not null,
  category text not null,
  description text not null,
  icon text not null default '•',
  color text not null default 'mint',
  monthly_price_usd numeric(8,2) not null default 3.00 check (monthly_price_usd >= 0),
  duration_months integer not null default 6 check (duration_months > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  domain_slug text not null references public.domains(slug) on delete cascade,
  title text not null,
  summary text not null default '',
  content_md text not null default '',
  position integer not null check (position > 0),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  unique(domain_slug, position)
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_slug text not null references public.domains(slug) on delete restrict,
  status text not null default 'pending_payment'
    check (status in ('pending_payment','active','cancelled','expired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, domain_slug)
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

create index if not exists lessons_domain_position_idx on public.lessons(domain_slug, position);
create index if not exists enrollments_user_status_idx on public.enrollments(user_id, status);
create index if not exists lesson_progress_user_idx on public.lesson_progress(user_id);

insert into public.domains (slug,title,category,description,icon,color)
values
 ('informatique','Informatique','TECHNOLOGIE','Maîtrisez les bases du numérique, de la programmation et des outils informatiques.','⌘','mint'),
 ('mathematiques','Mathématiques','SCIENCES','Développez votre logique, votre raisonnement et vos capacités de résolution.','∑','sand'),
 ('entrepreneuriat','Entrepreneuriat','BUSINESS','Apprenez à structurer une idée, gérer un projet et comprendre une entreprise.','↗','peach'),
 ('langues','Langues','COMMUNICATION','Progressez en expression, compréhension et communication.','文','lavender'),
 ('sciences','Sciences','CONNAISSANCES','Explorez les principes scientifiques et leur application dans la vie réelle.','⚛','blue'),
 ('developpement-personnel','Développement personnel','AUTONOMIE','Renforcez votre méthode de travail, votre responsabilité et votre autonomie.','✳','rose')
on conflict (slug) do update set
 title=excluded.title, category=excluded.category, description=excluded.description,
 icon=excluded.icon, color=excluded.color;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name',''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute procedure public.set_updated_at();

drop trigger if exists enrollments_set_updated_at on public.enrollments;
create trigger enrollments_set_updated_at before update on public.enrollments
for each row execute procedure public.set_updated_at();

create or replace function public.has_active_enrollment(p_domain_slug text)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.enrollments e
    where e.user_id = auth.uid()
      and e.domain_slug = p_domain_slug
      and e.status = 'active'
  );
$$;

alter table public.profiles enable row level security;
alter table public.domains enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;

drop policy if exists "Profiles are readable by their owner" on public.profiles;
create policy "Profiles are readable by their owner" on public.profiles
for select to authenticated using (auth.uid() = id);
drop policy if exists "Profiles are editable by their owner" on public.profiles;
create policy "Profiles are editable by their owner" on public.profiles
for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Domains are public" on public.domains;
create policy "Domains are public" on public.domains
for select to anon, authenticated using (true);

drop policy if exists "Published lessons are public" on public.lessons;
create policy "Published lessons are public" on public.lessons
for select to anon, authenticated using (published = true);
drop policy if exists "Enrolled users can read unpublished lessons" on public.lessons;
create policy "Enrolled users can read unpublished lessons" on public.lessons
for select to authenticated using (public.has_active_enrollment(domain_slug));

drop policy if exists "Users can view their enrollments" on public.enrollments;
create policy "Users can view their enrollments" on public.enrollments
for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can request an enrollment" on public.enrollments;
create policy "Users can request an enrollment" on public.enrollments
for insert to authenticated with check (auth.uid() = user_id and status = 'pending_payment');

drop policy if exists "Users can view their lesson progress" on public.lesson_progress;
create policy "Users can view their lesson progress" on public.lesson_progress
for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Enrolled users can record lesson progress" on public.lesson_progress;
create policy "Enrolled users can record lesson progress" on public.lesson_progress
for insert to authenticated
with check (
  auth.uid() = user_id
  and exists (
    select 1 from public.lessons l
    where l.id = lesson_id
      and public.has_active_enrollment(l.domain_slug)
  )
);
drop policy if exists "Users can remove their lesson progress" on public.lesson_progress;
create policy "Users can remove their lesson progress" on public.lesson_progress
for delete to authenticated using (auth.uid() = user_id);

grant usage on schema public to anon, authenticated;
grant select on public.domains to anon, authenticated;
grant select on public.lessons to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert on public.enrollments to authenticated;
grant select, insert, delete on public.lesson_progress to authenticated;
grant execute on function public.has_active_enrollment(text) to authenticated;




-- ============================================================
-- SOURCE: supabase/migrations/202612120002_learning_ai_assessments.sql
-- ============================================================
-- HAIFY learning assessments, progress and AI usage limits.
-- Run after 202612120001_initial_haify_schema.sql.

-- Course content is protected by active enrollment; do not expose full lessons publicly.
drop policy if exists "Published lessons are public" on public.lessons;
drop policy if exists "Enrolled users can read unpublished lessons" on public.lessons;
create policy "Active learners can read lessons" on public.lessons
for select to authenticated using (public.has_active_enrollment(domain_slug));

create table if not exists public.assessments (
 id uuid primary key default gen_random_uuid(),
 domain_slug text not null references public.domains(slug) on delete cascade,
 month_number integer,
 kind text not null check(kind in ('monthly','final')),
 title text not null,
 questions jsonb not null default '[]'::jsonb,
 published boolean not null default true,
 created_at timestamptz not null default now(),
 check ((kind='monthly' and month_number between 1 and 6) or (kind='final' and month_number is null))
);
create unique index if not exists assessments_monthly_unique on public.assessments(domain_slug,month_number) where kind='monthly';
create unique index if not exists assessments_final_unique on public.assessments(domain_slug) where kind='final';

create table if not exists public.assessment_attempts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 assessment_id uuid not null references public.assessments(id) on delete cascade,
 answers jsonb not null default '[]'::jsonb,
 score numeric(5,2) not null check(score between 0 and 100),
 passed boolean not null,
 submitted_at timestamptz not null default now()
);
create index if not exists assessment_attempts_user_idx on public.assessment_attempts(user_id,submitted_at desc);

create table if not exists public.ai_daily_usage (
 user_id uuid not null references auth.users(id) on delete cascade,
 usage_date date not null default (now() at time zone 'utc')::date,
 request_count integer not null default 0 check(request_count between 0 and 30),
 primary key(user_id,usage_date)
);

create or replace function public.consume_haify_ai_request(p_user_id uuid)
returns integer language plpgsql security definer set search_path = '' as $$
declare v_count integer;
begin
 insert into public.ai_daily_usage(user_id,usage_date,request_count)
 values(p_user_id,(now() at time zone 'utc')::date,1)
 on conflict(user_id,usage_date) do update
 set request_count=public.ai_daily_usage.request_count+1
 where public.ai_daily_usage.request_count < 30
 returning request_count into v_count;
 if v_count is null then return 0; end if;
 return v_count;
end; $$;

alter table public.assessments enable row level security;
alter table public.assessment_attempts enable row level security;
alter table public.ai_daily_usage enable row level security;
drop policy if exists "Enrolled learners can read assessments" on public.assessments;
create policy "Enrolled learners can read assessments" on public.assessments
for select to authenticated using (published and public.has_active_enrollment(domain_slug));
drop policy if exists "Learners can read own assessment attempts" on public.assessment_attempts;
create policy "Learners can read own assessment attempts" on public.assessment_attempts
for select to authenticated using (auth.uid()=user_id);
drop policy if exists "Learners can submit own assessment attempts" on public.assessment_attempts;
create policy "Learners can submit own assessment attempts" on public.assessment_attempts
for insert to authenticated with check (auth.uid()=user_id and exists(select 1 from public.assessments a where a.id=assessment_id and public.has_active_enrollment(a.domain_slug)));
-- Usage table and RPC are only for trusted server-side service-role calls.
revoke all on public.ai_daily_usage from anon, authenticated;
revoke all on function public.consume_haify_ai_request(uuid) from public, anon, authenticated;
grant execute on function public.consume_haify_ai_request(uuid) to service_role;
grant select on public.assessments to authenticated;
grant select,insert on public.assessment_attempts to authenticated;




-- ============================================================
-- SOURCE: supabase/migrations/202612120003_admin_manual_access.sql
-- ============================================================
-- HAIFY administration and manual enrollment control (payments remain disabled).
-- Run after 202612120002_learning_ai_assessments.sql.

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

drop policy if exists "Admins can read their own admin membership" on public.admin_users;
create policy "Admins can read their own admin membership"
on public.admin_users for select to authenticated
using (auth.uid() = user_id);

create or replace function public.is_haify_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users a where a.user_id = auth.uid()
  );
$$;

create or replace function public.admin_list_enrollments()
returns table (
  enrollment_id uuid,
  user_id uuid,
  email text,
  full_name text,
  domain_slug text,
  status text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_haify_admin() then
    raise exception 'Accès administrateur requis' using errcode = '42501';
  end if;

  return query
  select e.id, e.user_id, u.email::text,
         coalesce(p.full_name, ''), e.domain_slug, e.status, e.created_at
  from public.enrollments e
  join auth.users u on u.id = e.user_id
  left join public.profiles p on p.id = e.user_id
  order by e.created_at desc;
end;
$$;

create or replace function public.admin_set_enrollment_status(
  p_enrollment_id uuid,
  p_status text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_haify_admin() then
    raise exception 'Accès administrateur requis' using errcode = '42501';
  end if;
  if p_status is null or p_status not in ('pending_payment','active','cancelled','expired') then
    raise exception 'Statut invalide';
  end if;

  update public.enrollments
  set status = p_status, updated_at = now()
  where id = p_enrollment_id;

  if not found then
    raise exception 'Inscription introuvable';
  end if;
  return true;
end;
$$;

revoke all on function public.is_haify_admin() from public, anon;
revoke all on function public.admin_list_enrollments() from public, anon;
revoke all on function public.admin_set_enrollment_status(uuid,text) from public, anon;
grant execute on function public.is_haify_admin() to authenticated;
grant execute on function public.admin_list_enrollments() to authenticated;
grant execute on function public.admin_set_enrollment_status(uuid,text) to authenticated;
grant select on public.admin_users to authenticated;

-- Après avoir créé ton compte HAIFY, remplace l'adresse ci-dessous par
-- l'adresse e-mail exacte du compte administrateur puis exécute :
-- insert into public.admin_users(user_id)
-- select id from auth.users where email = 'TON-EMAIL@EXEMPLE.COM'
-- on conflict (user_id) do nothing;



-- ============================================================
-- SOURCE: supabase/seed/202612120002_haify_curriculum.sql
-- ============================================================
-- HAIFY curriculum seed: 96 lessons, 36 monthly assessments and 6 final exams.
insert into public.lessons (domain_slug,title,summary,content_md,position,published)
values
('informatique','Comprendre un ordinateur','Identifier les composants et distinguer matériel et logiciel.','## Objectifs
Identifier les composants et distinguer matériel et logiciel.

## Cours
Un ordinateur reçoit des données, les traite, les stocke et restitue un résultat. Le processeur exécute les instructions ; la mémoire vive conserve temporairement les données en cours ; le stockage garde les fichiers même après l’arrêt.

## Exemple expliqué
Lorsqu’on rédige un document, le processeur traite les actions, la RAM garde le document ouvert et le SSD enregistre le fichier.

## Exercice pratique
Classe cinq éléments de ton environnement en matériel ou logiciel et explique le rôle de deux composants.

## Corrigé détaillé
Clavier et écran : matériel ; système d’exploitation et navigateur : logiciels. Le processeur exécute les instructions, la RAM sert au travail temporaire et le SSD conserve les données.

## Vérification des acquis
**Question :** Quel composant conserve les fichiers après l’arrêt ?

**Réponse attendue :** Le stockage (SSD ou disque dur).',1,true),
('informatique','Utiliser un système d’exploitation','Organiser les fichiers, fenêtres, applications et paramètres.','## Objectifs
Organiser les fichiers, fenêtres, applications et paramètres.

## Cours
Le système d’exploitation coordonne le matériel et les applications. Un fichier contient des données ; un dossier regroupe des fichiers. Une extension indique souvent le format, par exemple .pdf ou .jpg.

## Exemple expliqué
Créer un dossier « Études », puis des sous-dossiers « Maths » et « Informatique » permet de retrouver les documents.

## Exercice pratique
Propose une arborescence de dossiers pour ranger cours, devoirs et images.

## Corrigé détaillé
Une organisation possible : Études/Cours/Maths, Études/Cours/Informatique, Études/Devoirs et Études/Images. Les noms doivent être explicites et cohérents.

## Vérification des acquis
**Question :** À quoi sert principalement un dossier ?

**Réponse attendue :** À regrouper et organiser des fichiers.',2,true),
('informatique','Gérer les fichiers et formats','Choisir un format adapté et éviter les pertes de données.','## Objectifs
Choisir un format adapté et éviter les pertes de données.

## Cours
Les formats définissent comment les informations sont encodées. PDF conserve généralement la mise en page ; DOCX est modifiable ; CSV stocke des données tabulaires ; PNG convient aux images avec transparence. Une sauvegarde est une copie indépendante.

## Exemple expliqué
Pour transmettre un rapport final, le PDF évite que la mise en page change facilement ; le fichier DOCX reste utile pour les corrections.

## Exercice pratique
Choisis un format pour un rapport final, un tableau de données et une image transparente.

## Corrigé détaillé
Rapport final : PDF ; données tabulaires : CSV ou XLSX ; image transparente : PNG. Le choix dépend de l’usage et des logiciels disponibles.

## Vérification des acquis
**Question :** Quel format est pratique pour échanger un document dont la mise en page doit rester stable ?

**Réponse attendue :** PDF.',3,true),
('informatique','Naviguer sur Internet avec méthode','Comprendre navigateur, moteur de recherche, URL et sources.','## Objectifs
Comprendre navigateur, moteur de recherche, URL et sources.

## Cours
Le navigateur affiche les pages web. Le moteur de recherche indexe des pages et propose des résultats. Une URL identifie une ressource. Pour évaluer une information, vérifie l’auteur, la date, les preuves et la corroboration par d’autres sources fiables.

## Exemple expliqué
Une page institutionnelle datée et signée est souvent plus vérifiable qu’une publication anonyme sans références.

## Exercice pratique
Trouve un sujet d’actualité et rédige trois critères pour vérifier une page qui en parle.

## Corrigé détaillé
Vérifier l’identité de l’auteur ou de l’organisme, la date de publication et les preuves citées ; comparer ensuite avec au moins une source indépendante.

## Vérification des acquis
**Question :** Quel élément aide à savoir qui est responsable d’une information ?

**Réponse attendue :** L’auteur ou l’organisme éditeur clairement identifié.',4,true),
('informatique','Comprendre le réseau et Internet','Distinguer réseau local, routeur, adresse IP et Internet.','## Objectifs
Distinguer réseau local, routeur, adresse IP et Internet.

## Cours
Un réseau relie des appareils pour échanger des données. Le routeur dirige les paquets entre réseaux. Une adresse IP identifie une interface sur un réseau. Internet est un ensemble mondial de réseaux interconnectés.

## Exemple expliqué
À la maison, le téléphone et l’ordinateur rejoignent le routeur Wi-Fi, qui les relie au fournisseur d’accès.

## Exercice pratique
Explique le trajet général d’une requête lorsque tu ouvres un site web.

## Corrigé détaillé
L’appareil envoie une requête via le réseau local et le routeur ; elle traverse le fournisseur d’accès et Internet jusqu’au serveur, qui renvoie une réponse.

## Vérification des acquis
**Question :** Quel appareil dirige les données entre le réseau local et d’autres réseaux ?

**Réponse attendue :** Le routeur.',5,true),
('informatique','Découvrir le fonctionnement du Web','Comprendre client, serveur, requête et réponse HTTP.','## Objectifs
Comprendre client, serveur, requête et réponse HTTP.

## Cours
Le navigateur joue le rôle de client. Il envoie une requête à un serveur ; le serveur traite la demande et renvoie une réponse, souvent composée de HTML, CSS, JavaScript et de données.

## Exemple expliqué
Quand tu ouvres une page, le navigateur demande les ressources nécessaires et les assemble pour afficher l’interface.

## Exercice pratique
Dessine en mots les étapes entre la saisie d’une adresse web et l’affichage d’une page.

## Corrigé détaillé
Le navigateur résout le nom de domaine, contacte le serveur, envoie une requête, reçoit les ressources puis les interprète pour afficher la page.

## Vérification des acquis
**Question :** Quel est le rôle du serveur web ?

**Réponse attendue :** Recevoir les requêtes et renvoyer les ressources ou données demandées.',6,true),
('informatique','Comprendre les données et les tableaux','Structurer des données en lignes, colonnes et types.','## Objectifs
Structurer des données en lignes, colonnes et types.

## Cours
Une table organise des observations. Chaque ligne représente un enregistrement ; chaque colonne représente une variable. Les types (texte, nombre, date, booléen) évitent les confusions et facilitent les calculs.

## Exemple expliqué
Dans une liste d’élèves, une ligne représente un élève et les colonnes peuvent être nom, classe et moyenne.

## Exercice pratique
Crée le schéma d’un tableau de suivi de dépenses avec quatre colonnes adaptées.

## Corrigé détaillé
Date, catégorie, description, montant. Chaque dépense occupe une ligne et le montant doit être numérique pour permettre une somme.

## Vérification des acquis
**Question :** Dans un tableau, que représente généralement une ligne ?

**Réponse attendue :** Un enregistrement ou une observation.',7,true),
('informatique','Premiers pas en algorithmique','Décrire une solution en étapes ordonnées et finies.','## Objectifs
Décrire une solution en étapes ordonnées et finies.

## Cours
Un algorithme est une suite finie d’instructions non ambiguës qui transforme des données d’entrée en résultat. Il doit être compréhensible, correct et terminer.

## Exemple expliqué
Pour calculer une moyenne : lire les notes, les additionner, diviser par le nombre de notes, afficher le résultat.

## Exercice pratique
Écris les étapes d’un algorithme qui calcule le périmètre d’un rectangle.

## Corrigé détaillé
Lire longueur L et largeur l ; calculer P = 2 × (L + l) ; afficher P. Les entrées doivent être des nombres.

## Vérification des acquis
**Question :** Quelle propriété signifie qu’un algorithme doit finir ?

**Réponse attendue :** La terminaison.',8,true),
('informatique','Variables et types de données','Stocker et manipuler des valeurs avec des variables.','## Objectifs
Stocker et manipuler des valeurs avec des variables.

## Cours
Une variable associe un nom à une valeur. Un type précise les opérations possibles : entier, réel, chaîne de caractères ou booléen. Choisir un type cohérent limite les erreurs.

## Exemple expliqué
prix = 12.5 stocke un réel ; quantite = 3 stocke un entier ; total = prix × quantite.

## Exercice pratique
Déclare les variables nécessaires pour mémoriser le nom d’un produit, son prix et sa quantité.

## Corrigé détaillé
nom : chaîne ; prix : réel ; quantité : entier ; total : réel calculé par prix × quantité.

## Vérification des acquis
**Question :** Quel type convient à une valeur vrai/faux ?

**Réponse attendue :** Le type booléen.',9,true),
('informatique','Conditions et décisions','Utiliser si, sinon et des conditions logiques.','## Objectifs
Utiliser si, sinon et des conditions logiques.

## Cours
Une condition est une expression évaluée à vrai ou faux. Une structure conditionnelle choisit une branche selon le résultat. ET, OU et NON combinent des conditions.

## Exemple expliqué
Si la moyenne est supérieure ou égale à 10, afficher « admis » ; sinon afficher « à renforcer ».

## Exercice pratique
Écris la logique qui affiche « majeur » si l’âge est au moins 18, sinon « mineur ».

## Corrigé détaillé
Si age >= 18 alors afficher « majeur », sinon afficher « mineur ». La comparaison produit un booléen.

## Vérification des acquis
**Question :** Quel est le résultat de 7 >= 10 ?

**Réponse attendue :** Faux.',10,true),
('informatique','Boucles et répétitions','Répéter une instruction avec une boucle contrôlée.','## Objectifs
Répéter une instruction avec une boucle contrôlée.

## Cours
Une boucle répète un bloc. Une boucle pour convient quand le nombre d’itérations est connu ; tant que convient quand la répétition dépend d’une condition. Il faut garantir une progression vers l’arrêt.

## Exemple expliqué
Pour afficher les nombres de 1 à 5, une boucle pour fait varier un compteur de 1 à 5.

## Exercice pratique
Décris une boucle qui additionne les nombres de 1 à 10.

## Corrigé détaillé
Initialiser somme à 0 ; pour i de 1 à 10, ajouter i à somme ; afficher somme. Le résultat est 55.

## Vérification des acquis
**Question :** Pourquoi une boucle tant que peut-elle devenir infinie ?

**Réponse attendue :** Parce que sa condition peut rester vraie si les variables ne progressent pas.',11,true),
('informatique','Fonctions et décomposition','Découper un programme en fonctions réutilisables.','## Objectifs
Découper un programme en fonctions réutilisables.

## Cours
Une fonction regroupe des instructions qui réalisent une tâche précise. Elle peut recevoir des paramètres et renvoyer une valeur. La décomposition facilite les tests et la maintenance.

## Exemple expliqué
Une fonction aireRectangle(longueur, largeur) renvoie longueur × largeur.

## Exercice pratique
Propose une fonction qui convertit des degrés Celsius en Fahrenheit.

## Corrigé détaillé
convertirCelsius(c) renvoie (c × 9/5) + 32. Le paramètre c est l’entrée et le résultat est la valeur convertie.

## Vérification des acquis
**Question :** Quel est l’intérêt principal d’une fonction ?

**Réponse attendue :** Réutiliser une tâche clairement définie et isoler sa logique.',12,true),
('informatique','Découvrir HTML et la structure d’une page','Construire la structure sémantique d’une page web.','## Objectifs
Construire la structure sémantique d’une page web.

## Cours
HTML décrit le contenu : titres, paragraphes, liens, images, listes et formulaires. Les balises sémantiques comme header, main et footer donnent du sens à la structure.

## Exemple expliqué
Une page de présentation peut contenir un h1, un paragraphe, une liste de services et un lien de contact.

## Exercice pratique
Décris la structure HTML d’une page qui présente une association.

## Corrigé détaillé
Un header avec le nom, un main avec h1 et paragraphes, une section activités, une liste de projets et un footer avec les contacts.

## Vérification des acquis
**Question :** Quel langage décrit principalement la structure du contenu web ?

**Réponse attendue :** HTML.',13,true),
('informatique','Mettre en forme avec CSS','Appliquer couleurs, espacements, typographie et mise en page.','## Objectifs
Appliquer couleurs, espacements, typographie et mise en page.

## Cours
CSS sépare la présentation du contenu. Une règle associe un sélecteur à des déclarations. Le modèle de boîte comprend contenu, padding, bordure et marge. Flexbox et Grid organisent les éléments.

## Exemple expliqué
Une carte peut avoir un padding de 16 px, une bordure discrète et un affichage flex pour aligner icône et texte.

## Exercice pratique
Explique comment centrer deux cartes côte à côte avec un espace régulier.

## Corrigé détaillé
Un conteneur en display:flex, gap défini et align-items approprié place les cartes sur une ligne ; flex-wrap permet le retour à la ligne sur petit écran.

## Vérification des acquis
**Question :** Quel espace se trouve entre le contenu et la bordure ?

**Réponse attendue :** Le padding.',14,true),
('informatique','Découvrir JavaScript dans le navigateur','Rendre une page interactive avec événements et fonctions.','## Objectifs
Rendre une page interactive avec événements et fonctions.

## Cours
JavaScript permet de réagir aux actions. Un événement comme click déclenche une fonction. Le DOM représente la structure de la page et peut être modifié par le script.

## Exemple expliqué
Un bouton « Afficher » peut écouter l’événement click puis révéler un message dans une zone dédiée.

## Exercice pratique
Décris le fonctionnement d’un bouton qui augmente un compteur à chaque clic.

## Corrigé détaillé
Créer une variable compteur initialisée à 0 ; à chaque clic, ajouter 1 puis mettre à jour le texte affiché. Le gestionnaire d’événement relie le clic à la fonction.

## Vérification des acquis
**Question :** Quel mécanisme déclenche une fonction lorsqu’un utilisateur clique ?

**Réponse attendue :** Un écouteur ou gestionnaire d’événement.',15,true),
('informatique','Créer un mini-projet web et le tester','Planifier, construire, vérifier et améliorer un petit site.','## Objectifs
Planifier, construire, vérifier et améliorer un petit site.

## Cours
Un projet commence par un besoin et des critères de réussite. On découpe les tâches, construit une première version, teste les parcours et corrige les défauts. Les tests vérifient aussi l’affichage mobile et l’accessibilité.

## Exemple expliqué
Pour une page de contact : définir les champs, créer le formulaire, vérifier les champs obligatoires et afficher un retour compréhensible.

## Exercice pratique
Propose un plan en cinq étapes pour créer un mini-site de présentation d’un club.

## Corrigé détaillé
1. Identifier le public et le contenu ; 2. dessiner les pages ; 3. créer la structure HTML ; 4. appliquer le CSS et les interactions ; 5. tester clavier, mobile, liens et formulaires.

## Vérification des acquis
**Question :** Quel est l’objectif d’un test fonctionnel ?

**Réponse attendue :** Vérifier qu’une fonctionnalité réalise correctement le comportement attendu.',16,true),
('mathematiques','Nombres et opérations','Maîtriser les opérations et les priorités de calcul.','## Objectifs
Maîtriser les opérations et les priorités de calcul.

## Cours
Les opérations suivent un ordre : parenthèses, puissances, multiplications et divisions, additions et soustractions. Les nombres relatifs se manipulent en tenant compte des signes.

## Exemple expliqué
3 + 2 × 5 = 13 car la multiplication est effectuée avant l’addition.

## Exercice pratique
Calcule 18 - 3 × (2 + 4) et justifie l’ordre.

## Corrigé détaillé
Parenthèses : 2 + 4 = 6 ; multiplication : 3 × 6 = 18 ; soustraction : 18 - 18 = 0.

## Vérification des acquis
**Question :** Quelle opération est prioritaire entre addition et multiplication ?

**Réponse attendue :** La multiplication.',1,true),
('mathematiques','Fractions et nombres décimaux','Comparer, simplifier et additionner des fractions.','## Objectifs
Comparer, simplifier et additionner des fractions.

## Cours
Une fraction a un numérateur et un dénominateur non nul. Pour additionner des fractions, on les exprime avec un dénominateur commun. Simplifier consiste à diviser numérateur et dénominateur par un même diviseur.

## Exemple expliqué
1/2 + 1/3 = 3/6 + 2/6 = 5/6.

## Exercice pratique
Calcule 3/4 - 1/6.

## Corrigé détaillé
Dénominateur commun 12 : 9/12 - 2/12 = 7/12.

## Vérification des acquis
**Question :** Comment obtenir un dénominateur commun ?

**Réponse attendue :** En utilisant un multiple commun des dénominateurs.',2,true),
('mathematiques','Pourcentages et proportionnalité','Calculer une proportion, une hausse et une réduction.','## Objectifs
Calculer une proportion, une hausse et une réduction.

## Cours
Un pourcentage p % représente p/100. Pour calculer p % d’une quantité Q, on fait Q × p/100. Une situation est proportionnelle si le quotient des grandeurs correspondantes est constant.

## Exemple expliqué
Une réduction de 20 % sur 50 donne 50 × 0,20 = 10, donc le prix réduit est 40.

## Exercice pratique
Un article coûte 80. Calcule son prix après une hausse de 15 %.

## Corrigé détaillé
Hausse = 80 × 0,15 = 12 ; nouveau prix = 80 + 12 = 92.

## Vérification des acquis
**Question :** 15 % sous forme décimale vaut combien ?

**Réponse attendue :** 0,15.',3,true),
('mathematiques','Puissances et racines','Utiliser les règles des puissances et comprendre la racine carrée.','## Objectifs
Utiliser les règles des puissances et comprendre la racine carrée.

## Cours
Pour une même base, a^m × a^n = a^(m+n) et a^m/a^n = a^(m-n) si a non nul. La racine carrée positive de x est le nombre dont le carré vaut x.

## Exemple expliqué
2^3 × 2^2 = 2^5 = 32 ; √49 = 7.

## Exercice pratique
Simplifie 3^2 × 3^4 puis calcule √81.

## Corrigé détaillé
3^(2+4) = 3^6 = 729 ; √81 = 9.

## Vérification des acquis
**Question :** Combien vaut a^0 pour a non nul ?

**Réponse attendue :** 1.',4,true),
('mathematiques','Expressions algébriques','Réduire et développer des expressions littérales.','## Objectifs
Réduire et développer des expressions littérales.

## Cours
Une expression littérale contient des nombres et des variables. On regroupe les termes semblables. La distributivité donne a(b+c)=ab+ac.

## Exemple expliqué
3x + 2x - 4 = 5x - 4 ; 2(x+3)=2x+6.

## Exercice pratique
Réduis 4a - 2 + 3a + 5 puis développe 3(x - 2).

## Corrigé détaillé
4a+3a=7a et -2+5=3, donc 7a+3 ; développement : 3x-6.

## Vérification des acquis
**Question :** Quels termes peut-on additionner directement ?

**Réponse attendue :** Les termes semblables, ayant la même partie littérale.',5,true),
('mathematiques','Équations du premier degré','Résoudre une équation en conservant l’égalité.','## Objectifs
Résoudre une équation en conservant l’égalité.

## Cours
Une équation est une égalité contenant une inconnue. Toute opération effectuée sur un membre doit l’être aussi sur l’autre. On isole l’inconnue puis on vérifie.

## Exemple expliqué
2x+5=13 ; soustraire 5 donne 2x=8 ; diviser par 2 donne x=4.

## Exercice pratique
Résous 5x - 7 = 18 et vérifie.

## Corrigé détaillé
Ajouter 7 : 5x=25 ; diviser par 5 : x=5. Vérification : 25-7=18.

## Vérification des acquis
**Question :** Quelle opération inverse l’addition de 7 ?

**Réponse attendue :** La soustraction de 7.',6,true),
('mathematiques','Systèmes de deux équations','Résoudre deux équations à deux inconnues.','## Objectifs
Résoudre deux équations à deux inconnues.

## Cours
Un système cherche les valeurs qui vérifient simultanément plusieurs équations. La substitution remplace une inconnue par une expression ; l’élimination combine les équations pour supprimer une inconnue.

## Exemple expliqué
x+y=7 et x-y=1 ; additionner donne 2x=8 donc x=4 et y=3.

## Exercice pratique
Résous x+y=10 et x-y=2.

## Corrigé détaillé
Addition : 2x=12, donc x=6 ; puis y=4. Vérifier les deux équations.

## Vérification des acquis
**Question :** Que signifie une solution d’un système ?

**Réponse attendue :** Un couple de valeurs qui vérifie toutes les équations du système.',7,true),
('mathematiques','Factorisation','Mettre un facteur commun en évidence et utiliser les identités remarquables.','## Objectifs
Mettre un facteur commun en évidence et utiliser les identités remarquables.

## Cours
Factoriser transforme une somme en produit. On repère un facteur commun ou une identité : a²-b²=(a-b)(a+b), (a+b)²=a²+2ab+b².

## Exemple expliqué
6x+9 = 3(2x+3) ; x²-25=(x-5)(x+5).

## Exercice pratique
Factorise 4x² - 12x.

## Corrigé détaillé
Le facteur commun est 4x : 4x(x-3). Développer confirme le résultat.

## Vérification des acquis
**Question :** Comment vérifier une factorisation ?

**Réponse attendue :** En développant le produit obtenu.',8,true),
('mathematiques','Fonctions et images','Comprendre une fonction, son domaine et l’image d’un nombre.','## Objectifs
Comprendre une fonction, son domaine et l’image d’un nombre.

## Cours
Une fonction associe à chaque valeur autorisée x une unique valeur f(x). L’image de x se calcule en remplaçant la variable dans l’expression. Un antécédent de y vérifie f(x)=y.

## Exemple expliqué
Si f(x)=2x+1, alors f(3)=7 ; 3 est un antécédent de 7.

## Exercice pratique
Pour f(x)=x²-2, calcule f(-3) et cherche les antécédents de 2.

## Corrigé détaillé
f(-3)=9-2=7. Pour f(x)=2 : x²-2=2, donc x²=4 et x=-2 ou x=2.

## Vérification des acquis
**Question :** Combien d’images une fonction donne-t-elle à une valeur de son domaine ?

**Réponse attendue :** Une seule.',9,true),
('mathematiques','Fonctions affines et droites','Lire et interpréter pente et ordonnée à l’origine.','## Objectifs
Lire et interpréter pente et ordonnée à l’origine.

## Cours
Une fonction affine s’écrit f(x)=ax+b. a est le coefficient directeur ; b est l’ordonnée à l’origine. Le signe de a indique si la droite monte ou descend lorsque x augmente.

## Exemple expliqué
f(x)=3x-2 a une pente 3 et coupe l’axe vertical en -2.

## Exercice pratique
Détermine a et b pour f(x)=-2x+5 et donne deux points de sa droite.

## Corrigé détaillé
a=-2 et b=5. Pour x=0, y=5 ; pour x=1, y=3. Les points (0,5) et (1,3) définissent la droite.

## Vérification des acquis
**Question :** Que représente b dans f(x)=ax+b ?

**Réponse attendue :** L’ordonnée à l’origine.',10,true),
('mathematiques','Lire un graphique','Interpréter axes, échelles, points et variations.','## Objectifs
Interpréter axes, échelles, points et variations.

## Cours
Un graphique traduit visuellement une relation. Il faut lire les unités, l’échelle, les coordonnées et les intervalles. Une courbe croissante monte quand x augmente ; décroissante, elle descend.

## Exemple expliqué
Si la courbe passe par (2,6), cela signifie que l’image de 2 vaut 6.

## Exercice pratique
Sur un graphique de distance en fonction du temps, explique ce que signifie une pente plus forte.

## Corrigé détaillé
La distance augmente plus rapidement par unité de temps : la vitesse moyenne représentée est plus grande si les axes sont distance et temps.

## Vérification des acquis
**Question :** Que lit-on sur l’axe horizontal dans un graphique classique de fonction ?

**Réponse attendue :** La variable d’entrée x.',11,true),
('mathematiques','Géométrie plane et théorème de Pythagore','Calculer longueurs, périmètres et aires dans les figures planes.','## Objectifs
Calculer longueurs, périmètres et aires dans les figures planes.

## Cours
Dans un triangle rectangle, le carré de l’hypoténuse égale la somme des carrés des deux autres côtés. L’aire d’un rectangle vaut longueur × largeur ; celle d’un triangle vaut base × hauteur / 2.

## Exemple expliqué
Un triangle rectangle de côtés 3 et 4 a une hypoténuse √(9+16)=5.

## Exercice pratique
Un triangle rectangle a des côtés perpendiculaires de 6 cm et 8 cm. Calcule l’hypoténuse et l’aire.

## Corrigé détaillé
Hypoténuse = √(36+64)=10 cm ; aire = 6×8/2 = 24 cm².

## Vérification des acquis
**Question :** Quel côté est l’hypoténuse ?

**Réponse attendue :** Le côté opposé à l’angle droit.',12,true),
('mathematiques','Volumes et unités','Calculer des volumes et convertir des unités usuelles.','## Objectifs
Calculer des volumes et convertir des unités usuelles.

## Cours
Le volume mesure l’espace occupé. Un pavé droit a V=L×l×h ; un cube a V=c³. Les unités cubiques changent par facteur 1000 entre unités voisines de longueur au cube.

## Exemple expliqué
Un cube de côté 2 cm a un volume de 8 cm³.

## Exercice pratique
Calcule le volume d’une boîte de 30 cm × 20 cm × 10 cm.

## Corrigé détaillé
V=30×20×10=6000 cm³, soit 6 litres car 1000 cm³ = 1 litre.

## Vérification des acquis
**Question :** Combien de cm³ contient un litre ?

**Réponse attendue :** 1000 cm³.',13,true),
('mathematiques','Statistiques descriptives','Calculer moyenne, médiane, mode et étendue.','## Objectifs
Calculer moyenne, médiane, mode et étendue.

## Cours
La moyenne est la somme divisée par l’effectif. La médiane partage une série ordonnée en deux moitiés. Le mode est la valeur la plus fréquente ; l’étendue est maximum moins minimum.

## Exemple expliqué
Pour 2, 3, 3, 8 : moyenne 4 ; médiane 3 ; mode 3 ; étendue 6.

## Exercice pratique
Pour 4, 5, 5, 6, 10, calcule moyenne, médiane et étendue.

## Corrigé détaillé
Moyenne=30/5=6 ; médiane=5 ; étendue=10-4=6.

## Vérification des acquis
**Question :** Quelle mesure est peu sensible aux valeurs extrêmes : moyenne ou médiane ?

**Réponse attendue :** La médiane.',14,true),
('mathematiques','Probabilités simples','Décrire une expérience aléatoire et calculer une probabilité.','## Objectifs
Décrire une expérience aléatoire et calculer une probabilité.

## Cours
Une probabilité est comprise entre 0 et 1. Dans une situation équiprobable, P(A)=nombre de cas favorables / nombre de cas possibles. L’événement contraire a une probabilité 1-P(A).

## Exemple expliqué
Sur un dé équilibré, P(obtenir 6)=1/6.

## Exercice pratique
On tire au hasard une carte parmi 10 cartes numérotées de 1 à 10. Quelle est la probabilité d’obtenir un nombre pair ?

## Corrigé détaillé
Il y a 5 nombres pairs sur 10, donc P=5/10=1/2.

## Vérification des acquis
**Question :** Quelle est la probabilité d’un événement impossible ?

**Réponse attendue :** 0.',15,true),
('mathematiques','Méthode de résolution et démonstration','Organiser une solution, justifier et vérifier un résultat.','## Objectifs
Organiser une solution, justifier et vérifier un résultat.

## Cours
Une résolution rigoureuse identifie les données, la question, les propriétés utiles, les calculs et la conclusion. Une démonstration relie chaque affirmation à une définition ou une propriété.

## Exemple expliqué
Pour prouver que deux angles sont égaux, on identifie une propriété applicable puis on justifie son utilisation.

## Exercice pratique
Résous un problème de budget : 3 cahiers à 2,50 et un stylo à 1,80 ; budget 10. Reste-t-il assez ?

## Corrigé détaillé
Coût=3×2,50+1,80=9,30 ; reste=10-9,30=0,70. Oui, le budget suffit et il reste 0,70.

## Vérification des acquis
**Question :** Quelle étape permet de détecter une erreur de calcul ?

**Réponse attendue :** La vérification du résultat par substitution, estimation ou calcul inverse.',16,true),
('entrepreneuriat','Comprendre l’entrepreneuriat','Définir la création de valeur et les responsabilités d’un projet.','## Objectifs
Définir la création de valeur et les responsabilités d’un projet.

## Cours
Entreprendre consiste à identifier un besoin, proposer une solution et organiser des ressources pour la rendre viable. La valeur peut être économique, sociale ou environnementale. Une idée n’est pas encore une entreprise : elle doit être testée.

## Exemple expliqué
Un service de livraison local répond à un problème de disponibilité, mais doit vérifier la demande, les coûts et les règles applicables.

## Exercice pratique
Décris un problème observé dans ton quartier et une solution possible sans supposer que tout le monde l’achètera.

## Corrigé détaillé
Exemple : difficulté à trouver des fournitures scolaires. Solution : catalogue de commandes groupées. Il faut ensuite interroger des clients potentiels et calculer le coût réel.

## Vérification des acquis
**Question :** Une idée seule prouve-t-elle qu’un marché existe ?

**Réponse attendue :** Non, il faut vérifier le besoin et la volonté de payer ou d’utiliser la solution.',1,true),
('entrepreneuriat','Observer les besoins des clients','Distinguer problème, utilisateur et bénéficiaire.','## Objectifs
Distinguer problème, utilisateur et bénéficiaire.

## Cours
Un besoin client est une difficulté ou un objectif concret. L’utilisateur utilise la solution ; le payeur peut être une autre personne. L’observation et les entretiens servent à comprendre le contexte sans orienter les réponses.

## Exemple expliqué
Pour une application scolaire, l’élève peut être utilisateur et le parent payeur.

## Exercice pratique
Définis utilisateur, bénéficiaire et payeur pour un service de transport scolaire.

## Corrigé détaillé
L’élève est utilisateur et bénéficiaire direct ; le parent peut être payeur ; l’établissement peut être partenaire ou prescripteur.

## Vérification des acquis
**Question :** Pourquoi poser des questions ouvertes pendant un entretien ?

**Réponse attendue :** Pour laisser la personne décrire ses expériences sans lui suggérer la réponse.',2,true),
('entrepreneuriat','Formuler une proposition de valeur','Expliquer à qui s’adresse l’offre et quel bénéfice elle apporte.','## Objectifs
Expliquer à qui s’adresse l’offre et quel bénéfice elle apporte.

## Cours
Une proposition de valeur décrit le client ciblé, son problème et le bénéfice distinctif de la solution. Elle doit être précise et vérifiable, pas seulement annoncer que le produit est « meilleur ».

## Exemple expliqué
« Des repas équilibrés livrés aux étudiants près du campus à prix annoncé » est plus précis que « le meilleur service ».

## Exercice pratique
Écris une proposition de valeur en une phrase pour un service de réparation de vélos.

## Corrigé détaillé
Exemple : « Nous aidons les cyclistes du quartier à remettre leur vélo en état rapidement grâce à des réparations sur rendez-vous et un devis transparent. »

## Vérification des acquis
**Question :** Quels trois éléments doit-on retrouver dans une proposition de valeur ?

**Réponse attendue :** Client ciblé, problème ou besoin, bénéfice de la solution.',3,true),
('entrepreneuriat','Étudier un marché','Analyser clients, concurrents, tendances et contraintes.','## Objectifs
Analyser clients, concurrents, tendances et contraintes.

## Cours
Une étude de marché combine données secondaires (rapports, statistiques) et données primaires (entretiens, questionnaires). Elle examine la taille accessible, les concurrents, les prix, les habitudes et les contraintes réglementaires.

## Exemple expliqué
Un vendeur de jus compare les points de vente, les prix, les goûts demandés et les coûts de conservation.

## Exercice pratique
Liste quatre informations à recueillir avant d’ouvrir une petite librairie.

## Corrigé détaillé
Nombre de clients potentiels, livres recherchés, prix concurrents, coûts de stock et emplacement ; compléter avec des entretiens et observations.

## Vérification des acquis
**Question :** Pourquoi observer les concurrents ?

**Réponse attendue :** Pour comprendre les alternatives existantes et identifier un positionnement réaliste.',4,true),
('entrepreneuriat','Tester une idée à petite échelle','Concevoir une expérience simple avant d’investir beaucoup.','## Objectifs
Concevoir une expérience simple avant d’investir beaucoup.

## Cours
Un test de marché vérifie une hypothèse précise avec un coût limité. Un prototype, une maquette ou une précommande sans engagement peut recueillir des retours. Il faut définir à l’avance les critères de succès.

## Exemple expliqué
Avant de produire 500 unités, présenter un prototype à 15 clients ciblés permet d’identifier les défauts et l’intérêt réel.

## Exercice pratique
Propose une expérience de sept jours pour tester une idée de livraison de fruits.

## Corrigé détaillé
Présenter une offre simple à un groupe ciblé, noter les demandes, les objections et les coûts de livraison ; définir un seuil de commandes avant le test.

## Vérification des acquis
**Question :** Pourquoi faut-il définir un critère de succès avant le test ?

**Réponse attendue :** Pour éviter d’interpréter les résultats uniquement selon ses attentes.',5,true),
('entrepreneuriat','Segmenter et choisir une cible','Regrouper les clients selon besoins et comportements.','## Objectifs
Regrouper les clients selon besoins et comportements.

## Cours
La segmentation regroupe des clients aux besoins similaires. Le ciblage choisit les segments que l’organisation peut servir. Une cible précise facilite le produit, le prix, le canal et le message.

## Exemple expliqué
Un service de repas peut cibler d’abord les étudiants d’un campus plutôt que « tout le monde ».

## Exercice pratique
Segmente les clients potentiels d’un service de réparation informatique.

## Corrigé détaillé
Étudiants, petites entreprises, familles ; comparer fréquence du besoin, budget, urgence et accès pour choisir un segment initial.

## Vérification des acquis
**Question :** Quelle différence entre segment et cible ?

**Réponse attendue :** Le segment est un groupe identifié ; la cible est le groupe que l’on décide de servir en priorité.',6,true),
('entrepreneuriat','Définir un modèle économique','Expliquer comment l’activité crée, délivre et capture de la valeur.','## Objectifs
Expliquer comment l’activité crée, délivre et capture de la valeur.

## Cours
Le modèle économique précise les clients, la proposition de valeur, les canaux, les revenus, les coûts, les partenaires et les ressources. Il doit être cohérent et testable.

## Exemple expliqué
Un abonnement mensuel apporte des revenus récurrents mais exige une valeur continue et une gestion des résiliations.

## Exercice pratique
Pour un atelier de couture, identifie deux sources de revenus et trois coûts.

## Corrigé détaillé
Revenus : retouches et créations sur commande. Coûts : tissu et fournitures, main-d’œuvre, loyer/électricité. Vérifier la marge par commande.

## Vérification des acquis
**Question :** Que représente une source de revenus ?

**Réponse attendue :** La manière dont l’activité reçoit de l’argent en échange de la valeur fournie.',7,true),
('entrepreneuriat','Calculer les coûts et le prix','Distinguer coûts fixes, variables, coût unitaire et marge.','## Objectifs
Distinguer coûts fixes, variables, coût unitaire et marge.

## Cours
Les coûts fixes évoluent peu avec le volume à court terme ; les coûts variables augmentent avec la production. Coût total = fixes + variables. Marge unitaire simplifiée = prix de vente - coût variable unitaire.

## Exemple expliqué
Si un produit coûte 4 à fabriquer et se vend 7, la marge sur coût variable est 3 avant coûts fixes et autres charges.

## Exercice pratique
Un artisan a 120 de coûts fixes, 3 de coût variable par article et vend 7. Calcule le résultat pour 40 articles vendus.

## Corrigé détaillé
Chiffre d’affaires=40×7=280 ; coûts variables=40×3=120 ; coûts totaux=240 ; résultat simplifié=40.

## Vérification des acquis
**Question :** Pourquoi ne faut-il pas confondre marge et bénéfice net ?

**Réponse attendue :** Parce que le bénéfice net tient compte de l’ensemble des charges, pas seulement du coût variable.',8,true),
('entrepreneuriat','Préparer un budget et une trésorerie','Prévoir entrées, sorties et décalages de paiement.','## Objectifs
Prévoir entrées, sorties et décalages de paiement.

## Cours
Le budget prévoit les recettes et dépenses sur une période. La trésorerie mesure l’argent disponible à un moment donné. Une activité peut être rentable sur papier mais manquer de liquidités si les clients paient tard.

## Exemple expliqué
Une commande peut être rentable mais exiger l’achat des matières premières avant le paiement du client.

## Exercice pratique
Prévois le solde de trésorerie : départ 200, encaissement 150, dépenses 90 et 80.

## Corrigé détaillé
Solde final=200+150-90-80=180. Les dates réelles des entrées et sorties doivent aussi être suivies.

## Vérification des acquis
**Question :** Que mesure la trésorerie ?

**Réponse attendue :** L’argent disponible et les flux de liquidités.',9,true),
('entrepreneuriat','Organiser les opérations','Décrire les étapes nécessaires pour fournir le produit ou service.','## Objectifs
Décrire les étapes nécessaires pour fournir le produit ou service.

## Cours
Les opérations couvrent approvisionnement, production, contrôle qualité, livraison et service après-vente. Une procédure simple réduit les oublis et rend la qualité plus régulière.

## Exemple expliqué
Pour une commande de gâteau : confirmer la demande, acheter les ingrédients, produire, contrôler, emballer et remettre au client.

## Exercice pratique
Établis un processus en six étapes pour traiter une commande en ligne.

## Corrigé détaillé
Réception, confirmation et paiement selon les règles, préparation, contrôle, expédition/remise, suivi et gestion d’un éventuel problème.

## Vérification des acquis
**Question :** Pourquoi formaliser les étapes d’un processus ?

**Réponse attendue :** Pour réduire les erreurs et rendre le service reproductible.',10,true),
('entrepreneuriat','Comprendre les bases juridiques et éthiques','Identifier obligations, contrats, données et pratiques loyales.','## Objectifs
Identifier obligations, contrats, données et pratiques loyales.

## Cours
Une activité doit respecter les règles locales : forme juridique, autorisations, fiscalité, droit du travail, protection des consommateurs et données personnelles. L’éthique implique transparence, honnêteté et absence de promesses trompeuses.

## Exemple expliqué
Une boutique annonce le prix total et les conditions de retour avant l’achat.

## Exercice pratique
Cite trois vérifications à faire avant de vendre un produit alimentaire.

## Corrigé détaillé
Vérifier autorisations et normes sanitaires applicables, étiquetage et traçabilité, conditions de conservation et information exacte du consommateur. Se renseigner auprès des autorités compétentes.

## Vérification des acquis
**Question :** Pourquoi une promesse commerciale doit-elle être vérifiable ?

**Réponse attendue :** Pour ne pas tromper le client et préserver la confiance.',11,true),
('entrepreneuriat','Construire une marque et un message','Choisir une identité claire et cohérente.','## Objectifs
Choisir une identité claire et cohérente.

## Cours
Une marque aide à reconnaître une offre. Son nom, son identité visuelle, son ton et sa promesse doivent correspondre à l’expérience réelle. Un message efficace est simple, concret et adapté au public.

## Exemple expliqué
Un atelier local peut mettre en avant la réparation durable, des délais annoncés et des tarifs transparents.

## Exercice pratique
Rédige un message de présentation de 25 mots pour une petite boulangerie.

## Corrigé détaillé
Exemple : « Du pain préparé chaque matin avec des ingrédients clairement indiqués, des formats variés et des commandes simples pour le quartier. »

## Vérification des acquis
**Question :** Une marque peut-elle promettre une qualité qu’elle ne garantit pas ?

**Réponse attendue :** Non, la promesse doit correspondre à l’expérience réellement fournie.',12,true),
('entrepreneuriat','Communiquer et choisir ses canaux','Adapter le canal au public et mesurer les retours.','## Objectifs
Adapter le canal au public et mesurer les retours.

## Cours
Les canaux incluent présence physique, bouche-à-oreille, affiches, site et réseaux sociaux. On choisit selon les habitudes du public, le coût, l’accessibilité et la possibilité de mesurer les résultats.

## Exemple expliqué
Une affiche près d’un campus peut être plus pertinente qu’une campagne nationale pour un service local.

## Exercice pratique
Choisis deux canaux pour promouvoir un cours de quartier et justifie-les.

## Corrigé détaillé
Affiches auprès des lieux fréquentés et groupe d’information local avec autorisation ; mesurer les demandes et inscriptions attribuées à chaque canal.

## Vérification des acquis
**Question :** Quel indicateur permet de comparer le coût d’acquisition de deux canaux ?

**Réponse attendue :** Le coût par client acquis.',13,true),
('entrepreneuriat','Vendre et fidéliser avec respect','Écouter, présenter l’offre, répondre et assurer le suivi.','## Objectifs
Écouter, présenter l’offre, répondre et assurer le suivi.

## Cours
Une vente éthique clarifie le besoin, présente les limites et le prix total, répond aux questions et laisse le choix. La fidélisation dépend de la qualité, de la fiabilité et du traitement des réclamations.

## Exemple expliqué
Si un service ne peut pas respecter un délai, prévenir le client avant la commande est plus responsable que promettre l’impossible.

## Exercice pratique
Décris une réponse professionnelle à un client mécontent qui a reçu sa commande en retard.

## Corrigé détaillé
Reconnaître le retard, écouter les faits, présenter des excuses sans rejeter la faute, proposer une solution conforme aux engagements et expliquer comment éviter la répétition.

## Vérification des acquis
**Question :** Quel comportement renforce durablement la confiance ?

**Réponse attendue :** La transparence et le respect des engagements.',14,true),
('entrepreneuriat','Mesurer les résultats et améliorer','Choisir des indicateurs et apprendre des résultats.','## Objectifs
Choisir des indicateurs et apprendre des résultats.

## Cours
Un indicateur doit être lié à un objectif : ventes, marge, retours, satisfaction, délai ou taux de réachat. Un tableau de bord suit peu d’indicateurs utiles et déclenche des décisions concrètes.

## Exemple expliqué
Si beaucoup de visiteurs consultent une offre mais peu demandent un devis, il faut examiner la clarté du prix et de l’appel à l’action.

## Exercice pratique
Choisis trois indicateurs pour un service de livraison et explique leur utilité.

## Corrigé détaillé
Livraisons à l’heure (fiabilité), coût par livraison (efficacité), satisfaction ou réclamations (qualité). Les suivre chaque semaine permet d’ajuster le processus.

## Vérification des acquis
**Question :** Pourquoi éviter de suivre trop d’indicateurs ?

**Réponse attendue :** Parce qu’un tableau trop chargé masque les priorités et complique les décisions.',15,true),
('entrepreneuriat','Présenter un plan d’affaires synthétique','Assembler problème, solution, marché, opérations et finances.','## Objectifs
Assembler problème, solution, marché, opérations et finances.

## Cours
Un plan d’affaires présente le besoin, la cible, l’offre, la concurrence, le modèle de revenus, les moyens, les risques et les prévisions. Les hypothèses doivent être explicites et révisables.

## Exemple expliqué
Un plan de trois pages peut résumer un service local avant une présentation à un partenaire.

## Exercice pratique
Prépare le plan en huit rubriques d’une petite activité de vente de fruits.

## Corrigé détaillé
Résumé, problème, clientèle, proposition de valeur, étude de marché, opérations, budget et trésorerie, risques et étapes. Chaque chiffre doit être relié à une hypothèse.

## Vérification des acquis
**Question :** Quel est le rôle principal d’un plan d’affaires ?

**Réponse attendue :** Organiser et tester la cohérence du projet et communiquer ses hypothèses aux partenaires.',16,true),
('langues','Alphabet et sons essentiels en anglais','Reconnaître l’alphabet anglais et quelques différences de sons.','## Objectifs
Reconnaître l’alphabet anglais et quelques différences de sons.

## Cours
L’anglais utilise 26 lettres. Le nom d’une lettre ne correspond pas toujours au son qu’elle produit dans un mot. Écouter, répéter et comparer des exemples aide à progresser. Les voyelles peuvent avoir plusieurs sons.

## Exemple expliqué
Le son de la lettre A dans « name » diffère de celui dans « cat ».

## Exercice pratique
Épelle ton prénom en anglais et note trois mots contenant la lettre A.

## Corrigé détaillé
Épeler consiste à donner le nom anglais de chaque lettre ; pour les mots, apprendre la prononciation complète plutôt que déduire le son depuis l’orthographe.

## Vérification des acquis
**Question :** Combien de lettres compte l’alphabet anglais ?

**Réponse attendue :** 26.',1,true),
('langues','Salutations et présentation','Saluer, se présenter et demander des informations simples.','## Objectifs
Saluer, se présenter et demander des informations simples.

## Cours
Les expressions courantes incluent Hello, Good morning, My name is…, I am from…, Nice to meet you. Les questions peuvent commencer par What, Where, How ou Who.

## Exemple expliqué
A: Hello, what is your name? B: My name is Lina. Nice to meet you.

## Exercice pratique
Écris un dialogue de quatre répliques pour deux personnes qui se rencontrent.

## Corrigé détaillé
Exemple : Hello! / Hi! What is your name? / I’m Tiana. And you? / I’m Alex. Nice to meet you.

## Vérification des acquis
**Question :** Quelle question demande le nom d’une personne ?

**Réponse attendue :** What is your name?',2,true),
('langues','Pronoms personnels et verbe be','Utiliser I, you, he, she, it, we, they avec am/is/are.','## Objectifs
Utiliser I, you, he, she, it, we, they avec am/is/are.

## Cours
Le verbe be sert à identifier, décrire et situer. Formes : I am, you are, he/she/it is, we/they are. La négation ajoute not ; l’interrogation place be avant le sujet.

## Exemple expliqué
She is a student. They are friends. Are you ready?

## Exercice pratique
Complète : I __ happy. He __ at school. We __ ready.

## Corrigé détaillé
I am happy. He is at school. We are ready. Le sujet détermine la forme de be.

## Vérification des acquis
**Question :** Quelle forme de be accompagne « they » ?

**Réponse attendue :** Are.',3,true),
('langues','Articles, noms et pluriels','Employer a, an, the et former les pluriels usuels.','## Objectifs
Employer a, an, the et former les pluriels usuels.

## Cours
A s’emploie devant un son consonne ; an devant un son voyelle. The désigne quelque chose d’identifié. Beaucoup de noms prennent -s au pluriel, mais certains sont irréguliers.

## Exemple expliqué
a book, an apple, the teacher, two boxes, three children.

## Exercice pratique
Corrige : « She has an book and two pen. »

## Corrigé détaillé
She has a book and two pens. Book commence par un son consonne ; pen prend -s au pluriel.

## Vérification des acquis
**Question :** Quel article indéfini précède généralement un son voyelle ?

**Réponse attendue :** An.',4,true),
('langues','Présent simple et habitudes','Décrire routines et faits généraux au présent simple.','## Objectifs
Décrire routines et faits généraux au présent simple.

## Cours
Le présent simple décrit habitudes et vérités générales. À la troisième personne du singulier, le verbe prend souvent -s. Les questions utilisent do/does ; la négation utilise do not/does not.

## Exemple expliqué
I study every day. She studies every day. Does he work here?

## Exercice pratique
Transforme « They play football » avec « she », puis forme une question.

## Corrigé détaillé
She plays football. Does she play football? Après does, le verbe revient à sa forme de base.

## Vérification des acquis
**Question :** Quel auxiliaire utilise-t-on avec he/she/it dans une question au présent simple ?

**Réponse attendue :** Does.',5,true),
('langues','Questions et mots interrogatifs','Poser des questions claires avec what, where, when, why, who et how.','## Objectifs
Poser des questions claires avec what, where, when, why, who et how.

## Cours
Les mots interrogatifs précisent l’information recherchée. La structure courante est mot interrogatif + auxiliaire + sujet + verbe, ou mot interrogatif + be + sujet.

## Exemple expliqué
Where do you live? What time is it? Why are you learning English?

## Exercice pratique
Forme une question pour demander le lieu, l’heure et la raison d’une activité.

## Corrigé détaillé
Where do you study? What time does the class start? Why do you practise English? L’auxiliaire dépend du temps et du sujet.

## Vérification des acquis
**Question :** Quel mot interrogatif demande une raison ?

**Réponse attendue :** Why.',6,true),
('langues','Présent continu','Décrire une action en cours avec be + verbe-ing.','## Objectifs
Décrire une action en cours avec be + verbe-ing.

## Cours
Le présent continu utilise am/is/are + forme en -ing. Il décrit une action en cours ou une situation temporaire. Il se distingue du présent simple qui décrit les habitudes.

## Exemple expliqué
I am reading now. She is working this week.

## Exercice pratique
Mets au présent continu : « They study English now ».

## Corrigé détaillé
They are studying English now. Are s’accorde avec they et study devient studying.

## Vérification des acquis
**Question :** Quel auxiliaire précède le verbe en -ing ?

**Réponse attendue :** Am, is ou are.',7,true),
('langues','Prépositions de lieu et de temps','Employer in, on, at et les prépositions de position courantes.','## Objectifs
Employer in, on, at et les prépositions de position courantes.

## Cours
In indique souvent un espace ou une période ; on une surface ou un jour ; at un point précis ou une heure. Les usages ont des exceptions et s’apprennent avec des exemples.

## Exemple expliqué
in the room, on the table, at 8 o’clock, on Monday, in July.

## Exercice pratique
Complète : __ Monday, __ the morning, __ 7:30, __ the table.

## Corrigé détaillé
On Monday, in the morning, at 7:30, on the table. La préposition dépend du type de repère.

## Vérification des acquis
**Question :** Quelle préposition accompagne souvent une heure précise ?

**Réponse attendue :** At.',8,true),
('langues','Passé simple des verbes réguliers','Raconter un événement terminé avec le prétérit régulier.','## Objectifs
Raconter un événement terminé avec le prétérit régulier.

## Cours
Le prétérit régulier ajoute généralement -ed au verbe. Les formes négatives et interrogatives utilisent did/did not + base verbale. La prononciation de -ed varie selon le son final.

## Exemple expliqué
I visited my aunt yesterday. Did you visit her? I did not visit her.

## Exercice pratique
Transforme « We watch a film » au passé puis pose une question.

## Corrigé détaillé
We watched a film yesterday. Did we watch a film? Après did, on utilise watch et non watched.

## Vérification des acquis
**Question :** Quel auxiliaire sert à former une question au prétérit ?

**Réponse attendue :** Did.',9,true),
('langues','Verbes irréguliers fréquents','Mémoriser les formes de base et de passé de verbes usuels.','## Objectifs
Mémoriser les formes de base et de passé de verbes usuels.

## Cours
Les verbes irréguliers ne suivent pas la règle -ed. Il faut apprendre leurs formes en contexte : go/went, have/had, see/saw, make/made, take/took.

## Exemple expliqué
Yesterday I went to school. Last week we saw a new film.

## Exercice pratique
Écris trois phrases au passé avec go, have et see.

## Corrigé détaillé
I went home. I had a lesson. I saw my friend. Les formes de passé sont went, had et saw.

## Vérification des acquis
**Question :** Quel est le prétérit de « go » ?

**Réponse attendue :** Went.',10,true),
('langues','Futur avec going to et will','Exprimer intention, plan et décision future.','## Objectifs
Exprimer intention, plan et décision future.

## Cours
Going to sert souvent à parler d’un projet ou d’une intention ; will peut exprimer une décision spontanée, une promesse ou une prédiction. Le contexte compte.

## Exemple expliqué
I am going to study tonight. I will help you.

## Exercice pratique
Choisis une forme pour un plan déjà décidé et une décision prise au moment de parler.

## Corrigé détaillé
Plan : I am going to visit my cousin on Saturday. Décision immédiate : I will answer the phone.

## Vérification des acquis
**Question :** Quelle forme exprime souvent une intention déjà prévue ?

**Réponse attendue :** Be going to.',11,true),
('langues','Exprimer capacité, obligation et conseil','Employer can, must, have to et should.','## Objectifs
Employer can, must, have to et should.

## Cours
Can exprime capacité ou permission ; must une obligation forte ; have to une nécessité ; should un conseil. Les modaux sont suivis de la base verbale.

## Exemple expliqué
You can swim. You must wear a seat belt. You should rest.

## Exercice pratique
Écris une phrase pour une capacité, une règle et un conseil.

## Corrigé détaillé
I can cook. Students must respect the rules. You should review your notes. Après un modal, le verbe reste à la base.

## Vérification des acquis
**Question :** Quel modal sert à donner un conseil ?

**Réponse attendue :** Should.',12,true),
('langues','Comparer et décrire','Utiliser comparatifs, superlatifs et adjectifs descriptifs.','## Objectifs
Utiliser comparatifs, superlatifs et adjectifs descriptifs.

## Cours
Les adjectifs courts prennent souvent -er et -est ; les adjectifs longs utilisent more et most. Les formes irrégulières incluent good/better/best. Comparer exige d’identifier le critère.

## Exemple expliqué
This book is cheaper than that one. It is the most interesting chapter.

## Exercice pratique
Compare deux villes avec deux adjectifs et écris un superlatif.

## Corrigé détaillé
Antananarivo is busier than my village. This is the most useful app. Les formes doivent correspondre à l’adjectif.

## Vérification des acquis
**Question :** Quel est le comparatif de « good » ?

**Réponse attendue :** Better.',13,true),
('langues','Lire un texte court avec stratégie','Repérer idée principale, détails et mots inconnus.','## Objectifs
Repérer idée principale, détails et mots inconnus.

## Cours
Avant de lire, observer le titre et le contexte. Pendant la lecture, chercher l’idée principale, les noms, dates et connecteurs. Déduire un mot inconnu grâce au contexte puis vérifier.

## Exemple expliqué
Dans un texte sur une journée d’école, les mots first, then et finally indiquent l’ordre des actions.

## Exercice pratique
Lis un court paragraphe de ton choix et résume-le en une phrase, puis relève deux détails.

## Corrigé détaillé
Un bon résumé exprime le sujet principal sans recopier tout le texte ; les détails doivent être explicitement présents dans le passage.

## Vérification des acquis
**Question :** Quel est l’objectif d’un résumé ?

**Réponse attendue :** Restituer l’idée essentielle de façon concise.',14,true),
('langues','Écrire un e-mail simple et poli','Organiser un message avec objet, salutation, demande et formule finale.','## Objectifs
Organiser un message avec objet, salutation, demande et formule finale.

## Cours
Un e-mail clair comporte un objet précis, une salutation adaptée, un message organisé, une demande explicite et une formule de clôture. Le ton dépend du destinataire.

## Exemple expliqué
Subject: Meeting request. Dear Ms Lee, Could we meet on Tuesday? Kind regards, …

## Exercice pratique
Rédige un e-mail de cinq phrases pour demander une information sur un cours.

## Corrigé détaillé
Objet précis ; salutation ; présentation ; question claire ; remerciement et clôture. Exemple : « Could you tell me the class schedule? »

## Vérification des acquis
**Question :** Quel élément aide le destinataire à comprendre immédiatement le sujet ?

**Réponse attendue :** L’objet du message.',15,true),
('langues','Conversation, opinion et bilan','Participer à un échange et exprimer un avis avec justification.','## Objectifs
Participer à un échange et exprimer un avis avec justification.

## Cours
Pour donner son avis : I think…, In my opinion… Pour nuancer : however, because, for example. Une conversation équilibrée écoute l’autre, demande des précisions et justifie ses idées.

## Exemple expliqué
I think online learning is useful because it is flexible. However, students also need practice.

## Exercice pratique
Écris un avis de quatre phrases sur l’apprentissage en ligne avec une raison et une nuance.

## Corrigé détaillé
Exemple : I think online learning is useful because it saves travel time. However, it requires discipline. Students should plan their study time.

## Vérification des acquis
**Question :** Quel connecteur introduit souvent une opposition ?

**Réponse attendue :** However.',16,true),
('sciences','La démarche scientifique','Formuler une question, une hypothèse et un protocole vérifiable.','## Objectifs
Formuler une question, une hypothèse et un protocole vérifiable.

## Cours
La démarche scientifique part d’une question précise. Une hypothèse propose une explication testable. Un protocole décrit les variables, les mesures, le matériel et les conditions. Les résultats doivent pouvoir être discutés et reproduits.

## Exemple expliqué
Pour tester l’effet de la lumière sur une plante, garder l’eau et le sol identiques et faire varier l’exposition lumineuse.

## Exercice pratique
Propose une expérience simple pour tester si la température influence la dissolution du sucre.

## Corrigé détaillé
Utiliser des volumes d’eau égaux, des masses de sucre égales et des températures différentes ; mélanger de façon identique et mesurer le temps de dissolution. La température est la variable testée.

## Vérification des acquis
**Question :** Pourquoi ne faire varier qu’une variable principale à la fois ?

**Réponse attendue :** Pour mieux attribuer les différences observées à cette variable.',1,true),
('sciences','Mesures, unités et incertitudes','Choisir une unité et comprendre la précision d’une mesure.','## Objectifs
Choisir une unité et comprendre la précision d’une mesure.

## Cours
Une mesure associe une valeur et une unité. Le système international utilise notamment mètre, kilogramme, seconde, kelvin et ampère. Toute mesure comporte une incertitude liée à l’instrument et à la méthode.

## Exemple expliqué
Une règle graduée au millimètre ne justifie pas d’annoncer une longueur avec une précision infinie.

## Exercice pratique
Mesure une longueur avec une règle et explique pourquoi deux personnes peuvent obtenir des valeurs légèrement différentes.

## Corrigé détaillé
La lecture dépend de l’alignement, de l’épaisseur du trait et de la résolution de la règle. Il faut annoncer une valeur cohérente avec la précision de l’instrument.

## Vérification des acquis
**Question :** Pourquoi écrire l’unité après une valeur ?

**Réponse attendue :** Pour préciser la grandeur mesurée et éviter les ambiguïtés.',2,true),
('sciences','Matière et états physiques','Décrire solide, liquide et gaz à l’échelle macroscopique.','## Objectifs
Décrire solide, liquide et gaz à l’échelle macroscopique.

## Cours
Un solide garde généralement sa forme ; un liquide prend la forme du récipient ; un gaz occupe le volume disponible. Les changements d’état incluent fusion, solidification, vaporisation et condensation.

## Exemple expliqué
La glace fond en eau liquide ; l’eau liquide se vaporise en vapeur d’eau.

## Exercice pratique
Classe fusion, évaporation et condensation comme changements d’état et indique le sens.

## Corrigé détaillé
Fusion : solide vers liquide ; évaporation : liquide vers gaz ; condensation : gaz vers liquide.

## Vérification des acquis
**Question :** Comment appelle-t-on le passage du liquide au gaz ?

**Réponse attendue :** La vaporisation.',3,true),
('sciences','Atomes, molécules et éléments','Distinguer atome, molécule et élément chimique.','## Objectifs
Distinguer atome, molécule et élément chimique.

## Cours
Un atome est une unité de base de la matière. Un élément est défini par le nombre de protons de ses atomes. Une molécule est un assemblage d’atomes liés. Les formules indiquent les types et nombres d’atomes.

## Exemple expliqué
H₂O contient deux atomes d’hydrogène et un atome d’oxygène.

## Exercice pratique
Décris la composition de CO₂ et de O₂.

## Corrigé détaillé
CO₂ contient un carbone et deux oxygènes ; O₂ contient deux atomes d’oxygène liés. O₂ est une molécule formée d’un seul élément.

## Vérification des acquis
**Question :** Qu’est-ce qui définit un élément chimique ?

**Réponse attendue :** Son nombre de protons.',4,true),
('sciences','Mélanges et séparation','Identifier mélange homogène, hétérogène et méthodes de séparation.','## Objectifs
Identifier mélange homogène, hétérogène et méthodes de séparation.

## Cours
Un mélange homogène présente une seule phase visible ; un mélange hétérogène en présente plusieurs. Filtration sépare un solide insoluble d’un liquide ; décantation exploite une différence de densité ; évaporation peut récupérer un soluté.

## Exemple expliqué
Le sable dans l’eau forme un mélange hétérogène que l’on peut filtrer.

## Exercice pratique
Propose une méthode pour séparer du sable et de l’eau, puis du sel dissous dans l’eau.

## Corrigé détaillé
Filtrer sable/eau retient le sable. Pour récupérer le sel, évaporer l’eau ou cristalliser la solution dans des conditions adaptées.

## Vérification des acquis
**Question :** La filtration sépare-t-elle le sel déjà dissous dans l’eau ?

**Réponse attendue :** Non, les ions ou molécules dissous passent avec le liquide.',5,true),
('sciences','Réactions chimiques et conservation','Comprendre réactifs, produits et conservation des atomes.','## Objectifs
Comprendre réactifs, produits et conservation des atomes.

## Cours
Une réaction transforme des réactifs en produits. Les atomes sont réorganisés mais ne disparaissent pas. Une équation équilibrée conserve le nombre de chaque type d’atome de part et d’autre.

## Exemple expliqué
2H₂ + O₂ → 2H₂O contient quatre H et deux O de chaque côté.

## Exercice pratique
Vérifie si H₂ + O₂ → H₂O est équilibrée et corrige-la.

## Corrigé détaillé
Elle ne l’est pas : deux O à gauche et un à droite. Équation équilibrée : 2H₂ + O₂ → 2H₂O.

## Vérification des acquis
**Question :** Que conserve une équation chimique équilibrée ?

**Réponse attendue :** Le nombre d’atomes de chaque élément.',6,true),
('sciences','Mouvement et vitesse','Calculer une vitesse moyenne et interpréter une trajectoire.','## Objectifs
Calculer une vitesse moyenne et interpréter une trajectoire.

## Cours
La vitesse moyenne vaut distance parcourue divisée par durée. Il faut utiliser des unités cohérentes. Une trajectoire décrit le chemin suivi ; le mouvement dépend du référentiel choisi.

## Exemple expliqué
Parcourir 100 m en 20 s donne une vitesse moyenne de 5 m/s.

## Exercice pratique
Un véhicule parcourt 150 km en 3 h. Calcule sa vitesse moyenne.

## Corrigé détaillé
v=150/3=50 km/h. Cela ne signifie pas que la vitesse a été constante à chaque instant.

## Vérification des acquis
**Question :** Quelle formule relie vitesse moyenne, distance et durée ?

**Réponse attendue :** v = distance / durée.',7,true),
('sciences','Forces et équilibre','Identifier les forces et comprendre leurs effets.','## Objectifs
Identifier les forces et comprendre leurs effets.

## Cours
Une force est une interaction caractérisée par une direction, un sens et une intensité. Les forces peuvent modifier le mouvement ou déformer un objet. À l’équilibre, la résultante des forces est nulle.

## Exemple expliqué
Un livre immobile sur une table subit son poids vers le bas et la force de support de la table vers le haut.

## Exercice pratique
Nomme les deux forces principales exercées sur un livre immobile posé sur une table.

## Corrigé détaillé
Le poids exercé par la Terre vers le bas et la force de contact de la table vers le haut ; elles se compensent si le livre reste immobile.

## Vérification des acquis
**Question :** Que signifie une résultante des forces nulle ?

**Réponse attendue :** Les forces se compensent ; l’accélération est nulle.',8,true),
('sciences','Énergie et transformations','Identifier formes d’énergie et conversions.','## Objectifs
Identifier formes d’énergie et conversions.

## Cours
L’énergie peut être cinétique, potentielle, thermique, chimique, électrique ou lumineuse. Elle se transfère et se transforme ; le bilan doit tenir compte des pertes vers l’environnement, souvent sous forme thermique.

## Exemple expliqué
Une lampe convertit l’énergie électrique en lumière et en chaleur.

## Exercice pratique
Décris les conversions d’énergie dans un ventilateur électrique.

## Corrigé détaillé
Énergie électrique vers énergie mécanique de rotation, avec une partie dissipée sous forme de chaleur et de son.

## Vérification des acquis
**Question :** L’énergie disparaît-elle lors d’une conversion ?

**Réponse attendue :** Non, elle se transforme ou se transfère.',9,true),
('sciences','Électricité et circuits simples','Comprendre tension, courant, résistance et circuit fermé.','## Objectifs
Comprendre tension, courant, résistance et circuit fermé.

## Cours
Le courant électrique circule dans un circuit fermé. La tension se mesure en volts, le courant en ampères et la résistance en ohms. Pour un conducteur ohmique, U=R×I dans les conditions où la loi d’Ohm s’applique.

## Exemple expliqué
Une résistance de 10 Ω traversée par 0,2 A a une tension de 2 V.

## Exercice pratique
Calcule la tension aux bornes d’une résistance de 5 Ω traversée par 0,4 A.

## Corrigé détaillé
U=R×I=5×0,4=2 V. Les unités sont cohérentes : Ω×A=V.

## Vérification des acquis
**Question :** Quelle unité mesure l’intensité du courant ?

**Réponse attendue :** L’ampère.',10,true),
('sciences','Cellules et organisation du vivant','Comprendre cellule, tissu, organe et organisme.','## Objectifs
Comprendre cellule, tissu, organe et organisme.

## Cours
La cellule est l’unité structurale et fonctionnelle du vivant. Des cellules semblables peuvent former un tissu ; plusieurs tissus constituent un organe ; les organes coopèrent dans un organisme.

## Exemple expliqué
Les cellules musculaires forment du tissu musculaire qui participe au fonctionnement d’un organe.

## Exercice pratique
Replace dans l’ordre : organe, cellule, organisme, tissu.

## Corrigé détaillé
Cellule → tissu → organe → organisme. Cette organisation décrit des niveaux d’assemblage du vivant.

## Vérification des acquis
**Question :** Quelle est l’unité de base du vivant ?

**Réponse attendue :** La cellule.',11,true),
('sciences','Nutrition et fonctionnement du corps','Relier alimentation, digestion, respiration et circulation.','## Objectifs
Relier alimentation, digestion, respiration et circulation.

## Cours
Les aliments apportent nutriments et énergie. La digestion transforme les aliments en molécules absorbables. La respiration permet aux cellules d’utiliser l’oxygène pour libérer de l’énergie ; la circulation transporte gaz et nutriments.

## Exemple expliqué
Après digestion, le glucose absorbé passe dans le sang et peut être utilisé par les cellules.

## Exercice pratique
Explique le lien entre intestin grêle, sang et cellules.

## Corrigé détaillé
L’intestin grêle absorbe des nutriments ; le sang les transporte vers les organes et les cellules qui les utilisent. L’oxygène est aussi transporté par le sang.

## Vérification des acquis
**Question :** Quel système transporte les nutriments dans l’organisme ?

**Réponse attendue :** Le système circulatoire, notamment le sang.',12,true),
('sciences','Écosystèmes et biodiversité','Décrire interactions entre êtres vivants et milieu.','## Objectifs
Décrire interactions entre êtres vivants et milieu.

## Cours
Un écosystème comprend un milieu et les êtres vivants qui y interagissent. Les producteurs, consommateurs et décomposeurs participent aux flux de matière et d’énergie. La biodiversité concerne la diversité des gènes, espèces et écosystèmes.

## Exemple expliqué
Dans une prairie, les plantes produisent de la matière, les herbivores les consomment et les décomposeurs recyclent les éléments.

## Exercice pratique
Construis une chaîne alimentaire simple de trois niveaux et explique le rôle des décomposeurs.

## Corrigé détaillé
Herbe → sauterelle → oiseau ; les décomposeurs transforment les restes organiques et rendent des éléments minéraux disponibles pour les producteurs.

## Vérification des acquis
**Question :** Quel rôle jouent les décomposeurs ?

**Réponse attendue :** Ils recyclent la matière organique en éléments réutilisables dans l’écosystème.',13,true),
('sciences','Terre, atmosphère et climat','Distinguer météo, climat et facteurs du système climatique.','## Objectifs
Distinguer météo, climat et facteurs du système climatique.

## Cours
La météo décrit l’état de l’atmosphère à court terme ; le climat résume des statistiques sur de longues périodes. Le climat dépend notamment du rayonnement solaire, de l’atmosphère, des océans, des surfaces et des activités humaines.

## Exemple expliqué
Une journée fraîche ne contredit pas une tendance de réchauffement observée sur plusieurs décennies.

## Exercice pratique
Explique pourquoi météo et climat ne sont pas synonymes.

## Corrigé détaillé
La météo concerne un lieu et un moment ; le climat décrit des tendances et statistiques sur une longue durée et une région.

## Vérification des acquis
**Question :** Le climat se décrit-il à partir d’une seule journée ?

**Réponse attendue :** Non, il nécessite des observations sur une longue période.',14,true),
('sciences','Ressources, pollution et durabilité','Analyser les impacts et les choix de gestion des ressources.','## Objectifs
Analyser les impacts et les choix de gestion des ressources.

## Cours
Les ressources renouvelables se régénèrent à l’échelle humaine si leur usage reste soutenable ; les non renouvelables sont limitées à cette échelle. Réduire, réutiliser et recycler peuvent limiter certains impacts, sans supprimer tous les coûts environnementaux.

## Exemple expliqué
Réparer un appareil prolonge sa durée de vie et évite une partie des impacts liés à la fabrication d’un neuf.

## Exercice pratique
Propose trois actions pour réduire les déchets d’un établissement scolaire et indique une limite possible.

## Corrigé détaillé
Réduire les emballages, réutiliser le papier et trier les matières recyclables. Limite : le tri ne remplace pas la réduction à la source et dépend des filières locales.

## Vérification des acquis
**Question :** Quelle action intervient avant le recyclage dans la hiérarchie des déchets ?

**Réponse attendue :** La prévention ou réduction à la source.',15,true),
('sciences','Lire des données et communiquer un résultat scientifique','Présenter méthode, données, limites et conclusion.','## Objectifs
Présenter méthode, données, limites et conclusion.

## Cours
Un résultat scientifique doit préciser la question, le protocole, les observations, les unités et les limites. Un graphique adapté aide à repérer tendances et écarts. Une conclusion ne doit pas dépasser ce que les données permettent d’affirmer.

## Exemple expliqué
Un graphique en courbe convient souvent pour montrer l’évolution d’une température dans le temps.

## Exercice pratique
Rédige la structure d’un court compte rendu d’expérience sur la germination.

## Corrigé détaillé
Question et hypothèse ; matériel et protocole ; mesures avec unités ; tableau ou graphique ; interprétation ; conclusion prudente ; limites et pistes d’amélioration.

## Vérification des acquis
**Question :** Pourquoi faut-il mentionner les limites d’une expérience ?

**Réponse attendue :** Pour montrer ce que les données permettent réellement de conclure et ce qui reste incertain.',16,true),
('developpement-personnel','Identifier ses forces et ses besoins','Faire un bilan réaliste de ses compétences et axes de progrès.','## Objectifs
Faire un bilan réaliste de ses compétences et axes de progrès.

## Cours
L’auto-évaluation consiste à décrire des comportements observables, pas à se coller une étiquette. Distinguer ce que l’on sait faire, ce que l’on apprend et l’aide dont on a besoin rend les objectifs plus concrets.

## Exemple expliqué
« Je sais résumer un texte de deux pages » est plus précis que « je suis intelligent ».

## Exercice pratique
Écris deux compétences observables, une difficulté actuelle et une ressource pour progresser.

## Corrigé détaillé
Exemple : compétence : expliquer une idée à l’oral ; difficulté : planifier les devoirs ; ressource : agenda et demande de clarification à un enseignant.

## Vérification des acquis
**Question :** Pourquoi décrire un comportement plutôt que se définir par une étiquette ?

**Réponse attendue :** Parce qu’un comportement précis peut être observé, évalué et amélioré.',1,true),
('developpement-personnel','Définir un objectif utile','Formuler un objectif précis, réaliste et mesurable.','## Objectifs
Formuler un objectif précis, réaliste et mesurable.

## Cours
Un objectif efficace précise le résultat attendu, un indicateur, une échéance et les moyens. Il doit être ajustable selon les contraintes et ne pas dépendre entièrement d’autrui.

## Exemple expliqué
« Réviser les fractions 20 minutes trois fois cette semaine et réussir 8 exercices sur 10 » est vérifiable.

## Exercice pratique
Transforme « je veux être meilleur en anglais » en objectif mesurable sur deux semaines.

## Corrigé détaillé
Exemple : apprendre 30 mots, écrire quatre courts paragraphes et comprendre un dialogue simple d’ici deux semaines ; vérifier les acquis par un quiz.

## Vérification des acquis
**Question :** Quel élément rend un objectif mesurable ?

**Réponse attendue :** Un indicateur observable permettant de vérifier le résultat.',2,true),
('developpement-personnel','Valeurs et responsabilité','Relier ses choix à des valeurs et assumer leurs conséquences.','## Objectifs
Relier ses choix à des valeurs et assumer leurs conséquences.

## Cours
Les valeurs sont des principes qui orientent les décisions : honnêteté, respect, solidarité, responsabilité. La responsabilité consiste à reconnaître ses choix, réparer si possible et apprendre de leurs conséquences.

## Exemple expliqué
Reconnaître une erreur dans un travail collectif et proposer une correction manifeste la responsabilité.

## Exercice pratique
Choisis une valeur importante et décris une action concrète qui la traduit dans une équipe.

## Corrigé détaillé
Valeur : respect. Action : écouter sans interrompre, demander l’avis des personnes moins entendues et tenir compte des désaccords.

## Vérification des acquis
**Question :** Une valeur se manifeste surtout par quoi ?

**Réponse attendue :** Par des choix et des comportements concrets.',3,true),
('developpement-personnel','Planifier son temps','Transformer des tâches en planning réaliste.','## Objectifs
Transformer des tâches en planning réaliste.

## Cours
Planifier consiste à lister les tâches, estimer leur durée, identifier les priorités et réserver des marges. Un planning doit inclure repos, imprévus et temps de transition.

## Exemple expliqué
Prévoir une séance de 25 minutes avec une pause courte peut rendre une tâche plus facile à commencer.

## Exercice pratique
Organise trois tâches scolaires et une activité personnelle sur une journée sans remplir chaque minute.

## Corrigé détaillé
Classer selon échéance et importance, attribuer des blocs réalistes, laisser une marge et prévoir les pauses. Ajuster le plan si une tâche prend plus de temps.

## Vérification des acquis
**Question :** Pourquoi garder une marge dans un planning ?

**Réponse attendue :** Pour absorber les imprévus et éviter qu’un retard désorganise toute la journée.',4,true),
('developpement-personnel','Prendre des notes efficacement','Sélectionner les idées principales et organiser l’information.','## Objectifs
Sélectionner les idées principales et organiser l’information.

## Cours
De bonnes notes ne recopient pas tout. Elles identifient les notions, définitions, exemples et questions. Les titres, mots-clés, schémas et résumés facilitent la révision.

## Exemple expliqué
Après un cours, écrire cinq idées principales et une question non résolue aide à vérifier la compréhension.

## Exercice pratique
Transforme un paragraphe de cours en cinq mots-clés et deux questions de révision.

## Corrigé détaillé
Les mots-clés doivent représenter les concepts essentiels ; les questions doivent demander une explication ou une application, pas seulement une reconnaissance.

## Vérification des acquis
**Question :** Pourquoi reformuler avec ses propres mots ?

**Réponse attendue :** Pour vérifier qu’on a compris et renforcer la mémorisation.',5,true),
('developpement-personnel','Apprendre et mémoriser durablement','Utiliser rappel actif, répétition espacée et pratique variée.','## Objectifs
Utiliser rappel actif, répétition espacée et pratique variée.

## Cours
Le rappel actif consiste à retrouver une information sans regarder la réponse. La répétition espacée répartit les révisions dans le temps. Les exercices d’application aident à transférer les connaissances.

## Exemple expliqué
Réviser une définition le jour même, deux jours plus tard puis une semaine après peut aider davantage qu’une seule longue relecture.

## Exercice pratique
Prépare un calendrier de révision pour une notion étudiée aujourd’hui.

## Corrigé détaillé
Exemple : rappel sans notes aujourd’hui, nouvel essai dans deux jours, exercice dans une semaine, puis révision de contrôle deux semaines après.

## Vérification des acquis
**Question :** Quelle méthode consiste à essayer de retrouver une réponse sans consulter le cours ?

**Réponse attendue :** Le rappel actif.',6,true),
('developpement-personnel','Concentration et environnement de travail','Réduire les distractions et préparer une tâche faisable.','## Objectifs
Réduire les distractions et préparer une tâche faisable.

## Cours
La concentration dépend de la clarté de la tâche, de l’environnement, de la fatigue et des interruptions. Préparer le matériel, désactiver les notifications non nécessaires et découper le travail aide à commencer.

## Exemple expliqué
Pour rédiger un devoir, préparer le plan et fermer les onglets non utiles réduit les changements d’attention.

## Exercice pratique
Repère trois distractions possibles et propose une adaptation raisonnable pour chacune.

## Corrigé détaillé
Téléphone : le mettre en mode silencieux pendant une séance ; bruit : choisir un lieu plus calme ; tâche floue : écrire la première action précise.

## Vérification des acquis
**Question :** Pourquoi découper une tâche complexe ?

**Réponse attendue :** Pour réduire la charge mentale et rendre le démarrage plus facile.',7,true),
('developpement-personnel','Écoute active et empathie','Écouter pour comprendre sans supposer les intentions de l’autre.','## Objectifs
Écouter pour comprendre sans supposer les intentions de l’autre.

## Cours
L’écoute active utilise attention, questions ouvertes, reformulation et vérification. L’empathie cherche à comprendre le point de vue d’autrui sans nécessairement être d’accord.

## Exemple expliqué
« Si je comprends bien, tu es inquiet à cause du délai. C’est bien cela ? » vérifie la compréhension.

## Exercice pratique
Écris deux questions ouvertes à poser à un camarade qui rencontre une difficulté dans un projet.

## Corrigé détaillé
« Qu’est-ce qui te bloque le plus ? » et « De quel soutien aurais-tu besoin ? » sont ouvertes et laissent la personne expliquer.

## Vérification des acquis
**Question :** Quelle technique vérifie qu’on a bien compris l’autre ?

**Réponse attendue :** La reformulation suivie d’une confirmation.',8,true),
('developpement-personnel','S’exprimer clairement et avec respect','Structurer une idée et adapter le message au contexte.','## Objectifs
Structurer une idée et adapter le message au contexte.

## Cours
Un message clair présente le fait, l’impact et la demande. Utiliser « je » pour décrire son expérience évite les accusations globales. Le ton et le moment influencent la réception.

## Exemple expliqué
« Je n’ai pas reçu les informations à temps ; peux-tu les partager avant jeudi ? » est plus concret qu’une accusation.

## Exercice pratique
Reformule une critique agressive en demande respectueuse.

## Corrigé détaillé
Décrire un fait observable, expliquer son effet et formuler une demande précise, sans insulte ni généralisation.

## Vérification des acquis
**Question :** Quel type de phrase favorise un échange moins accusateur ?

**Réponse attendue :** Une phrase en « je » centrée sur les faits et le besoin.',9,true),
('developpement-personnel','Coopérer et partager les responsabilités','Répartir les rôles et suivre un objectif commun.','## Objectifs
Répartir les rôles et suivre un objectif commun.

## Cours
Une équipe fonctionne mieux quand l’objectif, les rôles, les délais et les règles de communication sont clairs. Le suivi permet de repérer tôt les obstacles et de rééquilibrer la charge.

## Exemple expliqué
Dans un exposé, répartir recherche, rédaction, visuels et présentation, puis faire une relecture commune.

## Exercice pratique
Propose une répartition de rôles pour un projet scolaire à quatre personnes.

## Corrigé détaillé
Un coordinateur suit les échéances ; deux personnes recherchent et vérifient les sources ; une personne prépare le support ; tous relisent et chaque rôle peut être ajusté selon les compétences.

## Vérification des acquis
**Question :** Pourquoi les responsabilités doivent-elles être explicites ?

**Réponse attendue :** Pour éviter les tâches oubliées, les doublons et les malentendus.',10,true),
('developpement-personnel','Comprendre et réguler le stress','Repérer les signes de tension et choisir des stratégies saines.','## Objectifs
Repérer les signes de tension et choisir des stratégies saines.

## Cours
Le stress est une réponse à une demande perçue. Des stratégies utiles peuvent inclure pause, respiration calme, préparation, activité physique adaptée, sommeil régulier et demande de soutien. Si la détresse persiste, en parler à un adulte de confiance ou à un professionnel est important.

## Exemple expliqué
Avant une présentation, préparer les premières phrases et répéter dans un cadre rassurant peut réduire l’incertitude.

## Exercice pratique
Liste deux sources de stress scolaire et deux stratégies sûres pour y faire face.

## Corrigé détaillé
Exemples : échéance proche → découper le travail ; peur de parler → s’entraîner progressivement et demander un retour bienveillant. Les besoins diffèrent selon les personnes.

## Vérification des acquis
**Question :** Une stratégie saine doit-elle augmenter la pression ou aider à retrouver des repères ?

**Réponse attendue :** Elle doit aider à retrouver des repères et du soutien.',11,true),
('developpement-personnel','Résoudre un conflit','Décrire le désaccord et chercher une solution acceptable.','## Objectifs
Décrire le désaccord et chercher une solution acceptable.

## Cours
Un conflit peut être traité en séparant les faits des interprétations, en laissant chaque personne parler, en identifiant les besoins et en convenant d’actions vérifiables. Si la sécurité est menacée, demander l’aide d’un adulte responsable.

## Exemple expliqué
Deux élèves se disputent sur la répartition du travail ; ils peuvent relire les tâches prévues et convenir d’une nouvelle répartition.

## Exercice pratique
Écris les étapes d’une discussion pour résoudre un désaccord sur un travail de groupe.

## Corrigé détaillé
Décrire le problème sans attaque ; écouter chaque point de vue ; identifier le besoin commun ; proposer des solutions ; décider qui fait quoi et quand ; vérifier l’accord.

## Vérification des acquis
**Question :** Quel est le premier objectif d’une médiation ?

**Réponse attendue :** Comprendre les points de vue et clarifier le désaccord.',12,true),
('developpement-personnel','Prendre une décision raisonnée','Comparer options, conséquences, risques et valeurs.','## Objectifs
Comparer options, conséquences, risques et valeurs.

## Cours
Une décision réfléchie identifie le problème, les options, les informations manquantes, les conséquences probables et les valeurs concernées. On peut demander conseil et revoir la décision si de nouvelles données apparaissent.

## Exemple expliqué
Choisir un trajet exige de comparer temps, coût, accessibilité et sécurité plutôt que le seul critère de rapidité.

## Exercice pratique
Compare deux options pour organiser une sortie scolaire avec trois critères.

## Corrigé détaillé
Établir les critères avant de choisir : coût total, durée, accessibilité et encadrement. Comparer les options avec les mêmes critères et expliquer les compromis.

## Vérification des acquis
**Question :** Pourquoi définir les critères avant de comparer ?

**Réponse attendue :** Pour limiter les décisions biaisées par une préférence déjà formée.',13,true),
('developpement-personnel','Esprit critique et information','Vérifier les sources et distinguer faits, opinions et interprétations.','## Objectifs
Vérifier les sources et distinguer faits, opinions et interprétations.

## Cours
Un fait peut être vérifié par des preuves ; une opinion exprime un jugement ; une interprétation explique un fait. Vérifier l’auteur, la date, la méthode, les intérêts possibles et la confirmation indépendante réduit le risque de désinformation.

## Exemple expliqué
Un titre spectaculaire ne suffit pas : lire l’article, retrouver l’étude citée et vérifier sa date.

## Exercice pratique
Évalue une publication en ligne avec quatre questions de vérification.

## Corrigé détaillé
Qui publie ? Quelle preuve est fournie ? Quand l’information a-t-elle été produite ? D’autres sources fiables confirment-elles le point ? Distinguer ensuite les faits des commentaires.

## Vérification des acquis
**Question :** Une opinion devient-elle automatiquement un fait parce qu’elle est populaire ?

**Réponse attendue :** Non, sa popularité ne remplace pas les preuves.',14,true),
('developpement-personnel','Construire un projet personnel','Relier intérêts, compétences, ressources et étapes.','## Objectifs
Relier intérêts, compétences, ressources et étapes.

## Cours
Un projet personnel est une direction que l’on transforme en étapes. Il peut évoluer avec l’expérience. Il faut distinguer les objectifs à court terme, les compétences à développer, les ressources disponibles et les personnes pouvant accompagner.

## Exemple expliqué
Un objectif de formation peut être découpé en recherche d’informations, prérequis, calendrier, exercices et bilan.

## Exercice pratique
Rédige un mini-plan de projet sur trois mois avec un objectif, trois étapes et un indicateur.

## Corrigé détaillé
Définir un résultat concret ; mois 1 : explorer et choisir ; mois 2 : apprendre et pratiquer ; mois 3 : produire une réalisation ; indicateur : résultat démontrable et retour reçu.

## Vérification des acquis
**Question :** Pourquoi un projet doit-il pouvoir évoluer ?

**Réponse attendue :** Parce que les expériences et informations nouvelles peuvent modifier les priorités et les moyens.',15,true),
('developpement-personnel','Autonomie, intégrité et bilan final','Évaluer ses progrès et continuer à apprendre de façon responsable.','## Objectifs
Évaluer ses progrès et continuer à apprendre de façon responsable.

## Cours
L’autonomie n’est pas tout faire seul : c’est savoir agir, demander de l’aide, vérifier les informations et reconnaître ses limites. Un bilan compare objectifs, résultats, difficultés et prochaines actions.

## Exemple expliqué
Un portfolio rassemble réalisations, retours et réflexions pour montrer une progression concrète.

## Exercice pratique
Rédige un bilan en quatre parties : objectif, preuve de progrès, difficulté, prochaine action.

## Corrigé détaillé
Décrire l’objectif initial, joindre une preuve observable, expliquer une difficulté sans se dévaloriser et choisir une action réaliste à tester ensuite.

## Vérification des acquis
**Question :** Demander de l’aide est-il contraire à l’autonomie ?

**Réponse attendue :** Non, savoir identifier quand et à qui demander de l’aide fait partie de l’autonomie.',16,true)
on conflict (domain_slug,position) do update set title=excluded.title, summary=excluded.summary, content_md=excluded.content_md, published=true;

insert into public.assessments (domain_slug,month_number,kind,title,questions,published)
values
('informatique',1,'monthly','Évaluation du mois 1 — Informatique','[{"question":"Quel composant conserve les fichiers après l’arrêt ?","lesson_title":"Comprendre un ordinateur"},{"question":"À quoi sert principalement un dossier ?","lesson_title":"Utiliser un système d’exploitation"},{"question":"Quel format est pratique pour échanger un document dont la mise en page doit rester stable ?","lesson_title":"Gérer les fichiers et formats"}]'::jsonb,true),
('informatique',2,'monthly','Évaluation du mois 2 — Informatique','[{"question":"Quel élément aide à savoir qui est responsable d’une information ?","lesson_title":"Naviguer sur Internet avec méthode"},{"question":"Quel appareil dirige les données entre le réseau local et d’autres réseaux ?","lesson_title":"Comprendre le réseau et Internet"},{"question":"Quel est le rôle du serveur web ?","lesson_title":"Découvrir le fonctionnement du Web"}]'::jsonb,true),
('informatique',3,'monthly','Évaluation du mois 3 — Informatique','[{"question":"Dans un tableau, que représente généralement une ligne ?","lesson_title":"Comprendre les données et les tableaux"},{"question":"Quelle propriété signifie qu’un algorithme doit finir ?","lesson_title":"Premiers pas en algorithmique"},{"question":"Quel type convient à une valeur vrai/faux ?","lesson_title":"Variables et types de données"}]'::jsonb,true),
('informatique',4,'monthly','Évaluation du mois 4 — Informatique','[{"question":"Quel est le résultat de 7 >= 10 ?","lesson_title":"Conditions et décisions"},{"question":"Pourquoi une boucle tant que peut-elle devenir infinie ?","lesson_title":"Boucles et répétitions"},{"question":"Quel est l’intérêt principal d’une fonction ?","lesson_title":"Fonctions et décomposition"}]'::jsonb,true),
('informatique',5,'monthly','Évaluation du mois 5 — Informatique','[{"question":"Quel langage décrit principalement la structure du contenu web ?","lesson_title":"Découvrir HTML et la structure d’une page"},{"question":"Quel espace se trouve entre le contenu et la bordure ?","lesson_title":"Mettre en forme avec CSS"}]'::jsonb,true),
('informatique',6,'monthly','Évaluation du mois 6 — Informatique','[{"question":"Quel mécanisme déclenche une fonction lorsqu’un utilisateur clique ?","lesson_title":"Découvrir JavaScript dans le navigateur"},{"question":"Quel est l’objectif d’un test fonctionnel ?","lesson_title":"Créer un mini-projet web et le tester"}]'::jsonb,true),
('informatique',null,'final','Examen final — Informatique','[{"question":"Quel composant conserve les fichiers après l’arrêt ?","lesson_title":"Comprendre un ordinateur"},{"question":"Quel format est pratique pour échanger un document dont la mise en page doit rester stable ?","lesson_title":"Gérer les fichiers et formats"},{"question":"Quel appareil dirige les données entre le réseau local et d’autres réseaux ?","lesson_title":"Comprendre le réseau et Internet"},{"question":"Dans un tableau, que représente généralement une ligne ?","lesson_title":"Comprendre les données et les tableaux"},{"question":"Quel type convient à une valeur vrai/faux ?","lesson_title":"Variables et types de données"},{"question":"Quel est l’intérêt principal d’une fonction ?","lesson_title":"Fonctions et décomposition"},{"question":"Quel est l’objectif d’un test fonctionnel ?","lesson_title":"Créer un mini-projet web et le tester"}]'::jsonb,true),
('mathematiques',1,'monthly','Évaluation du mois 1 — Mathématiques','[{"question":"Quelle opération est prioritaire entre addition et multiplication ?","lesson_title":"Nombres et opérations"},{"question":"Comment obtenir un dénominateur commun ?","lesson_title":"Fractions et nombres décimaux"},{"question":"15 % sous forme décimale vaut combien ?","lesson_title":"Pourcentages et proportionnalité"}]'::jsonb,true),
('mathematiques',2,'monthly','Évaluation du mois 2 — Mathématiques','[{"question":"Combien vaut a^0 pour a non nul ?","lesson_title":"Puissances et racines"},{"question":"Quels termes peut-on additionner directement ?","lesson_title":"Expressions algébriques"},{"question":"Quelle opération inverse l’addition de 7 ?","lesson_title":"Équations du premier degré"}]'::jsonb,true),
('mathematiques',3,'monthly','Évaluation du mois 3 — Mathématiques','[{"question":"Que signifie une solution d’un système ?","lesson_title":"Systèmes de deux équations"},{"question":"Comment vérifier une factorisation ?","lesson_title":"Factorisation"},{"question":"Combien d’images une fonction donne-t-elle à une valeur de son domaine ?","lesson_title":"Fonctions et images"}]'::jsonb,true),
('mathematiques',4,'monthly','Évaluation du mois 4 — Mathématiques','[{"question":"Que représente b dans f(x)=ax+b ?","lesson_title":"Fonctions affines et droites"},{"question":"Que lit-on sur l’axe horizontal dans un graphique classique de fonction ?","lesson_title":"Lire un graphique"},{"question":"Quel côté est l’hypoténuse ?","lesson_title":"Géométrie plane et théorème de Pythagore"}]'::jsonb,true),
('mathematiques',5,'monthly','Évaluation du mois 5 — Mathématiques','[{"question":"Combien de cm³ contient un litre ?","lesson_title":"Volumes et unités"},{"question":"Quelle mesure est peu sensible aux valeurs extrêmes : moyenne ou médiane ?","lesson_title":"Statistiques descriptives"}]'::jsonb,true),
('mathematiques',6,'monthly','Évaluation du mois 6 — Mathématiques','[{"question":"Quelle est la probabilité d’un événement impossible ?","lesson_title":"Probabilités simples"},{"question":"Quelle étape permet de détecter une erreur de calcul ?","lesson_title":"Méthode de résolution et démonstration"}]'::jsonb,true),
('mathematiques',null,'final','Examen final — Mathématiques','[{"question":"Quelle opération est prioritaire entre addition et multiplication ?","lesson_title":"Nombres et opérations"},{"question":"15 % sous forme décimale vaut combien ?","lesson_title":"Pourcentages et proportionnalité"},{"question":"Quels termes peut-on additionner directement ?","lesson_title":"Expressions algébriques"},{"question":"Que signifie une solution d’un système ?","lesson_title":"Systèmes de deux équations"},{"question":"Combien d’images une fonction donne-t-elle à une valeur de son domaine ?","lesson_title":"Fonctions et images"},{"question":"Quel côté est l’hypoténuse ?","lesson_title":"Géométrie plane et théorème de Pythagore"},{"question":"Quelle étape permet de détecter une erreur de calcul ?","lesson_title":"Méthode de résolution et démonstration"}]'::jsonb,true),
('entrepreneuriat',1,'monthly','Évaluation du mois 1 — Entrepreneuriat','[{"question":"Une idée seule prouve-t-elle qu’un marché existe ?","lesson_title":"Comprendre l’entrepreneuriat"},{"question":"Pourquoi poser des questions ouvertes pendant un entretien ?","lesson_title":"Observer les besoins des clients"},{"question":"Quels trois éléments doit-on retrouver dans une proposition de valeur ?","lesson_title":"Formuler une proposition de valeur"}]'::jsonb,true),
('entrepreneuriat',2,'monthly','Évaluation du mois 2 — Entrepreneuriat','[{"question":"Pourquoi observer les concurrents ?","lesson_title":"Étudier un marché"},{"question":"Pourquoi faut-il définir un critère de succès avant le test ?","lesson_title":"Tester une idée à petite échelle"}]'::jsonb,true),
('entrepreneuriat',3,'monthly','Évaluation du mois 3 — Entrepreneuriat','[{"question":"Quelle différence entre segment et cible ?","lesson_title":"Segmenter et choisir une cible"},{"question":"Que représente une source de revenus ?","lesson_title":"Définir un modèle économique"},{"question":"Pourquoi ne faut-il pas confondre marge et bénéfice net ?","lesson_title":"Calculer les coûts et le prix"}]'::jsonb,true),
('entrepreneuriat',4,'monthly','Évaluation du mois 4 — Entrepreneuriat','[{"question":"Que mesure la trésorerie ?","lesson_title":"Préparer un budget et une trésorerie"},{"question":"Pourquoi formaliser les étapes d’un processus ?","lesson_title":"Organiser les opérations"},{"question":"Pourquoi une promesse commerciale doit-elle être vérifiable ?","lesson_title":"Comprendre les bases juridiques et éthiques"}]'::jsonb,true),
('entrepreneuriat',5,'monthly','Évaluation du mois 5 — Entrepreneuriat','[{"question":"Une marque peut-elle promettre une qualité qu’elle ne garantit pas ?","lesson_title":"Construire une marque et un message"},{"question":"Quel indicateur permet de comparer le coût d’acquisition de deux canaux ?","lesson_title":"Communiquer et choisir ses canaux"}]'::jsonb,true),
('entrepreneuriat',6,'monthly','Évaluation du mois 6 — Entrepreneuriat','[{"question":"Quel comportement renforce durablement la confiance ?","lesson_title":"Vendre et fidéliser avec respect"},{"question":"Pourquoi éviter de suivre trop d’indicateurs ?","lesson_title":"Mesurer les résultats et améliorer"},{"question":"Quel est le rôle principal d’un plan d’affaires ?","lesson_title":"Présenter un plan d’affaires synthétique"}]'::jsonb,true),
('entrepreneuriat',null,'final','Examen final — Entrepreneuriat','[{"question":"Une idée seule prouve-t-elle qu’un marché existe ?","lesson_title":"Comprendre l’entrepreneuriat"},{"question":"Quels trois éléments doit-on retrouver dans une proposition de valeur ?","lesson_title":"Formuler une proposition de valeur"},{"question":"Pourquoi faut-il définir un critère de succès avant le test ?","lesson_title":"Tester une idée à petite échelle"},{"question":"Que représente une source de revenus ?","lesson_title":"Définir un modèle économique"},{"question":"Que mesure la trésorerie ?","lesson_title":"Préparer un budget et une trésorerie"},{"question":"Une marque peut-elle promettre une qualité qu’elle ne garantit pas ?","lesson_title":"Construire une marque et un message"},{"question":"Quel est le rôle principal d’un plan d’affaires ?","lesson_title":"Présenter un plan d’affaires synthétique"}]'::jsonb,true),
('langues',1,'monthly','Évaluation du mois 1 — Langues','[{"question":"Combien de lettres compte l’alphabet anglais ?","lesson_title":"Alphabet et sons essentiels en anglais"},{"question":"Quelle question demande le nom d’une personne ?","lesson_title":"Salutations et présentation"},{"question":"Quelle forme de be accompagne « they » ?","lesson_title":"Pronoms personnels et verbe be"}]'::jsonb,true),
('langues',2,'monthly','Évaluation du mois 2 — Langues','[{"question":"Quel article indéfini précède généralement un son voyelle ?","lesson_title":"Articles, noms et pluriels"},{"question":"Quel auxiliaire utilise-t-on avec he/she/it dans une question au présent simple ?","lesson_title":"Présent simple et habitudes"},{"question":"Quel mot interrogatif demande une raison ?","lesson_title":"Questions et mots interrogatifs"}]'::jsonb,true),
('langues',3,'monthly','Évaluation du mois 3 — Langues','[{"question":"Quel auxiliaire précède le verbe en -ing ?","lesson_title":"Présent continu"},{"question":"Quelle préposition accompagne souvent une heure précise ?","lesson_title":"Prépositions de lieu et de temps"},{"question":"Quel auxiliaire sert à former une question au prétérit ?","lesson_title":"Passé simple des verbes réguliers"}]'::jsonb,true),
('langues',4,'monthly','Évaluation du mois 4 — Langues','[{"question":"Quel est le prétérit de « go » ?","lesson_title":"Verbes irréguliers fréquents"},{"question":"Quelle forme exprime souvent une intention déjà prévue ?","lesson_title":"Futur avec going to et will"},{"question":"Quel modal sert à donner un conseil ?","lesson_title":"Exprimer capacité, obligation et conseil"}]'::jsonb,true),
('langues',5,'monthly','Évaluation du mois 5 — Langues','[{"question":"Quel est le comparatif de « good » ?","lesson_title":"Comparer et décrire"},{"question":"Quel est l’objectif d’un résumé ?","lesson_title":"Lire un texte court avec stratégie"}]'::jsonb,true),
('langues',6,'monthly','Évaluation du mois 6 — Langues','[{"question":"Quel élément aide le destinataire à comprendre immédiatement le sujet ?","lesson_title":"Écrire un e-mail simple et poli"},{"question":"Quel connecteur introduit souvent une opposition ?","lesson_title":"Conversation, opinion et bilan"}]'::jsonb,true),
('langues',null,'final','Examen final — Langues','[{"question":"Combien de lettres compte l’alphabet anglais ?","lesson_title":"Alphabet et sons essentiels en anglais"},{"question":"Quelle forme de be accompagne « they » ?","lesson_title":"Pronoms personnels et verbe be"},{"question":"Quel auxiliaire utilise-t-on avec he/she/it dans une question au présent simple ?","lesson_title":"Présent simple et habitudes"},{"question":"Quel auxiliaire précède le verbe en -ing ?","lesson_title":"Présent continu"},{"question":"Quel auxiliaire sert à former une question au prétérit ?","lesson_title":"Passé simple des verbes réguliers"},{"question":"Quel modal sert à donner un conseil ?","lesson_title":"Exprimer capacité, obligation et conseil"},{"question":"Quel connecteur introduit souvent une opposition ?","lesson_title":"Conversation, opinion et bilan"}]'::jsonb,true),
('sciences',1,'monthly','Évaluation du mois 1 — Sciences','[{"question":"Pourquoi ne faire varier qu’une variable principale à la fois ?","lesson_title":"La démarche scientifique"},{"question":"Pourquoi écrire l’unité après une valeur ?","lesson_title":"Mesures, unités et incertitudes"},{"question":"Comment appelle-t-on le passage du liquide au gaz ?","lesson_title":"Matière et états physiques"}]'::jsonb,true),
('sciences',2,'monthly','Évaluation du mois 2 — Sciences','[{"question":"Qu’est-ce qui définit un élément chimique ?","lesson_title":"Atomes, molécules et éléments"},{"question":"La filtration sépare-t-elle le sel déjà dissous dans l’eau ?","lesson_title":"Mélanges et séparation"},{"question":"Que conserve une équation chimique équilibrée ?","lesson_title":"Réactions chimiques et conservation"}]'::jsonb,true),
('sciences',3,'monthly','Évaluation du mois 3 — Sciences','[{"question":"Quelle formule relie vitesse moyenne, distance et durée ?","lesson_title":"Mouvement et vitesse"},{"question":"Que signifie une résultante des forces nulle ?","lesson_title":"Forces et équilibre"},{"question":"L’énergie disparaît-elle lors d’une conversion ?","lesson_title":"Énergie et transformations"}]'::jsonb,true),
('sciences',4,'monthly','Évaluation du mois 4 — Sciences','[{"question":"Quelle unité mesure l’intensité du courant ?","lesson_title":"Électricité et circuits simples"},{"question":"Quelle est l’unité de base du vivant ?","lesson_title":"Cellules et organisation du vivant"},{"question":"Quel système transporte les nutriments dans l’organisme ?","lesson_title":"Nutrition et fonctionnement du corps"}]'::jsonb,true),
('sciences',5,'monthly','Évaluation du mois 5 — Sciences','[{"question":"Quel rôle jouent les décomposeurs ?","lesson_title":"Écosystèmes et biodiversité"},{"question":"Le climat se décrit-il à partir d’une seule journée ?","lesson_title":"Terre, atmosphère et climat"}]'::jsonb,true),
('sciences',6,'monthly','Évaluation du mois 6 — Sciences','[{"question":"Quelle action intervient avant le recyclage dans la hiérarchie des déchets ?","lesson_title":"Ressources, pollution et durabilité"},{"question":"Pourquoi faut-il mentionner les limites d’une expérience ?","lesson_title":"Lire des données et communiquer un résultat scientifique"}]'::jsonb,true),
('sciences',null,'final','Examen final — Sciences','[{"question":"Pourquoi ne faire varier qu’une variable principale à la fois ?","lesson_title":"La démarche scientifique"},{"question":"Comment appelle-t-on le passage du liquide au gaz ?","lesson_title":"Matière et états physiques"},{"question":"La filtration sépare-t-elle le sel déjà dissous dans l’eau ?","lesson_title":"Mélanges et séparation"},{"question":"Quelle formule relie vitesse moyenne, distance et durée ?","lesson_title":"Mouvement et vitesse"},{"question":"L’énergie disparaît-elle lors d’une conversion ?","lesson_title":"Énergie et transformations"},{"question":"Quel système transporte les nutriments dans l’organisme ?","lesson_title":"Nutrition et fonctionnement du corps"},{"question":"Pourquoi faut-il mentionner les limites d’une expérience ?","lesson_title":"Lire des données et communiquer un résultat scientifique"}]'::jsonb,true),
('developpement-personnel',1,'monthly','Évaluation du mois 1 — Développement personnel','[{"question":"Pourquoi décrire un comportement plutôt que se définir par une étiquette ?","lesson_title":"Identifier ses forces et ses besoins"},{"question":"Quel élément rend un objectif mesurable ?","lesson_title":"Définir un objectif utile"},{"question":"Une valeur se manifeste surtout par quoi ?","lesson_title":"Valeurs et responsabilité"}]'::jsonb,true),
('developpement-personnel',2,'monthly','Évaluation du mois 2 — Développement personnel','[{"question":"Pourquoi garder une marge dans un planning ?","lesson_title":"Planifier son temps"},{"question":"Pourquoi reformuler avec ses propres mots ?","lesson_title":"Prendre des notes efficacement"},{"question":"Quelle méthode consiste à essayer de retrouver une réponse sans consulter le cours ?","lesson_title":"Apprendre et mémoriser durablement"}]'::jsonb,true),
('developpement-personnel',3,'monthly','Évaluation du mois 3 — Développement personnel','[{"question":"Pourquoi découper une tâche complexe ?","lesson_title":"Concentration et environnement de travail"},{"question":"Quelle technique vérifie qu’on a bien compris l’autre ?","lesson_title":"Écoute active et empathie"},{"question":"Quel type de phrase favorise un échange moins accusateur ?","lesson_title":"S’exprimer clairement et avec respect"}]'::jsonb,true),
('developpement-personnel',4,'monthly','Évaluation du mois 4 — Développement personnel','[{"question":"Pourquoi les responsabilités doivent-elles être explicites ?","lesson_title":"Coopérer et partager les responsabilités"},{"question":"Une stratégie saine doit-elle augmenter la pression ou aider à retrouver des repères ?","lesson_title":"Comprendre et réguler le stress"},{"question":"Quel est le premier objectif d’une médiation ?","lesson_title":"Résoudre un conflit"}]'::jsonb,true),
('developpement-personnel',5,'monthly','Évaluation du mois 5 — Développement personnel','[{"question":"Pourquoi définir les critères avant de comparer ?","lesson_title":"Prendre une décision raisonnée"},{"question":"Une opinion devient-elle automatiquement un fait parce qu’elle est populaire ?","lesson_title":"Esprit critique et information"}]'::jsonb,true),
('developpement-personnel',6,'monthly','Évaluation du mois 6 — Développement personnel','[{"question":"Pourquoi un projet doit-il pouvoir évoluer ?","lesson_title":"Construire un projet personnel"},{"question":"Demander de l’aide est-il contraire à l’autonomie ?","lesson_title":"Autonomie, intégrité et bilan final"}]'::jsonb,true),
('developpement-personnel',null,'final','Examen final — Développement personnel','[{"question":"Pourquoi décrire un comportement plutôt que se définir par une étiquette ?","lesson_title":"Identifier ses forces et ses besoins"},{"question":"Une valeur se manifeste surtout par quoi ?","lesson_title":"Valeurs et responsabilité"},{"question":"Pourquoi reformuler avec ses propres mots ?","lesson_title":"Prendre des notes efficacement"},{"question":"Pourquoi découper une tâche complexe ?","lesson_title":"Concentration et environnement de travail"},{"question":"Quel type de phrase favorise un échange moins accusateur ?","lesson_title":"S’exprimer clairement et avec respect"},{"question":"Quel est le premier objectif d’une médiation ?","lesson_title":"Résoudre un conflit"},{"question":"Demander de l’aide est-il contraire à l’autonomie ?","lesson_title":"Autonomie, intégrité et bilan final"}]'::jsonb,true)
on conflict do nothing;


commit;
