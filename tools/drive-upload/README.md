# Records in the Society's Google Drive

Expense bills (photos, scans), monthly reports, every flat's documents and backup, correspondence, the library and
**full backups of the whole database** are kept in the Society's own Google account, **iris.nyati.society@gmail.com**, in a
private folder:

```
Nyati IRIS Society Records/
  Expenses/
    FY 2026-27/
      2026-12 December/
        Submitted/   ← new bills, waiting for approval
        Approved/    ← approved bills, named with their voucher number (EXP-2026-27-0007 …)
        Rejected/
  Reports/
    FY 2026-27/
      2026-12 December/   ← monthly reports saved from Expenses → Monthly report
  Units/
    Bellis/  Salvia/
    Yucca/
      Yucca 1101/
        Yucca 1101 unit file backup.json   ← everything about the flat; updated whenever a record of it is saved
        Members and shares/           ← Index II, share certificate, nomination …
        Tenants and agreements/       ← leave and licence agreement, police verification …
        Communication/                ← members' applications, the Society's replies, notices to the flat
        Electricity (MSEB)/           ← electricity bills
        Property tax (PMC)/           ← property tax bills and receipts
        Ownership (sale deeds and Index II)/   ← uploaded by the member
        Occupants/                    ← who lives in the flat, uploaded by the member
        Agreements/                   ← member portal agreements as accepted (PDF), also emailed to the member
        Membership transfer/          ← transfer / transmission documents
        Payments reported/            ← payment proofs sent by members
  Correspondence/
    FY 2026-27/
      Inward/  Outward/               ← letters received and sent, IN-2026-27-0001 / OUT-2026-27-0001 …
  Committee/                          ← undertakings, M-20 bonds, Registrar intimation
  Library/                            ← Acts, Rules, GRs, bye-laws, forms
  Reference documents/
    Interest on arrears/
  Backups/
    Full/                             ← the whole database and sign-in list, one compressed file per backup
    Settings/                         ← website settings files
```

Nothing in the folder is shared or public. People see a file only through the accounts page or the member page, and
only if the database's security rules let them read that record. Only the committee can read a backup back.

A small Google Apps Script, installed once in the Society's account, does this. It takes about 20 minutes.

## Install (once)

Do all of this signed in as **iris.nyati.society@gmail.com** (use an InPrivate / incognito window if you have several accounts).

1. **Give the Society's account access to the database.** Firebase console → the Society's project → ⚙ *Project
   settings* → *Users and permissions*. If the Society's Gmail is *Owner* or *Editor*, nothing to do. If not:
   *Add member* → the Society's Gmail → role **Editor**, and accept the invitation in that mailbox.
2. Open <https://script.google.com> → **New project**. Name it *Nyati IRIS records*.
3. Delete what is in `Code.gs` and paste the whole of [`Code.gs`](Code.gs) from this folder. Save.
4. **Project Settings** (gear icon):
   - tick **Show "appsscript.json" manifest file in editor**, then open `appsscript.json` in the editor and replace it
     with [`appsscript.json`](appsscript.json) from this folder. Save;
   - under **Script Properties** → *Add script property*, add:

     | Property | Value |
     |---|---|
     | `FIREBASE_API_KEY` | the `apiKey` from `docs/assets/js/firebase-config.js` |
     | `FIREBASE_PROJECT_ID` | the `projectId` from the same file |
     | `ROOT_FOLDER` | *(optional)* folder name, default `Nyati IRIS Society Records` |
     | `SITE_ADDRESS` | *(optional)* default `https://nyatiiris.com/` |
     | `MEMBER_EMAILS` | leave **unset** for now. Until it is `on`, no email goes to members or staff: each one (with its attachment, e.g. the accepted agreement PDF) is sent only to the Society's account, marked *[Not sent to member]* and naming who it was meant for. Set it to `on` when the portal opens to everyone. |
     | `HOLD_COPY_TO` | *(optional)* where those held emails go instead of the Society's account itself |

5. In the editor choose the function **setup** and press **Run**. Google asks for permission:
   *Review permissions* → choose the Society's Gmail → *Advanced* → *Go to Nyati IRIS records (unsafe)* → tick
   **Select all** → **Allow**. (The warning appears because the script is the Society's own, not published by Google.
   It needs the account's Drive, to keep the files; email, to send members their agreements and decisions; and the
   database, to check who is asking and to make backups.) The log shows the new folder.
6. Choose the function **setupBackups** and press **Run**. It starts the backup schedule (it looks every hour and backs
   up at the time set on the website) and makes the first backup at once. The log shows
   *First backup made: Full backup … — n documents, m sign-in accounts*.
7. **Deploy** → **New deployment** → type **Web app**:
   - *Execute as*: **Me** (the Society's Gmail)
   - *Who has access*: **Anyone**
   → **Deploy** → copy the **Web app URL** (ends in `/exec`).
   "Anyone" lets the website reach it; the script itself refuses anyone who isn't signed in with permission.
8. On the website: Accounts → **Expenses** → **Set-up** → paste the URL → **Test and connect**. It answers with the
   folder name and the account.
9. Accounts → **Settings → Full backups**: choose how often (default every day at 2 am India time) and how long daily
   copies are kept (default 30 days; the 1st of each month is always kept). A failed backup emails the Society's Gmail.

A free Gmail account can send about 100 emails a day; if the limit is reached, files are still saved and the email can
be sent again the next day.

## Updating the script later

Paste the new `Code.gs` (and `appsscript.json` if the CHANGELOG says so), save, then **Deploy** → **Manage
deployments** → pencil icon → *Version: New version* → **Deploy**. The URL stays the same, so nothing changes on the
website. If the CHANGELOG mentions a new permission, run **setup** once and allow it.

## Disaster recovery

- *Records deleted or wrongly changed:* on the website, Settings → Full backups → *Show the backups…* → choose one from
  before the mistake → *Restore…* → **Only what is missing** or **Everything as it was**, for the parts concerned.
- *The website can't be used:* in this editor run **restoreLatestBackup**: puts back, from the newest backup, every
  document that is missing; nothing that exists is changed.
- *Firebase project lost:* create a new Firebase project (Firestore in asia-south1, Google sign-in on, the website's
  domains authorised), publish `firestore.rules`, put the new project's id and web API key in this script's
  Script properties, add the Society's Gmail as Editor, then run **restoreLatestBackupEverything**: it writes every
  document and recreates the sign-in accounts with the same ids, so members and staff keep their records. Then point the
  website's `firebase-config.js` at the new project and re-create the GitHub secret for the monthly bills.
- *Practise first* in the test copy (TESTING.md): copy a backup file from the real *Backups/Full* folder into the test
  copy's *Backups/Full* and run restoreLatestBackupEverything there: it restores into the TEST project.
- Once a year, download the whole *Nyati IRIS Society Records* folder (Drive → Download, or Google Takeout) and keep it
  offline. Keep the Society Gmail's recovery phone and email up to date, and two committee members aware of them.

## A test copy of this script

See TESTING.md: make a copy of the project, set its Script properties to the test Firebase project,
`ROOT_FOLDER = TEST Nyati IRIS Records`, `SITE_ADDRESS` to the test site and `TEST = yes`. Its emails are marked [TEST]
and it never writes into the real folder.

## If something goes wrong

| Message | Fix |
|---|---|
| *The storage script is not set up* | Step 4: the Script Properties are missing or misspelt. |
| *Your sign-in has expired* (for everyone) | The `FIREBASE_API_KEY` property is wrong, or the key is restricted to websites in Google Cloud console: allow the Identity Toolkit API for it. |
| *This account has no access to the Society's accounts* | The person isn't committee or staff, or their access was removed. |
| *Please accept the staff agreement* | The staff member must sign in to the accounts page and accept the agreement first. |
| *Bill storage isn't connected yet* | Step 8. |
| *You do not have permission to call MailApp…* | Run **setup** again and tick **Select all** on Google's permission screen. |
| Uploads fail after the script was edited | Deploy a **new version** (see *Updating*). |
| *Full backup failed: Database 403* | The Society's Gmail is not an Editor of the Firebase project: step 1. |
| *Cloud Firestore API has not been used in project …* | Same as above: Editor includes the needed permission. |
| No backups for days | Run **setupBackups** again; check Settings → Full backups → *How often* is not *Off*. |

Moving the records folder elsewhere in the Drive is fine (the script remembers it by its ID). Don't delete it, and
don't delete or rename the files inside; the records point to them.
