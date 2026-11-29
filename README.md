# nyatiiris.com – website and society accounts

> **Setting it up: [SETUP.md](SETUP.md)** (GitHub, GoDaddy DNS, Firebase, Google Drive, first day, monthly bills).
> What is configured where: [CONFIG.md](CONFIG.md). How it works: [DOCUMENTATION.md](DOCUMENTATION.md). What changed: [CHANGELOG.md](CHANGELOG.md). Test copy: [TESTING.md](TESTING.md).

Website and maintenance accounting for **Nyati IRIS Co-op. Hsg. Soc. Ltd.**, Mohammadwadi, Hadapsar, Pune — three buildings, **Bellis** (floors 1–7), **Salvia** and **Yucca** (floors 1–11), 114 flats.

- **Website (public):** Home, About, Maintenance dues (names shown, amounts hidden behind the eye button), Notices, Committee, Library, Contact.
- **Members:** register with Google (flat, mobile, email) → the committee approves → the member accepts the portal agreement and sees their own flat's bills, receipts, balance and documents. Owners, family, tenants and caretakers can each register for a flat.
- **Accounts (`/admin.html`, committee and staff):** monthly bills, payments with numbered digital receipts (`NI/2026-27/0001`), flat ledgers, corrections, lift costs shared per building, expenses with bill photos, correspondence, membership transfers, recovery notices, financial-year reports, activity trail.
- **Records in the Society's Google Drive:** every document, bill photo, agreement, unit file and a **full backup of the whole database** (daily by default) are kept in the Society's own Gmail's Drive, in *Nyati IRIS Society Records*. See section 3.
- **Hosting:** GitHub Pages (from the `docs/` folder); the domain `nyatiiris.com` is registered with **GoDaddy**, whose DNS points it at GitHub Pages. Data and logins: Firebase (free Spark plan). Monthly bills: GitHub Actions. The website itself shows only the software version, not where it is hosted.

```
docs/                         ← the website (GitHub Pages source: main /docs)
  index.html                  public site + member login
  admin.html                  committee accounts
  print.html                  bill / receipt / all bills of a month, print or save as PDF
  data/dues.json              the 114 flats with owners' names (no amounts) – used for the opening import
  assets/js/defaults.js       society details, opening date, starting charge categories  ← fill in
  assets/js/firebase-config.js← paste your Firebase web config here                         ← fill in
  assets/js/billing-core.js   billing rules (bill no., charges, lifts per building) – shared with the GitHub Action
  assets/img/seal.svg         the Society's emblem (replace with the real seal when available)
tools/drive-upload/           the Google Apps Script that keeps files and backups in the Society's Drive
tools/tally-export/           exports the Society's Tally books (if Tally is used) for the one-time migration
scripts/generate-bills.mjs    monthly bill run used by GitHub Actions
.github/workflows/monthly-bills.yml   runs on the 1st of every month, 06:00 IST (skips until set up)
firestore.rules               paste into Firebase console → Firestore → Rules
```

**Units:** each flat is a unit with id `BELLIS-101`, `SALVIA-1104`, `YUCCA-1101` … and shows as *Bellis 101*, *Salvia 1104*, *Yucca 1101*. Bill numbers use the building initial: `Y1101/01122026`. The refuge flats (Salvia 804, Yucca 803) are not units. Bellis 203 had no name on the board and starts as *Under verification*.

---

## 0. Before the first push: fill in

In `docs/assets/js/defaults.js`:

| What | Where | Now |
|---|---|---|
| Registration number line | `SOCIETY_INFO.regd` | `Regd. No. PNA/PNA/4/HSG (TC)/12415/2012-13 dt. 11th Sep 2012` |
| Address with PIN | `SOCIETY_INFO.address` | `S.No.3/3, Mohommadwadi, Hadapsar, Pune – 411060` |
| Society phone (bills, Contact page) | `SOCIETY_INFO.phone` | `+91 8605396050` |
| Society's Gmail | `DEFAULT_SITE.society.email` | `iris.nyati.society@gmail.com` |
| Bank name, account no., IFSC | `DEFAULT_SITE.bank` | empty |
| Chairman, Secretary, Treasurer | `DEFAULT_SITE.committee` | empty |
| Opening balance date | `OPENING_DATE` | `2026-11-30` (first bills: December 2026) |
| Maintenance rates | `AGM_2015_CATEGORIES` | 0 – or enter them later in Settings |

Everything except `OPENING_DATE` and `SOCIETY_INFO` can also be changed later on the website (**Website** and **Settings** tabs of the accounts page). Replace `docs/assets/img/seal.svg` with the Society's seal if you have it as an image (keep the file name, or change it in `index.html`, `admin.html` and `print.html`).

## 1. Publish the website (details: SETUP.md Parts 2–5)

1. Push this folder to the GitHub repo `ChanchalSakardeQH/nyatiiris.com` (branch `main`).
2. Repo → **Settings → Pages** → Source *Deploy from a branch* → Branch `main`, folder **`/docs`** → Save.
3. **GitHub account → Settings → Pages → Add a domain** `nyatiiris.com` → add the TXT record it shows in GoDaddy
   (`_github-pages-challenge-chanchalsakardeqh`) → **Verify**. Keep that TXT record.
4. **GoDaddy** (dcc.godaddy.com → My Domains → nyatiiris.com → **DNS**; keep the default nameservers
   NS03/NS04.DOMAINCONTROL.COM):
   - **DNS Records:** delete the `A @ Parked` record and any wildcard `*` record; add four `A` records for `@`:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (optionally four `AAAA`:
     `2606:50c0:8000::153` … `2606:50c0:8003::153`); edit the `www` `CNAME` to `chanchalsakardeqh.github.io`
   - **Forwarding:** none
5. Repo → **Settings → Pages → Custom domain:** `nyatiiris.com` (the file `docs/CNAME` already says so) → Save →
   *DNS check successful* → tick **Enforce HTTPS** once it's offered.

To try it on your PC first: `cd docs` then `python -m http.server 8000` and open http://localhost:8000

## 2. Firebase (database and logins)

Firebase project `nyati-iris`, owned by **iris.nyati.society@gmail.com** (the Society's Gmail) and chanchaljsakarde@gmail.com (**Project settings → Users and permissions → Add member → Owner**), so the Society never depends on one person. Step by step: SETUP.md Part 6.

1. https://console.firebase.google.com → **Add project** → e.g. `nyatiiris` (Google Analytics off). The free Spark plan is enough.
2. **Build → Authentication → Get started → Sign-in method:** enable **Google** (support email: the Society's), and **Email/Password** if wanted.
3. **Authentication → Settings → Authorized domains:** add `nyatiiris.com`, `www.nyatiiris.com`, `chanchalsakardeqh.github.io` (`localhost` is already there).
4. **Build → Firestore Database → Create database** → production mode → location `asia-south1 (Mumbai)`.
5. **Firestore → Rules:** paste the whole of `firestore.rules` → **Publish**. Do this again whenever the file changes.
6. **Project settings → Your apps → Web (`</>`)** → register `nyatiiris web` → copy the values into `docs/assets/js/firebase-config.js` → commit and push.
7. **First committee admin:** sign in once at `https://nyatiiris.com/admin.html` with **Continue with Google** (it will say you have no access yet). Then in Firebase: **Authentication → Users** → copy your **User UID** → **Firestore → Start collection** `admins` → Document ID = that UID → field `role` (string) = `Chairman` / `Secretary` / `Treasurer`. Reload the accounts page. Further committee members and staff are then added from the website itself (**Staff** and **Committee** tabs).

## 3. The Society's Google Drive (documents, bill photos, backups)

Firebase holds the live data; **iris.nyati.society@gmail.com's Google Drive** keeps the files, the accepted agreements and the backups. Set this up once, signed in as iris.nyati.society@gmail.com: follow **`tools/drive-upload/README.md`** (about 15 minutes). In short:

1. https://script.google.com → **New project** → name it *Nyati IRIS records* → paste `tools/drive-upload/Code.gs` and `appsscript.json`.
2. **Project Settings → Script properties:** `FIREBASE_PROJECT_ID` and `FIREBASE_API_KEY` (from `firebase-config.js`), and optionally `ROOT_FOLDER` (default *Nyati IRIS Society Records*) and `SITE_ADDRESS` (`https://nyatiiris.com/`).
3. Run **setup** once and allow the permissions. The folder *Nyati IRIS Society Records* appears in the Drive.
4. **Deploy → New deployment → Web app** (Execute as: Me; Who has access: Anyone) → copy the web app address → on the website: **Accounts → Expenses → Set-up (Bill storage)** → paste → Save. The same address serves every Drive feature.
5. **Settings → Full backups:** keep the default (every day at 2 am; 30 daily copies; the 1st of each month kept always).

What ends up in the Drive:

```
Nyati IRIS Society Records/
  Units/Bellis/Bellis 101/…        each flat: members and shares, tenants and agreements, ownership,
  Units/Salvia/…  Units/Yucca/…     communication, the member's uploads, accepted agreements, unit file backup
  Expenses/FY 2026-27/2026-12 December/Submitted | Approved | Rejected     bill photos
  Reports/FY 2026-27/…             monthly expense reports
  Library/…                        Acts, Rules, GRs, bye-laws, forms
  Backups/Full/…                   the whole database and sign-in list, as one file per backup
```

## 4. First day in Accounts

1. **Settings → Import opening balances.** Creates the 114 flats of Bellis, Salvia and Yucca with their owners' names from `docs/data/dues.json`, each at ₹0 and *Under verification*. Runs once.
2. Bring in the balances, either:
   - **Settings → Tally migration** (if the Society keeps Tally): export on the accountant's laptop with `tools/tally-export/Export-TallyData.bat` and load the file. Ledger names like `Yucca 1101 …`, `Y-1101 …`, `Bellis 704 …`, `S 903 …` are matched to flats automatically; or
   - for each flat, **Units → Open → Add a correction** with the outstanding as on the opening date, ticking **Opening balance is now verified**.
3. **Settings → Charge categories and rates:** enter the maintenance approved by the General Body (per flat, or per sq ft of carpet area). Education & Training Fund is ₹10 per flat per month.
4. **Units → Open** for each flat: check the owner's name and **status** (Rented / Tenant adds non-occupancy charges at 10% of service charges). Every flat is served by its own building's lifts.
5. **Settings → Penal interest** stays 0 until the General Body fixes a rate (maximum 12% simple per year).
6. **Settings → Society and bank details** (registration line, address, Society email, bank) and **Website → Committee and contact** (names and phone).
7. **Bills → Generate bills** for the first month, then **Print all bills** to save one PDF for everyone.

## 4a. Monthly Maintenance Calculation (MCS Rules 2026)

**Settings → How bills are calculated** has two methods: fixed rates per charge category (default) or the Monthly Maintenance Calculation:

| Head | How it is calculated | Basis |
|---|---|---|
| Service charges | Monthly common expenses ÷ number of flats (equal) | Bye-laws 65(g), 66, 67; Rule 106C-12 |
| Lift | Each building's monthly lift expenses ÷ that building's flats; *All lift units* items ÷ all 114 flats; AMC / repair invoices through the **Lift** tab | Rule 106C-12 |
| Water | Monthly water expense ÷ flats using water | Bye-law 67(a)(2) |
| Repairs & maintenance fund | Construction cost per sq ft × carpet area × 0.75% ÷ 12 | Bye-law 13(a) |
| Sinking fund | Construction cost per sq ft × carpet area × 0.25% ÷ 12 | Bye-law 13(c) |
| Property tax, insurance | Yearly amount × flat area ÷ total area ÷ 12 (only if the society pays them) | Bye-law 67(a) |
| Non-occupancy | 10% of service charges for Rented / Tenant flats | Bye-law 43, 67(a)(10) |
| Parking | Vehicles × rate fixed by the General Body | Bye-law 67(a)(7) |
| Interest | Simple interest on unpaid principal, maximum 12% p.a. | Bye-law 71; Rule 106C-12 |
| Penalty | At most ₹5,000 a year per member | Bye-law 165 |

Steps: **Units → Enter area, water usage and lift for all units** → **Settings → How bills are calculated** (expenses, water, construction cost, parking) → **Preview next month's bills** and **Download CSV** for the General Body → after approval, set **Charge basis** to the Monthly Maintenance Calculation.

## 5. Monthly bills on GitHub (automatic)

`.github/workflows/monthly-bills.yml` runs at 06:00 IST on the 1st of every month and creates that month's bills, exactly like **Bills → Generate bills**. A month is never billed twice. Until the secret below is added, it does nothing (and doesn't fail).

1. Firebase console → **Project settings → Service accounts → Generate new private key**. A JSON file downloads. **Never commit this file** (`.gitignore` already blocks the usual names).
2. GitHub repo → **Settings → Secrets and variables → Actions → New repository secret** → Name `FIREBASE_SERVICE_ACCOUNT`, Value: the entire JSON file.
3. Test: **Actions → Monthly maintenance bills → Run workflow** (optionally type a month like `2026-12`).

## 6. Day-to-day

| Task | Where |
|---|---|
| Payment received (NEFT, UPI, cheque, cash) | **Payments** → flat → amount, date, UTR / cheque no. → **Save payment and create receipt** (`NI/2026-27/0001` …). |
| Member reports a payment with proof | **Payments → Reported by members**: check the bank, then make the receipt or ask for details. |
| Cheque bounced / wrong entry | **Payments → Cancel** on that receipt. |
| Correct a balance | **Units → Open → Add a correction**. |
| Lift AMC / repair invoice | **Lift** → amount, which building's lifts (or all), bill month, instalments. Shared equally by that building's flats. |
| Expense bills | **Expenses**: staff upload the bill photo, the committee approves, the payment is linked to the bill. |
| Notices | **Website → Notices**. |
| Approve a member's request | **Members**. |
| Staff access (Accountant, Manager …) | **Staff** → add Gmail, role, access; they accept their agreement before working. |
| Who changed what | **Activity**. |

## 7. Costs and limits

The free Firebase Spark plan allows 50,000 database reads and 20,000 writes per day; a month of 114 bills uses about 500 writes. Google Apps Script and the Society's 15 GB of Drive are free. GitHub Pages and GitHub Actions are free for public repositories. Only the domain renewal costs money.
