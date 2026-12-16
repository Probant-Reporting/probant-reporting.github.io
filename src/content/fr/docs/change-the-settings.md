---
title: "Modifier les réglages (fichier .env)"
description: "Les réglages sont dans le fichier .env. Le fichier .env.example explique chaque ligne. Pour appliquer une modification, lancez docker compose up -d. Un…"
order: 4
group: "Run"
source: "docs/fr/installation.md"
---

Les réglages sont dans le fichier `.env`. Le fichier `.env.example` explique chaque ligne. Pour appliquer une
modification, lancez `docker compose up -d`. Un réglage sans valeur garde sa valeur par défaut.

L'outil accepte encore les anciens noms français des réglages (`DOMAINE`, `PORT_HTTP`, `SMTP_HOTE`…). Ils peuvent être dans
d'anciens fichiers `.env`. Utilisez les noms du tableau qui suit.

Ce tableau présente chaque réglage, sa valeur par défaut et son rôle :

| Réglage | Par défaut | Rôle |
|---|---|---|
| `DOMAIN` | Adresse IP du serveur (réglée par l'installeur) | Le nom de domaine ou l'adresse que les personnes utilisent pour ouvrir l'outil. Séparez plusieurs valeurs par des virgules. L'outil refuse toute autre adresse (erreur 400). |
| `DJANGO_HTTPS` | `0` | À mettre à `1` derrière Caddy ou un autre proxy HTTPS. Cela active les cookies sécurisés, la redirection vers HTTPS et HSTS. |
| `HTTP_PORT` | `8000` | Le port de l'outil. Pour ne l'exposer qu'au proxy, écrivez `127.0.0.1:8000`. |
| `COMPOSE_PROFILES` | Vide | `https` ajoute Caddy. `postgres` ajoute PostgreSQL. Pour les deux, écrivez `https,postgres`. |
| `DATABASE_URL` | Vide (SQLite) | L'adresse de la base PostgreSQL. Voir la section 8. |
| `DJANGO_SECRET_KEY` | Générée | La clé qui chiffre les sessions, signe les sauvegardes et chiffre les secrets enregistrés dans l'outil (mot de passe du serveur d'e-mails, secrets de la copie externe, secret du client de la connexion d'entreprise). Si elle est vide, l'outil la crée au premier démarrage dans `/data/.secret_key`. Si vous la changez, l'outil n'accepte plus les sauvegardes faites avant dans **Administration › Paramètres › Hébergement** : restaurez-les en ligne de commande avec `--unsigned`. Les secrets enregistrés dans l'outil sont alors à saisir de nouveau. |
| `DJANGO_HSTS_SECONDS`, `DJANGO_HSTS_SUBDOMAINS`, `DJANGO_HSTS_PRELOAD` | 1 an, `1`, `0` | Les réglages HSTS. Ils s'appliquent quand `DJANGO_HTTPS=1`. |
| `CONTENT_SECURITY_POLICY_MODE` | `enforce` | La politique de sécurité des contenus des pages. `enforce` bloque ce que la politique ne permet pas. `report-only` ne bloque rien : le navigateur signale seulement, dans sa console, ce qu'il bloquerait. Voir « Sécurité, déjà active » plus bas. |
| `SMTP_…` | Vide | E-mails. Quand `SMTP_HOST` est rempli, ces réglages passent avant les réglages des e-mails saisis dans l'outil. Voir la section 7. |
| `DEFAULT_LANGUAGE` | `en` | La langue d'une nouvelle installation (interface et contenus) : l'une des sept langues de l'interface (`en`, `fr`, `es`, `de`, `it`, `nl`, `pt`). L'outil ne la lit qu'à la création de la base. Ensuite, changez-la dans **Administration › Paramètres › Langues**. Pour une installation en français, mettez `fr` avant le premier démarrage. |
| `GUIDED_TOUR` | `on` | `off` retire la courte visite guidée que les personnes voient à leur première connexion. La visite ne change que l'affichage. |
| `TIME_ZONE` | `Europe/Brussels` | Le fuseau horaire de l'installation, sous la forme d'un nom de la liste IANA, par exemple `Europe/Paris` ou `America/New_York`. L'heure des relances automatiques, de la sauvegarde automatique et du contrôle de chaque nuit, « aujourd'hui », et les dates des exports et du journal suivent ce fuseau. **Administration › Paramètres › Hébergement** l'affiche à côté de l'heure du serveur. Si le nom est inconnu, l'outil ne démarre pas et le journal montre l'erreur. |
| `MAX_EVIDENCE_SIZE_MB`, `MAX_IMPORT_SIZE_MB` | `5`, `10` | La taille maximale, en Mo, d'une preuve et d'un fichier d'import. |
| `MAX_BACKUP_UPLOAD_MB` | `2048` | La taille maximale, en Mo, d'une sauvegarde déposée dans l'outil par un administrateur (**Hébergement** › **Restaurer**). L'outil refuse toute autre requête plus grosse que la plus grande des tailles `MAX_EVIDENCE_SIZE_MB` et `MAX_IMPORT_SIZE_MB` (plus 1 Mo), avant de la recevoir. Avec le proxy HTTPS, `CADDY_MAX_SIZE` (50 Mo par défaut) s'applique aussi : augmentez-le pour déposer une sauvegarde plus grosse. |
| `MAX_XLSX_UNCOMPRESSED_MB` | 20 × `MAX_IMPORT_SIZE_MB` | La taille maximale, en Mo, d'un fichier Excel une fois décompressé. L'outil refuse un fichier plus gros avant de l'ouvrir. Un texte de cellule de plus de 32 767 caractères (la limite d'Excel) est aussi refusé. Les mêmes limites s'appliquent aux commandes d'import lancées sur le serveur (`import_kpi`, `import_organisations`, `import_valeurs`) : pour importer un fichier plus gros par une commande, augmentez `MAX_XLSX_UNCOMPRESSED_MB` le temps de cette commande. |
| `BACKGROUND_IMPORT_ROWS` | `5000` | Un import de valeurs (**Import / Export › Importer des valeurs**) de plus de lignes que ce nombre se fait en arrière-plan. La personne voit une barre d'avancement, et peut quitter la page et revenir. Le processus `run_imports --schedule` fait ces imports. L'image le lance d'elle-même : vous n'installez rien. `0` veut dire jamais : tout import se fait dans la page, qui ne peut durer que 120 s. |
| `DISK_ALERT_MB` | `100` | Quand la place libre sur le disque des données passe sous cette valeur, en Mo, `/sante/` répond `503` (« disk almost full »). |
| `BACKUP_AUTO`, `BACKUP_TIME`, `BACKUPS_KEEP` | `1`, `02:30`, `14` | Valeurs de départ seulement. Ensuite, ces valeurs se règlent dans l'outil, dans **Administration › Paramètres › Hébergement** : sauvegarde automatique activée ou non, fréquence (6 h, 12 h, jour, semaine), heure et nombre de sauvegardes gardées. |
| `DATA_CHECK_TIME` | `03:30` | L'heure du contrôle et du ménage de chaque nuit. Le contrôle lit la base et ne modifie rien. Le ménage efface les sessions terminées et les éléments supprimés depuis plus longtemps que le délai de la corbeille. Voir la section 9. |
| `GUNICORN_WORKERS`, `GUNICORN_THREADS` | 1 processus par processeur (de 2 à 4), `4` | Capacité du serveur. Un processus utilise 1 processeur à la fois et environ 170 Mo de mémoire. La valeur par défaut convient à un serveur de 2 à 4 processeurs. Voir « Capacité » à la section 8. |
| `GUNICORN_TIMEOUT`, `GUNICORN_KEEPALIVE` | `120`, `75` | La durée maximale d'une requête, en secondes, et la durée pendant laquelle une connexion inutilisée reste ouverte. Gardez `GUNICORN_KEEPALIVE` au-dessus du délai du proxy placé devant l'outil. Le Caddy fourni ferme les connexions inutilisées après 60 s. Si la valeur est plus basse, un enregistrement peut de temps en temps échouer avec l'erreur 502. |
| `DJANGO_LOG_LEVEL` | `INFO` | Le niveau de détail du journal (`INFO`, `WARNING`, `ERROR`). |
| `IMAGE` | Vide (image construite sur le serveur) | L'image publiée à utiliser, par exemple `ghcr.io/probant-reporting/probant:latest`. |
| `HTTPS_CERTIFICATE` | Vide (certificat automatique) | `files` : Caddy sert le certificat de votre entreprise, depuis `certificates/https/`, et ne contacte jamais Let's Encrypt. `./install.sh --cert --key` le règle. Voir « Réseau d'entreprise » en section 2. |
| `PUBLIC_URL` | Vide | L'adresse de l'outil, par exemple `https://reporting.example.com`, dans les e-mails (relances, alertes par e-mail) et dans l'adresse de retour (redirect URI) de la connexion d'entreprise. Vide : les e-mails prennent la première valeur de `DOMAIN`, et la connexion d'entreprise l'adresse de la page. |
| `COMPANY_SIGN_IN`, `COMPANY_SIGN_IN_TIMEOUT` | `on`, `5` | `off` coupe la connexion d'entreprise pour toute l'installation, quel que soit le réglage des gestionnaires des espaces : le bouton disparaît et chacun peut utiliser son mot de passe. Le délai est l'attente la plus longue, en secondes, de chaque appel au fournisseur d'identité. Voir « Connexion avec le compte d'entreprise » plus bas. |
| `EXTRA_CA_CERTS` | `/etc/probant/ca` dans l'image | Sans Docker seulement : le fichier ou le dossier des autorités de certification de votre entreprise, pour les connexions sortantes. Séparez-en plusieurs par `:`. Avec Docker, mettez les fichiers dans `certificates/ca/` (`./install.sh --ca-cert`). Voir « Réseau d'entreprise » en section 2. |

## Sécurité, déjà active

Sans réglage particulier, l'outil applique ces protections :

- Le mode de débogage est désactivé.
- Le serveur est gunicorn. Il tourne sans droits root (utilisateur 1000).
- Le code de l'outil dans l'image (`/app`) appartient à root : l'outil peut le lire mais pas le modifier. L'outil
  n'écrit que dans le dossier des données (`/data`). Les fichiers et dossiers qui s'y trouvent ne sont lisibles que par
  l'outil (`0600` et `0700`).
- Les archives d'un espace ne contiennent aucune empreinte de mot de passe, et l'outil signe chaque archive. La page
  **Hébergement** ne restaure que les archives de cette installation, intactes.
- WhiteNoise sert les fichiers statiques, avec un cache navigateur.
- L'outil envoie les pages compressées.
- L'outil envoie les en-têtes `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` et
  `Referrer-Policy: same-origin`.
- Chaque page a une politique de sécurité des contenus (en-tête `Content-Security-Policy`). Le navigateur n'exécute
  que les scripts et les styles de l'outil. Un script ou un style venu d'ailleurs ne s'exécute pas, même si quelqu'un
  le glisse dans un texte. La page ne charge rien depuis un autre site, et aucun autre site ne peut l'afficher dans un
  cadre. Les preuves et le logo gardent leur propre politique, plus stricte.
- Une session expire au bout de 12 heures.
- L'outil sert les preuves seulement après avoir contrôlé les droits. Il n'y a jamais d'accès direct.
- Après 5 échecs de connexion pour un même identifiant depuis une même adresse, l'outil refuse la connexion pendant
  15 minutes. Il fait de même après 50 échecs depuis une même adresse (tous identifiants confondus), et après 20 échecs
  sur un même compte depuis toutes les adresses (la même personne dans tous les espaces ; un identifiant inconnu est
  compté de la même façon, pour que le message ne dise pas si le compte existe). Le message est le même pour chaque
  limite. La limite vaut pour la page de connexion de l'outil et pour le mode expert (`/admin/`). Elle ne ferme jamais
  une session déjà ouverte et n'arrête pas les jetons des assistants IA (MCP), qui n'utilisent pas le mot de passe.
  Contrepartie connue et acceptée : quelqu'un qui connaît l'identifiant d'une personne peut bloquer exprès sa
  connexion par mot de passe pendant 15 minutes. Le journal du serveur a une ligne à chaque blocage.
- Dans **Mon compte**, après 5 mots de passe actuels faux, l'outil ne vérifie plus le mot de passe actuel pendant
  15 minutes, même le bon, et le dit. La session reste ouverte. Ce compte est par personne, distinct de la connexion.
  Tous les processus du serveur et tous les exemplaires de l'application partagent ces comptes, qui restent après un
  redémarrage ou un redéploiement : l'outil les garde dans la base de données (registre commun des comptes). Des échecs
  arrivés au même instant peuvent compter pour un. Rien à régler.
- L'outil lit l'adresse du visiteur dans `X-Forwarded-For` seulement quand `DJANGO_HTTPS=1`. Caddy ou l'autre proxy
  HTTPS doit ajouter cet en-tête.

En HTTPS, `python manage.py check --deploy` ne signale aucun avertissement.

Si un écran ne fonctionne plus après une mise à jour (un bouton ne fait rien, une page n'a plus de couleurs), la
politique de sécurité des contenus peut en être la cause. Pour le savoir :

1. Dans le fichier `.env`, mettez `CONTENT_SECURITY_POLICY_MODE=report-only`.
2. Redémarrez l'outil : `docker compose up -d`.
3. Rouvrez l'écran. S'il fonctionne maintenant, ouvrez la console du navigateur (F12) : chaque ligne qui commence par
   `[Report Only]` nomme ce que la politique bloquerait. Envoyez ces lignes avec la version de l'outil.
4. Quand une version corrigée est installée, retirez la ligne ou mettez `CONTENT_SECURITY_POLICY_MODE=enforce`, puis
   redémarrez.

Avec `report-only`, la protection est coupée : ne gardez cette valeur que le temps de la vérification.

## Assistants IA (MCP) : rien à faire

Une personne peut brancher son propre assistant IA sur l'outil, par le Model Context Protocol (MCP). L'assistant lit
et modifie alors les données avec les droits de cette personne. Le serveur MCP fait partie de l'outil, à l'adresse
`/mcp/` de chaque espace (`/espace/<code>/mcp/` pour un autre espace). Il tourne dans le même conteneur, sur le même
port, derrière le même HTTPS : aucun service, aucun port, aucune variable, rien à installer. Il reste éteint tant
qu'un administrateur ne l'a pas allumé dans **Administration › Paramètres › Assistants**. Seule condition : le proxy
transmet l'en-tête `Authorization` à l'outil (Caddy, profil `https`, et Clever Cloud le font sans réglage). Les jetons
des assistants ne sont jamais dans les sauvegardes. Le journal de l'outil montre les jetons refusés
(`serveur_mcp: MCP: token refused`). Détails : `assistants_mcp.md`, section 7.

## Connexion avec le compte d'entreprise

Chacun peut se connecter avec son compte d'entreprise (connexion unique, OpenID Connect). Elle est éteinte par
défaut. Un gestionnaire des espaces la règle dans **Administration › Paramètres › Connexion d'entreprise**. Ce que
fait l'IT :

| Élément | Valeur |
|---|---|
| Réseau | Autorisez les connexions HTTPS sortantes (TCP 443) du serveur vers le fournisseur d'identité. Rien n'entre. |
| Adresse | Réglez `PUBLIC_URL` dans `.env` : l'outil en tire l'adresse de retour (redirect URI). |
| Secours | Si aucun gestionnaire des espaces ne peut se connecter, réglez `COMPANY_SIGN_IN=off` dans `.env`, puis lancez `docker compose up -d`. Chacun peut de nouveau utiliser son mot de passe. |

Détails : [Se connecter avec le compte d'entreprise](/docs/single-sign-on/).

## Ranger les fichiers dans S3

N'utilisez cette option que sur une plateforme qui relance l'application à neuf à chaque déploiement et ne garde pas
le dossier `/data` (la base de données tourne ailleurs et est gardée). Sans elle, les preuves, le logo, les fichiers
d'un import en cours et les gros exports seraient perdus à chaque déploiement. Avec elle, l'outil range ces fichiers
dans un compartiment (bucket) d'un stockage objet compatible S3 au lieu de `/data/files`. Elle est éteinte par défaut
et n'existe pas dans la version tout-en-un.

| Variable | Valeur |
|---|---|
| `FILES_S3_BUCKET` | Nom du compartiment. La régler allume l'option. |
| `FILES_S3_ENDPOINT` | Adresse du service, par exemple `https://s3.eu-west-3.amazonaws.com` ou `https://minio.exemple.interne:9000`. `http://` seulement pour une adresse du réseau interne. |
| `FILES_S3_REGION` | Région du compartiment (`us-east-1` si vide). |
| `FILES_S3_PREFIX` | Dossier de l'outil dans le compartiment, par exemple `probant` (facultatif). |
| `FILES_S3_ACCESS_KEY_ID`, `FILES_S3_SECRET_ACCESS_KEY` | Clé d'accès de l'outil. Gardez le secret dans votre coffre à secrets, comme `DJANGO_SECRET_KEY`. |
| `FILES_S3_ADDRESSING_STYLE` | `auto` (par défaut), `path` ou `virtual`. |

Réglez aussi une `DJANGO_SECRET_KEY` fixe : sans elle, l'outil crée une nouvelle clé dans `/data` à chaque déploiement,
et chacun doit se reconnecter.

- **Le compartiment reste privé.** Le navigateur ne reçoit jamais une adresse du compartiment : chaque fichier passe
  par l'outil, avec les mêmes droits que sur disque. Bloquez tout accès public au compartiment.
- **Un compartiment ou un préfixe par installation, jamais partagé.** À son premier usage, l'outil écrit le fichier
  `<préfixe>/.probant-installation` avec l'identifiant de l'installation. Si ce fichier nomme une autre installation
  (par exemple une copie de recette lancée avec les mêmes variables), l'outil ne démarre pas et dit pourquoi : il ne
  lit, n'écrit et n'efface jamais les fichiers d'une autre installation. Une copie de la base (recette, formation) a
  besoin de son propre préfixe.
- **Droits minimum** de la clé d'accès, sur `<préfixe>/*` de ce seul compartiment : `s3:GetObject`, `s3:PutObject`,
  `s3:DeleteObject`, `s3:AbortMultipartUpload` et `s3:ListBucket` (limité au préfixe). Rien d'autre. `s3:ListBucket`
  est nécessaire : sans lui, le service répond « accès refusé » au lieu de « introuvable » pour un fichier qui n'existe
  pas encore, et chaque dépôt échoue.
- **Écritures conditionnelles :** l'outil n'écrase jamais un fichier. Il demande au service de refuser un nom déjà pris
  (`If-None-Match`). Si le service ne le connaît pas (il répond « non implémenté »), l'outil contrôle le nom juste avant
  le dépôt et écrit une ligne au journal ; deux fichiers du même nom ajoutés au même instant sur deux exemplaires de
  l'application pourraient alors n'en garder qu'un.
- **Rangement :** `<préfixe>/principal/` pour l'espace principal, `<préfixe>/<code>/` pour chaque autre espace, avec
  les mêmes dossiers que `/data/files` (`evidence/…`, `settings/logo/`, `pending-imports/`, `exports/`).
- **Les sauvegardes vont aussi dans le compartiment**, sous `<préfixe>/backups/` (mêmes noms et mêmes dossiers que
  `/data/backups` : les archives de chaque espace, `shared/` pour le registre des comptes, et les petits fichiers d'état
  ci-dessous). Le format des archives et leur signature ne changent pas : une sauvegarde lit les preuves et le logo dans
  le compartiment, une restauration les y réécrit. Une sauvegarde faite sur disque se restaure dans le compartiment, et
  l'inverse. L'outil fait chaque archive dans `/data/backups`, la dépose dans le compartiment, et l'en recopie quand il
  en a besoin (téléchargement, restauration, copie externe) : le compartiment fait foi pour la liste et la rotation.
- **Des fichiers déjà sur disque ?** Avant le premier démarrage avec l'option, copiez le contenu de `/data/files` dans
  `<préfixe>/principal/` (et `spaces-data/<code>/files` dans `<préfixe>/<code>/`) avec votre outil S3, en gardant les
  dossiers. En cas d'oubli, l'outil ne déplace rien : le résumé du démarrage affiche une ligne `WARNING` avec le nombre
  de fichiers, et **Administration › Paramètres › Santé** les montre comme un point à regarder. L'outil démarre quand
  même, pour que vous puissiez les copier.
- **Si le service ne répond pas**, la personne voit une page claire (erreur 503) et rien n'est enregistré, même en
  partie. Le journal donne la cause, jamais le secret. Une sauvegarde faite à ce moment échoue et ne garde rien. Une
  restauration qui perd le compartiment après le remplacement de la base revient à l'état d'avant ; si le compartiment
  ne répond plus qu'à la toute fin, la restauration est gardée (elle est terminée) et le journal dit que sa ligne
  d'historique ou sa marque n'a pas pu être écrite.
- **Aussi dans le compartiment, pour survivre à un déploiement :** la marque d'une restauration en cours,
  l'historique des restaurations (`restores.jsonl`), les résultats du contrôle de la nuit et l'échec de la dernière
  sauvegarde automatique.
- **Ce qui reste dans `/data` :** les signes de vie des tâches de fond (réécrits à chaque démarrage : leur perte est sans effet) et les
  fichiers temporaires.
- **Une restauration interrompue par un déploiement :** l'outil la termine depuis son archive du compartiment, avec au
  moins les contrôles de la restauration qu'il termine (la signature de l'archive est toujours exigée avec le
  compartiment) ; d'ici là, `/sante/` la signale. La marque d'une restauration en cours est signée avec la clé secrète :
  une marque non signée n'est jamais utilisée, et le résumé du démarrage et `/sante/` la signalent. Pendant qu'un
  exemplaire de l'application restaure, il renouvelle chaque minute un signe de vie dans cette marque : un autre
  exemplaire qui démarre ne restaure pas une seconde fois, et ne termine la restauration qu'après 5 minutes sans signe
  de vie. Si le compartiment ne se lit pas au démarrage, l'outil ne devine pas : le résumé a une ligne `WARNING` et
  `/sante/` répond 503 tant qu'il ne peut pas le lire. Une restauration terminée n'est jamais refaite. Exception : la
  restauration d'une sauvegarde d'une autre installation, dont le fichier reste sur le disque de l'exemplaire qui l'a
  reçu : le démarrage suivant la signale, et un gestionnaire des espaces dépose de nouveau le fichier.
- **La ligne de commande utilise le compartiment :** `python manage.py backup --list` liste les archives du
  compartiment ; `python manage.py restore <nom de l'archive> --yes` l'y prend par son nom (`--shared` pour une archive
  du registre des comptes, `SPACE=<code>` pour un autre espace).
- **Copie externe :** elle fonctionne toujours et copie les archives du compartiment vers sa propre destination (un
  autre compartiment, ou SFTP). Chaque archive est recopiée du compartiment une fois, au moment de l'envoyer. Choisissez
  une destination hors de ce compartiment, pour qu'un seul incident n'emporte pas les deux.
- **`/sante/`** répond 503 quand le compartiment ne répond pas, pour que votre supervision le voie. **Paramètres ›
  Santé** dit où sont les fichiers et les sauvegardes (compartiment et préfixe, jamais la clé).

L'outil n'a pas été essayé avec tous les services compatibles S3. Il utilise l'API S3 standard (Signature Version 4),
le même client que la copie externe des sauvegardes.

## Installer sur une plateforme où l'application est jetable

Certaines plateformes relancent l'application à neuf à chaque déploiement, peuvent en faire tourner plusieurs
exemplaires en même temps et ne gardent rien sur le disque de l'application. Probant y tourne avec ces réglages :

| Élément | Quoi faire |
|---|---|
| Base de données | Une base PostgreSQL de la plateforme, gardée et sauvegardée par elle : `DATABASE_URL=postgres://…`. Jamais SQLite (son fichier serait perdu à chaque déploiement). |
| Clé secrète | Une `DJANGO_SECRET_KEY` fixe, gardée dans votre coffre à secrets, la même pour chaque exemplaire. Sans elle, chacun doit se reconnecter après chaque déploiement, et les sauvegardes faites avant ne se restaurent plus depuis l'outil. |
| Fichiers et sauvegardes | Les variables `FILES_S3_*` (section ci-dessus), avec un compartiment ou un préfixe pour cette seule installation. Plus rien d'utile ne reste alors dans `/data`. |
| Démarrage | Chaque démarrage lance la préparation de l'outil (`python manage.py startup`) : sauvegarde avant une mise à jour, migrations, fin d'une restauration interrompue. |
| Supervision | Branchez la supervision de la plateforme sur `/sante/` : elle répond 503 quand la base ou le compartiment ne répond pas, sans aucun secret dans la réponse. |

Plusieurs exemplaires de l'application en même temps :

- **Sûr :** chaque relance part une fois (la journée est réservée dans la base) ; chaque import en arrière-plan et
  chaque gros export est pris par un seul exemplaire ; la copie externe des sauvegardes tourne sur un exemplaire à la
  fois ; un fichier déposé sur un exemplaire s'ouvre, s'importe ou se télécharge sur n'importe quel autre.
- **Moins précis :** chaque exemplaire qui fait tourner le planificateur peut faire sa propre sauvegarde automatique au
  même moment (deux archives au lieu d'une ; la rotation garde le nombre réglé). Le compte des connexions manquées est
  partagé, mais des échecs arrivés au même instant peuvent compter pour un. Faites tourner le planificateur
  (`python manage.py backup --schedule`) sur un seul exemplaire si la plateforme le permet.
- **Ne déployez pas pendant une restauration.** Si cela arrive, l'outil la termine une fois que l'exemplaire qui
  restaurait n'a donné aucun signe de vie pendant 5 minutes (voir plus haut).
