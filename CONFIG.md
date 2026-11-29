# What is configured where – nyatiiris.com

Every value specific to Nyati IRIS lives in one of the places below. When the software is updated, these files
come in the update zip **already filled in** with the values in use; check this list before pushing an update made
elsewhere, so nothing is overwritten with blanks.

## A. Files in this repository

| File | What it holds | Who changes it | Now set to |
|---|---|---|---|
| `docs/assets/js/firebase-config.js` | The Firebase project the website talks to (public web keys) | Website administrator, once | project `nyati-iris` |
| `docs/assets/js/defaults.js` | **Starting** values: Society name, registration, address, phone, email, bank, committee, opening date, charge categories, MMC template, billing rules | Website administrator | name, Regd. No. PNA/PNA/4/HSG (TC)/12415/2012-13 dt. 11th Sep 2012, S.No.3/3, Mohommadwadi, Hadapsar, Pune – 411060, +91 8605396050, iris.nyati.society@gmail.com, opening date 30 Nov 2026; bank, committee and rates still empty |
| `docs/data/dues.json` | The 114 flats and owners' names used **once** by *Import opening balances* | Website administrator, before the import | from the buildings' name boards (28 Nov 2026) |
| `docs/CNAME` | The website's domain for GitHub Pages | never | `nyatiiris.com` |
| `docs/assets/img/seal.svg` | The Society's emblem (header, browser tab, home page) | when the real seal is available | placeholder iris emblem |
| `docs/data/notices.json` | Notices shown before Firebase is connected (afterwards: Website → Notices) | rarely | empty |
| `docs/data/index2.json`, `docs/data/plan-areas.json` | Carpet areas read from Index II / approved plans, used by *Fill carpet areas* | if those documents are read | empty |
| `firestore.rules` | Who may read and write what. **Not a setting:** paste into Firebase → Firestore → Rules → Publish whenever the CHANGELOG says so | with updates | — |

`defaults.js` and `dues.json` are used only until the committee saves its own values on the website. After the first
save, **the website's settings win**: change the Society's details in *Accounts → Settings → Society and bank details*
and *Website → Committee and contact*, charges in *Settings → Charge categories*, and so on. Keep `defaults.js` in
step anyway, so that a fresh start (or the test copy) begins with the right values.

## B. Outside the repository

| Where | What | Set to |
|---|---|---|
| GoDaddy → nyatiiris.com → DNS | 4 A records (GitHub Pages), `www` CNAME, GitHub verification TXT | SETUP.md Part 4 |
| GitHub → repository → Settings → Pages | Source `main` / `docs`, custom domain, Enforce HTTPS | `nyatiiris.com` |
| GitHub → repository → Settings → Secrets → Actions | `FIREBASE_SERVICE_ACCOUNT` (monthly bills). **Secret: never in the repository** | SETUP.md Part 10 |
| Firebase console (`nyati-iris`) | Owners (chanchaljsakarde@gmail.com, iris.nyati.society@gmail.com), Google sign-in, authorised domains, support email, Firestore in asia-south1, published rules | SETUP.md Part 6 |
| Firestore → `admins/{uid}` | Website administrator record (`kind: webadmin`) | SETUP.md Part 7 |
| Apps Script *Nyati IRIS records* (iris.nyati.society@gmail.com) → Script properties | `FIREBASE_API_KEY`, `FIREBASE_PROJECT_ID`, optional `ROOT_FOLDER`, `SITE_ADDRESS`, `MEMBER_EMAILS` (unset = member emails held), `HOLD_COPY_TO` | `tools/drive-upload/README.md` |
| Website → Accounts → Expenses → Set-up | The Drive script's web app address | after the script is deployed |
| Website → Accounts → Website → Look of the website | Colour theme (Iris by default) and the message banner | committee / Website administrator |
| Website → Accounts → Settings | Society and bank details, charge categories, interest, full backup schedule, member agreement text | committee / Website administrator |

## Never in the repository

The Firebase service-account JSON, any Tally export, settings files downloaded from the website (they hold bank and
rate details), member documents, and any password.
