---
title: "Change the settings (.env file)"
description: "The settings are in the .env file. The .env.example file explains each line. To apply a change, run docker compose up -d. A setting with no value keeps its…"
order: 4
group: "Run"
source: "docs/installation.md"
---

The settings are in the `.env` file. The `.env.example` file explains each line. To apply a change, run
`docker compose up -d`. A setting with no value keeps its default value.

The tool still accepts the former French names of the settings (`DOMAINE`, `PORT_HTTP`, `SMTP_HOTE`…). They can be in
older `.env` files. Use the names in the table that follows.

This table shows each setting, its default value, and what it does:

| Setting | Default | Purpose |
|---|---|---|
| `DOMAIN` | IP address of the server (set by the installer) | The domain name or address that people use to open the tool. Separate several values with commas. The tool refuses any other address (error 400). |
| `DJANGO_HTTPS` | `0` | Set to `1` behind Caddy or another HTTPS proxy. This turns on secure cookies, redirection to HTTPS, and HSTS. |
| `HTTP_PORT` | `8000` | The port of the tool. To expose it only to the proxy, write `127.0.0.1:8000`. |
| `COMPOSE_PROFILES` | Empty | `https` adds Caddy. `postgres` adds PostgreSQL. For both, write `https,postgres`. |
| `DATABASE_URL` | Empty (SQLite) | The address of the PostgreSQL database. See section 8. |
| `DJANGO_SECRET_KEY` | Generated | The key that encrypts the sessions, signs the backups, and encrypts the secrets saved in the tool (password of the email server, secrets of the external copy, client secret of company sign-in). If it is empty, the tool creates it on first startup in `/data/.secret_key`. If you change it, the tool no longer accepts the backups made before in **Administration › Settings › Hosting**: restore them from the command line with `--unsigned`. The secrets saved in the tool must then be entered again. |
| `DJANGO_HSTS_SECONDS`, `DJANGO_HSTS_SUBDOMAINS`, `DJANGO_HSTS_PRELOAD` | 1 year, `1`, `0` | The HSTS settings. They apply when `DJANGO_HTTPS=1`. |
| `CONTENT_SECURITY_POLICY_MODE` | `enforce` | The content security policy of the pages. `enforce` blocks what the policy does not allow. `report-only` blocks nothing: the browser only reports, in its console, what it would block. See “Security, already active” below. |
| `SMTP_…` | Empty | Emails. When `SMTP_HOST` is set, these settings take priority over the email settings entered in the tool. See section 7. |
| `DEFAULT_LANGUAGE` | `en` | The language of a new installation (interface and contents): one of the seven languages of the interface (`en`, `fr`, `es`, `de`, `it`, `nl`, `pt`). The tool reads it only when it creates the database. Afterwards, change it in **Administration › Settings › Languages**. For a French installation, set `fr` before the first start. |
| `GUIDED_TOUR` | `on` | `off` removes the short guided tour that people see at their first sign-in. The tour only changes the display. |
| `TIME_ZONE` | `Europe/Brussels` | The time zone of the installation, as a name from the IANA list, for example `Europe/Paris` or `America/New_York`. The times of the automatic reminders, of the automatic backup and of the nightly data check, "today", and the dates in the exports and in the log use this time zone. **Administration › Settings › Hosting** shows it next to the server time. If the name is unknown, the tool does not start and the log shows the error. |
| `MAX_EVIDENCE_SIZE_MB`, `MAX_IMPORT_SIZE_MB` | `5`, `10` | The maximum size, in MB, of an evidence file and of an import file. |
| `MAX_BACKUP_UPLOAD_MB` | `2048` | The maximum size, in MB, of a backup that an administrator uploads in the tool (**Hosting** › **Restore**). The tool refuses every other request larger than the larger of `MAX_EVIDENCE_SIZE_MB` and `MAX_IMPORT_SIZE_MB` (plus 1 MB) before it receives it. With the HTTPS proxy, `CADDY_MAX_SIZE` (50 MB by default) also applies: increase it to upload a larger backup. |
| `MAX_XLSX_UNCOMPRESSED_MB` | 20 × `MAX_IMPORT_SIZE_MB` | The maximum size, in MB, of an Excel file once uncompressed. The tool refuses a larger file before it opens it. A cell text longer than 32,767 characters (the limit of Excel) is also refused. The same limits apply to the import commands that you run on the server (`import_kpi`, `import_organisations`, `import_valeurs`): to import a larger file with a command, increase `MAX_XLSX_UNCOMPRESSED_MB` for that run. |
| `BACKGROUND_IMPORT_ROWS` | `5000` | A value import (**Import / Export › Import values**) with more rows than this number runs in the background. The person sees a progress bar, and can leave the page and come back. The `run_imports --schedule` process runs these imports. The image starts it automatically, so you install nothing. `0` means never: every import runs within the page, which can last 120 s at most. |
| `DISK_ALERT_MB` | `100` | When the free space on the data disk is below this value, in MB, `/sante/` answers `503` (“disk almost full”). |
| `BACKUP_AUTO`, `BACKUP_TIME`, `BACKUPS_KEEP` | `1`, `02:30`, `14` | Starting values only. After that, you set these values in the tool, in **Administration › Settings › Hosting**: automatic backup on or off, frequency (6 h, 12 h, day, week), time, and number of backups kept. |
| `DATA_CHECK_TIME` | `03:30` | The time of the nightly data check and clean-up. The check reads the database and changes nothing. The clean-up erases the expired sessions and the deleted items older than the trash delay. See section 9. |
| `GUNICORN_WORKERS`, `GUNICORN_THREADS` | 1 worker per processor (2 to 4), `4` | Server capacity. A worker uses 1 processor at a time and about 170 MB of memory. The default suits a server with 2 to 4 processors. See “Capacity” in section 8. |
| `GUNICORN_TIMEOUT`, `GUNICORN_KEEPALIVE` | `120`, `75` | The longest time for a request, in seconds, and the time that an idle connection stays open. Keep `GUNICORN_KEEPALIVE` above the idle timeout of the proxy in front of the tool. The Caddy provided closes idle connections after 60 s. If the value is lower, a save can sometimes fail with error 502. |
| `DJANGO_LOG_LEVEL` | `INFO` | The level of detail of the log (`INFO`, `WARNING`, `ERROR`). |
| `IMAGE` | Empty (image built on the server) | The published image to use, for example `ghcr.io/probant-reporting/probant:latest`. |
| `HTTPS_CERTIFICATE` | Empty (automatic certificate) | `files`: Caddy serves the certificate of your company, from `certificates/https/`, and never contacts Let's Encrypt. `./install.sh --cert --key` sets it. See “Company network” in section 2. |
| `PUBLIC_URL` | Empty | The address of the tool, for example `https://reporting.example.com`, in the emails (reminders, email alerts) and in the redirect URI of company sign-in. Empty: the emails use the first value of `DOMAIN`, and company sign-in uses the address of the page. |
| `COMPANY_SIGN_IN`, `COMPANY_SIGN_IN_TIMEOUT` | `on`, `5` | `off` turns company sign-in off for the whole installation, whatever the space managers set: the button disappears and everyone can use their password. The timeout is the longest wait, in seconds, for each call to the identity provider. See “Sign-in with a company account” below. |
| `EXTRA_CA_CERTS` | `/etc/probant/ca` in the image | Without Docker only: the file or the folder of the certificate authorities of your company, for the outgoing connections. Separate several with `:`. With Docker, put the files in `certificates/ca/` (`./install.sh --ca-cert`). See “Company network” in section 2. |

## Security, already active

With no particular setting, the tool applies these protections:

- Debug mode is turned off.
- The server is gunicorn. It runs without root rights (user 1000).
- The code of the tool in the image (`/app`) belongs to root: the tool can read it but cannot change it. The tool
  writes only in the data folder (`/data`). Files and folders there are readable by the tool only (`0600` and
  `0700`).
- The archives of a space contain no password hashes, and the tool signs each archive. The page **Hosting** restores
  only the archives of this installation, unchanged.
- WhiteNoise serves the static files, with browser caching.
- The tool sends the pages compressed.
- The tool sends the headers `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and
  `Referrer-Policy: same-origin`.
- Each page has a content security policy (`Content-Security-Policy` header). The browser runs only the scripts and
  the styles of the tool. A script or a style that comes from elsewhere does not run, even if someone puts it in a
  text. The page loads nothing from another site, and no other site can show it in a frame. The evidence files and the
  logo keep their own, stricter policy.
- A session expires after 12 hours.
- The tool serves the evidence files only after it checks the permissions. There is never direct access to them.
- After 5 failed sign-ins for the same identifier from the same address, the tool refuses sign-in for 15 minutes.
  It does the same after 50 failed sign-ins from the same address (all identifiers), and after 20 failed sign-ins on
  the same account from all addresses (the same person in every space; an unknown identifier is counted the same way,
  so the message does not tell whether the account exists). The message is the same for each limit. The limit applies
  to the sign-in page of the tool and to expert mode (`/admin/`). It never closes a session that is already open, and
  it does not stop the tokens of AI assistants (MCP), which do not use the password. Known and accepted drawback:
  somebody who knows the identifier of a person can block the password sign-in of this person on purpose for
  15 minutes. The server log has a line for each blocking.
- In **My account**, after 5 wrong current passwords, the tool does not check the current password for 15 minutes,
  even the right one, and says so. The session stays open. This count is per person, separate from the sign-in.
  All the server processes and all the copies of the application share these counts, and they stay after a restart
  or a redeploy: the tool keeps them in the database (shared account registry). Failures that arrive at the same
  instant can count as one. There is nothing to set up.
- The tool reads the address of the visitor from `X-Forwarded-For` only when `DJANGO_HTTPS=1`. Caddy or the other
  HTTPS proxy must add this header.

Over HTTPS, `python manage.py check --deploy` reports no warning.

If a screen does not work after an update (a button does nothing, a page has no colors), the content security policy
can be the cause. To find out:

1. In the `.env` file, set `CONTENT_SECURITY_POLICY_MODE=report-only`.
2. Restart the tool: `docker compose up -d`.
3. Open the screen again. If it works now, open the console of the browser (F12): each line that starts with
   `[Report Only]` names what the policy would block. Send these lines with the version of the tool.
4. When a corrected version is installed, remove the line or set `CONTENT_SECURITY_POLICY_MODE=enforce`, and restart.

With `report-only`, the protection is off: keep this value only for the time of the check.

## AI assistants (MCP): nothing to do

A person can connect their own AI assistant to the tool, with the Model Context Protocol (MCP). The assistant then
reads and changes data with the rights of this person. The MCP server is part of the tool, at the address `/mcp/` of each
space (`/espace/<code>/mcp/` for another space). It runs in the same container, on the same port, behind the same
HTTPS: there is no service, no port, no variable and nothing to install. It stays off until an administrator turns it
on in **Administration › Settings › Assistants**. The only condition is that the reverse proxy passes the
`Authorization` header to the tool: Caddy (the `https` profile) and Clever Cloud do it without any setting. Assistant
tokens are never in the backups. The log of the tool shows the refused tokens (`serveur_mcp: MCP: token refused`).
Details: `docs/mcp.md`, section 7.

## Sign-in with a company account

People can sign in with their company account (single sign-on, OpenID Connect). It is off by default. A space
manager sets it up in **Administration › Settings › Company sign-in**. What IT does:

| Item | Value |
|---|---|
| Network | Allow outgoing HTTPS (TCP 443) from the server to the identity provider. Nothing comes in. |
| Address | Set `PUBLIC_URL` in `.env`: the tool builds the redirect URI from it. |
| Rescue | If no space manager can sign in, set `COMPANY_SIGN_IN=off` in `.env`, then run `docker compose up -d`. Everyone can use their password again. |

Details: [Sign in with a company account](/docs/single-sign-on/).

## Store the files in S3

Use this option only on a platform that starts the application from scratch at each deploy and does not keep the
`/data` folder (the database runs elsewhere and is kept). Without it, the evidence files, the logo, the files of an
import in progress, and the large exports would be lost at each deploy. With it, the tool keeps these files in a
bucket of an S3-compatible object storage instead of `/data/files`. It is off by default, and it does not exist in the
all-in-one version.

| Variable | Value |
|---|---|
| `FILES_S3_BUCKET` | Name of the bucket. Setting it turns the option on. |
| `FILES_S3_ENDPOINT` | Address of the service, for example `https://s3.eu-west-3.amazonaws.com` or `https://minio.example.internal:9000`. `http://` only for an address of the internal network. |
| `FILES_S3_REGION` | Region of the bucket (`us-east-1` if empty). |
| `FILES_S3_PREFIX` | Folder of the tool in the bucket, for example `probant` (optional). |
| `FILES_S3_ACCESS_KEY_ID`, `FILES_S3_SECRET_ACCESS_KEY` | Access key of the tool. Keep the secret in your secret store, like `DJANGO_SECRET_KEY`. |
| `FILES_S3_ADDRESSING_STYLE` | `auto` (default), `path` or `virtual`. |

Also set a fixed `DJANGO_SECRET_KEY`: without it, the tool makes a new key in `/data` at each deploy, and everyone
signs in again.

- **The bucket stays private.** The browser never receives an address of the bucket: every file goes through the tool,
  with the same permissions as on disk. Block all public access to the bucket.
- **One bucket or one prefix per installation, never shared.** At its first use, the tool writes the file
  `<prefix>/.probant-installation` with the identifier of the installation. If this file names another installation
  (for example a test copy started with the same variables), the tool does not start and says why: it never reads,
  writes or deletes the files of another installation. A copy of the database (test, training) needs its own prefix.
- **Minimum rights** for the access key, on `<prefix>/*` of this bucket only: `s3:GetObject`, `s3:PutObject`,
  `s3:DeleteObject`, `s3:AbortMultipartUpload`, and `s3:ListBucket` (limited to the prefix). Nothing else.
  `s3:ListBucket` is needed: without it, the service answers “access refused” instead of “not found” for a file that
  does not exist yet, and every upload fails.
- **Conditional writes:** the tool never overwrites a file. It asks the service to refuse a name already taken
  (`If-None-Match`). If the service does not support it (it answers “not implemented”), the tool checks the name just
  before the upload and writes a line in the log; two files with the same name added at the same instant on two copies
  of the application could then keep only one.
- **Layout:** `<prefix>/principal/` for the main space, `<prefix>/<code>/` for each other space, with the same folders
  as `/data/files` (`evidence/…`, `settings/logo/`, `pending-imports/`, `exports/`).
- **Backups go to the bucket too**, under `<prefix>/backups/` (same names and folders as `/data/backups`: the
  archives of each space, `shared/` for the account registry, and the small state files listed below). The archive
  format and its signature do not change: a backup reads the evidence files and the logo from the bucket, and a
  restore writes them back. A backup made on disk restores into the bucket, and the reverse. The tool makes each
  archive in `/data/backups`, puts it in the bucket, and copies it back from the bucket when it needs it (download,
  restore, external copy): the bucket is the reference for the list and the rotation.
- **Already have files on disk?** Before the first start with the option, copy the content of `/data/files` to
  `<prefix>/principal/` (and `spaces-data/<code>/files` to `<prefix>/<code>/`) with your S3 tool, keeping the
  folders. If you forget, the tool does not move anything: the start-up summary shows a `WARNING` line with the
  number of files, and **Administration › Settings › Health** shows them as a point to look at. The tool starts all
  the same, so that you can copy them.
- **If the service does not answer**, the person sees a clear page (error 503) and nothing is saved, not even in part.
  The log gives the cause, never the secret. A backup made at that time fails and keeps nothing. A restore that
  loses the bucket after the database was replaced goes back to the state before it; if the bucket is lost only at
  the very end, the restore is kept (it is finished) and the log says that its history line or its marker could not
  be written.
- **Also in the bucket, so that they survive a deploy:** the mark of a restore in progress, the history of the
  restores (`restores.jsonl`), the results of the night data check, and the failure of the last automatic backup.
- **What stays in `/data`:** the signs of life of the background tasks (written again at each start: losing them has no effect), and temporary files.
- **A restore interrupted by a deploy:** the tool finishes it from its archive in the bucket, with at least the checks
  of the restore it finishes (the signature of the archive is always required with the bucket); until then, `/sante/`
  reports it. The mark of a restore in progress is signed with the secret key: a mark that is not signed is never
  used, and the start-up summary and `/sante/` report it. While a copy of the application restores, it renews a sign
  of life in this mark every minute: another copy that starts does not restore again, and finishes the restore only
  when there has been no sign of life for 5 minutes. If the bucket cannot be read at start-up, the tool does not
  guess: the summary has a `WARNING` line and `/sante/` answers 503 until it can read it. A finished restore is never
  done again. Exception: the restore of a backup from another installation, whose file stays on the disk of the copy
  that received it: the next start reports it, and a space manager adds the file again.
- **The command line uses the bucket:** `python manage.py backup --list` lists the archives of the bucket;
  `python manage.py restore <name of the archive> --yes` takes it from the bucket by its name (`--shared` for an
  archive of the account registry, `SPACE=<code>` for another space).
- **External copy:** it still works, and copies the archives from the bucket to its own destination (another bucket,
  or SFTP). Each archive is copied back from the bucket once, when it is sent. Choose a destination outside this
  bucket, so that one incident does not take both.
- **`/sante/`** answers 503 when the bucket does not answer, so that your monitoring sees it. **Settings › Health**
  shows where the files and the backups are (bucket and prefix, never the key).

The tool has not been tried against every S3-compatible service. It uses the standard S3 API (Signature Version 4),
the same client as the external copy of the backups.

## Install on a platform where the application is disposable

Some platforms start the application from scratch at each deploy, can run several copies of it at the same time, and
keep nothing on the disk of the application. Probant runs there with these settings:

| Item | What to do |
|---|---|
| Database | A PostgreSQL database of the platform, kept and backed up by it: `DATABASE_URL=postgres://…`. Never SQLite (its file would be lost at each deploy). |
| Secret key | A fixed `DJANGO_SECRET_KEY`, kept in your secret store and the same for every copy. Without it, everyone signs in again after each deploy, and the backups made before can no longer be restored from the tool. |
| Files and backups | The `FILES_S3_*` variables (section above), with one bucket or one prefix for this installation only. Nothing useful then stays in `/data`. |
| Start | Each start runs the preparation of the tool (`python manage.py startup`): backup before an update, migrations, end of an interrupted restore. |
| Monitoring | Point the monitoring of the platform at `/sante/`: it answers 503 when the database or the bucket does not answer, with no secret in the answer. |

Several copies of the application at the same time:

- **Safe:** each reminder is sent once (the day is reserved in the database); each background import and each large
  export is taken by one copy only; the external copy of the backups runs on one copy at a time; a file added on one
  copy can be opened, imported or downloaded on any other.
- **Less precise:** each copy that runs the scheduler can make its own automatic backup at the same time (two archives
  instead of one; the rotation keeps the number set). The count of failed sign-ins is shared, but failures that arrive
  at the same instant can count as one. Run the scheduler (`python manage.py backup --schedule`) on one copy if the
  platform allows it.
- **Do not deploy during a restore.** If it happens, the tool finishes it once the copy that restored gives no sign
  of life for 5 minutes (see above).
