# nyatiiris.com: complete set-up guide

From an empty GitHub repository to the live website at **https://nyatiiris.com**, with member logins, the accounts
page, records in the Society's Google Drive and automatic monthly bills.

| Piece | Service | Account to use |
|---|---|---|
| Domain `nyatiiris.com` and its DNS | **GoDaddy** (default GoDaddy nameservers) | the GoDaddy account that holds the domain |
| Website files and hosting | **GitHub Pages**, repository `ChanchalSakardeQH/nyatiiris.com`, folder `docs/` | GitHub `chanchalsakardeqh` |
| Database and sign-ins | **Firebase** (free Spark plan), project `nyati-iris` | **iris.nyati.society@gmail.com** (Owner), with chanchaljsakarde@gmail.com as second Owner |
| Documents, bill photos, agreements, backups | **Google Drive** of **iris.nyati.society@gmail.com**, through a Google Apps Script | **iris.nyati.society@gmail.com** |
| Monthly bills | **GitHub Actions** | GitHub |

Allow about 2 hours, plus waiting time for DNS and the HTTPS certificate. Do the parts in order.

---

## Part 1. Fill in the Society's details (10 minutes)

Open `docs/assets/js/defaults.js` in a text editor (Notepad++ or VS Code) and fill in:

| What | Where in the file |
|---|---|
| Registration line, e.g. `Regd. No. PNA/…/HSG/(TC)/…/…` | `SOCIETY_INFO.regd` |
| Address with the correct PIN | `SOCIETY_INFO.address` |
| The Society's Gmail | `DEFAULT_SITE.society.email` (already set: `iris.nyati.society@gmail.com`) |
| Bank name, account no., IFSC | `DEFAULT_SITE.bank` |
| Chairman, Secretary, Treasurer (name, phone) | `DEFAULT_SITE.committee` |
| Date of the opening balances | `OPENING_DATE` (now `2026-11-30`, so the first bills are for December 2026) |

Anything not known yet can be left empty and entered later on the website (Accounts → **Settings** and **Website**),
except `OPENING_DATE` and `SOCIETY_INFO`, which must be right before the opening import (Part 9).

If you have the Society's seal as an image, replace `docs/assets/img/seal.svg` (same file name).

---

## Part 2. Put the files on GitHub (10 minutes)

On your Windows PC (Git for Windows installed):

```bat
cd %USERPROFILE%\Documents
git clone https://github.com/ChanchalSakardeQH/nyatiiris.com.git
cd nyatiiris.com
```

Unzip `nyatiiris.com-1.0.x.zip` into this `nyatiiris.com` folder (replace the existing README.md when asked), then:

```bat
git add -A
git commit -m "Nyati IRIS website 1.0.x"
git push origin main
```

On https://github.com/ChanchalSakardeQH/nyatiiris.com you should now see the folders `docs`, `tools`, `scripts`, `.github`.

> The repository is public, which is what keeps GitHub Pages and Actions free. Nothing private is in it:
> `firebase-config.js` holds only the public web keys, and member data lives in Firebase and the Society's Drive.
> Never commit a Firebase service-account JSON file or a Tally export.

---

## Part 3. Turn on GitHub Pages (5 minutes)

1. Repository → **Settings** → **Pages** (left menu, under *Code and automation*).
2. **Build and deployment → Source:** *Deploy from a branch*. **Branch:** `main`, folder **`/docs`** → **Save**.
3. Wait 1–2 minutes and open **https://chanchalsakardeqh.github.io/nyatiiris.com/**. The Nyati IRIS home page should
   appear. (Leave the *Custom domain* box alone for now; it is filled in Part 5.)

---

## Part 4. GoDaddy DNS (20 minutes, then up to 24 hours of waiting)

Your screenshot shows **DNS → Nameservers: Using default nameservers (NS03 / NS04.DOMAINCONTROL.COM)**. Keep it that
way: GoDaddy hosts the DNS, so all records are added in GoDaddy. **Do not press *Change Nameservers*.**

Open **https://dcc.godaddy.com** → **Domains → My Domains → nyatiiris.com → DNS**.

### 4.1 First, verify the domain for your GitHub account (protects it from takeover)

GitHub recommends verifying a custom domain before adding it to a repository, to improve security and avoid takeover
attacks. Verification stops other GitHub users from taking over the domain to publish their own site, for example if
the repository is deleted or Pages is switched off while the DNS still points at GitHub.

1. On GitHub: your profile picture → **Settings** (your *account* settings, not the repository's) → **Pages** →
   **Add a domain** → type `nyatiiris.com` → **Add domain**.
2. GitHub shows a TXT record: a name like `_github-pages-challenge-chanchalsakardeqh` and a long code value. Keep that
   page open.
3. In GoDaddy → **DNS → DNS Records → Add New Record**:

   | Type | Name | Value | TTL |
   |---|---|---|---|
   | TXT | `_github-pages-challenge-chanchalsakardeqh` | the code GitHub shows | 1 Hour |

   In *Name*, type only the part before `.nyatiiris.com`; GoDaddy adds the domain itself.
4. Wait 10–30 minutes, then press **Verify** on GitHub. If it fails, wait longer and try again.
   **Keep this TXT record for ever:** GitHub needs it to stay in the DNS for the domain to remain verified.

### 4.2 Remove GoDaddy's parking records

Still in **DNS → DNS Records**, look at the existing rows:

| You may see | What to do |
|---|---|
| `A` · `@` · `Parked` (or a GoDaddy IP address) | **Delete** it (trash icon). It points the domain at GoDaddy's parked page. |
| `CNAME` · `www` · `@` or `nyatiiris.com` | **Edit** it (pencil icon) in step 4.3. Don't add a second `www` record: GoDaddy refuses a duplicate. |
| `NS` · `@` · `ns03/ns04.domaincontrol.com`, `SOA` | **Leave them.** They can't be deleted while the default nameservers are used. |
| `CNAME` · `_domainconnect` | Leave it. GoDaddy's own helper, harmless. |
| `TXT` · `_github-pages-challenge-…` | Leave it (step 4.1). |
| Any record with Name `*` (wildcard) | **Delete it.** GitHub strongly recommends against wildcard records such as `*.example.com`, which put the domain at immediate risk of takeover even when verified. |

Then open the **Forwarding** tab (next to *DNS Records*): if domain or subdomain forwarding is set up, **delete it**.
Forwarding would send visitors elsewhere instead of to GitHub.

### 4.3 Point the domain at GitHub Pages

**DNS Records → Add New Record**, four times. For the bare domain, point it at GitHub Pages' four IP addresses:

| Type | Name | Value | TTL |
|---|---|---|---|
| A | `@` | `185.199.108.153` | 1 Hour |
| A | `@` | `185.199.109.153` | 1 Hour |
| A | `@` | `185.199.110.153` | 1 Hour |
| A | `@` | `185.199.111.153` | 1 Hour |

Optional (IPv6, recommended). AAAA records can also be added:

| Type | Name | Value | TTL |
|---|---|---|---|
| AAAA | `@` | `2606:50c0:8000::153` | 1 Hour |
| AAAA | `@` | `2606:50c0:8001::153` | 1 Hour |
| AAAA | `@` | `2606:50c0:8002::153` | 1 Hour |
| AAAA | `@` | `2606:50c0:8003::153` | 1 Hour |

**Edit** the existing `www` CNAME (or add it if there is none). It must point to your GitHub Pages default domain,
`chanchalsakardeqh.github.io`, without the repository name:

| Type | Name | Value | TTL |
|---|---|---|---|
| CNAME | `www` | `chanchalsakardeqh.github.io` | 1 Hour |

Save. The final list should be: the 4 `A` (and optionally 4 `AAAA`) for `@`, one `CNAME` for `www`, the GitHub `TXT`,
plus GoDaddy's `NS`, `SOA` and `_domainconnect`. **No `A @ Parked`, no wildcard, no forwarding.**

### 4.4 Check the DNS from your PC

DNS changes can take up to 24 hours to spread (usually under an hour). Windows has no `dig` command; PowerShell's
`Resolve-DnsName` does the same job:

```powershell
Resolve-DnsName nyatiiris.com -Type A
Resolve-DnsName www.nyatiiris.com
Resolve-DnsName _github-pages-challenge-chanchalsakardeqh.nyatiiris.com -Type TXT
```

Expected: the four `185.199.10x.153` addresses; `www` → `chanchalsakardeqh.github.io`; the TXT code. If the old
GoDaddy address still shows, wait and run `ipconfig /flushdns`, then try again.

---

## Part 5. Connect the domain in GitHub and turn on HTTPS (5 minutes, then a wait)

1. Repository → **Settings → Pages → Custom domain:** `nyatiiris.com` → **Save**. (The repo's `docs/CNAME` file
   already says `nyatiiris.com`, so GitHub keeps this setting after each push.)
2. GitHub runs a **DNS check**. Green *DNS check successful* = done. With the `www` CNAME also in place, GitHub
   redirects `www.nyatiiris.com` to `nyatiiris.com` by itself.
3. When the box becomes available (GitHub must first issue a certificate, from a few minutes to about an hour), tick
   **Enforce HTTPS**.
4. Open **https://nyatiiris.com** and **https://www.nyatiiris.com**: both show the site with the padlock.

Until Part 6 is done, the site works as a public site and *Member login* says it isn't switched on yet. That's
expected.

---

## Part 6. Firebase: database and sign-ins (20 minutes)

The project is created with **chanchaljsakarde@gmail.com**; **iris.nyati.society@gmail.com** is then added as Owner (step 10) and
becomes the Society's account for Firebase and the Drive. Sign in at **https://console.firebase.google.com** and check the avatar at the top right is
chanchaljsakarde@gmail.com (click it to switch account if not).

1. **Create a new Firebase project** → name `Nyati IRIS`. Under the name, the **project ID** is shown (pencil icon to
   edit): make it `nyatiiris` if free, otherwise accept e.g. `nyatiiris-1a2b3`. It can never be changed. → accept the
   terms → *Continue* → Gemini in Firebase: optional → **Google Analytics: off** → *Create project*. Stay on the free
   **Spark** plan (never add billing).
2. (Nothing to do in Project settings yet: the public-facing name and support email appear there only after Google
   sign-in is turned on in step 3.)
3. **Build → Authentication → Get started → Sign-in method:**
   - **Google** → Enable → *Public-facing name for project*: `Nyati IRIS Co-op. Hsg. Soc.` (shown on Google's sign-in
     screen) → *Support email for project*: chanchaljsakarde@gmail.com for now → Save.
   - **Email/Password** → Enable (optional, for staff without Google accounts).
4. **Authentication → Settings → Authorized domains → Add domain**, one at a time:
   `nyatiiris.com`, `www.nyatiiris.com`, `chanchalsakardeqh.github.io`. (`localhost` and
   `nyatiiris-xxxxx.firebaseapp.com` are already there.) Without this, Google sign-in on the website fails with
   *auth/unauthorized-domain*.
5. **Build → Firestore Database → Create database** → (if asked for an edition: *Standard*) → location **`asia-south1 (Mumbai)`**
   (can never be changed) → **Start in production mode** → Create.
6. **Firestore → Rules:** select everything, paste the whole of `firestore.rules` from the repository → **Publish**.
   Do this again whenever `firestore.rules` changes (the CHANGELOG says so).
7. **Project settings → General → Your apps → Web `</>`** → nickname `nyatiiris web` → *Register app* (Firebase
   Hosting **not** needed). Copy the six values of `firebaseConfig` into `docs/assets/js/firebase-config.js`:

   ```js
   export const firebaseConfig = {
     apiKey: "AIza…",
     authDomain: "nyatiiris-xxxxx.firebaseapp.com",
     projectId: "nyatiiris-xxxxx",
     storageBucket: "nyatiiris-xxxxx.firebasestorage.app",
     messagingSenderId: "…",
     appId: "1:…:web:…"
   };
   ```

   Then `git add -A`, `git commit -m "Firebase config"`, `git push`. These values are not secret; the database rules
   protect the data.
8. After 1–2 minutes, open https://nyatiiris.com → **Member login**: the *Continue with Google* button appears.
9. **Leave the Spark plan alone:** never press *Upgrade*; nothing on this website needs billing.
10. **Make iris.nyati.society@gmail.com the Society's Owner** (signed in as chanchaljsakarde@gmail.com):
    - ⚙ **Project settings → Users and permissions → Add member** → `iris.nyati.society@gmail.com` → role **Owner** → *Add member*.
    - Sign in to Gmail as `iris.nyati.society@gmail.com` → open Firebase's invitation email → **Accept**. (Or, signed in as that account,
      open https://console.firebase.google.com: *Nyati IRIS* is listed with a pending invitation.)
    - Signed in as `iris.nyati.society@gmail.com`: **Project settings → General → Public settings → Support email** → choose `iris.nyati.society@gmail.com`; and
      **Authentication → Sign-in method → Google** (pencil) → *Project support email* → `iris.nyati.society@gmail.com` → Save.
    - Both accounts stay Owners, so the Society never depends on one person. Never remove `iris.nyati.society@gmail.com`.
    Part 8 (the Drive) must be done after this step, signed in as `iris.nyati.society@gmail.com`.

---

## Part 7. The Website administrator (5 minutes)

Chanchal Sakarde (chanchaljsakarde@gmail.com) maintains the portal as **Website administrator**: full access to every
tab, like the committee, but not an elected committee member, so no committee undertaking, no M-20 bond, not listed in
the managing committee, and doesn't decide members' applications to view the Society's accounts (Chairman, Secretary
and Treasurer do that, as the bye-laws say).

1. Open **https://nyatiiris.com/admin.html** → **Continue with Google** with **chanchaljsakarde@gmail.com**. It says
   you have no access yet. That's expected.
2. Firebase console → **Authentication → Users** → copy the **User UID** of chanchaljsakarde@gmail.com.
3. **Firestore Database → Data → + Start collection** → Collection ID `admins` → *Next* → Document ID: paste the UID →
   add these fields (all type *string*) → *Save*:

   | Field | Value |
   |---|---|
   | `kind` | `webadmin` |
   | `role` | `Website administrator` |
   | `name` | `Chanchal Sakarde` |
   | `email` | `chanchaljsakarde@gmail.com` |

4. Reload admin.html: the accounts page opens with every tab.
5. The elected committee is then added from the website (**Committee** tab: Chairman, Secretary, Treasurer …), and
   staff from the **Staff** tab; you never need the console for that again. A committee member's own admin record is
   made the same way as above if needed, with `role` = `Chairman` / `Secretary` / `Treasurer` and **no** `kind` field.
6. To end the administrator's access later: Firestore → `admins` → that document → set field `active` (boolean) to
   `false`, or delete the document.

---

## Part 8. The Society's Google Drive: records and backups (20 minutes)

Signed in as **iris.nyati.society@gmail.com** (use an InPrivate window, Ctrl + Shift + N, so no other Google account is mixed in), follow
**`tools/drive-upload/README.md` → Install**. The script runs *as* this account, so every file it saves goes into
**iris.nyati.society@gmail.com's Google Drive**, and every email to members and staff is sent from it. In short:

1. Firebase → Project settings → **Users and permissions:** `iris.nyati.society@gmail.com` must be *Owner* (Part 6 step 10). Without it the Drive script can't check sign-ins or make backups.
2. **https://script.google.com → New project** → name *Nyati IRIS records* → paste `tools/drive-upload/Code.gs`;
   show and replace `appsscript.json`.
3. **Project Settings → Script properties:** `FIREBASE_API_KEY` and `FIREBASE_PROJECT_ID` (from `firebase-config.js`).
   Optional: `ROOT_FOLDER` (default *Nyati IRIS Society Records*), `SITE_ADDRESS` (default `https://nyatiiris.com/`).
   **Don't add `MEMBER_EMAILS` yet:** while it isn't `on`, no email reaches members or staff. Each one (for example
   *Your member portal agreement*, with the PDF attached) goes only to iris.nyati.society@gmail.com, marked
   *[Not sent to member]*. When the portal opens to everyone, add `MEMBER_EMAILS` = `on`; then, if wanted, use
   **Members → Email copy again** to send members their earlier agreement copies.
4. Run **setup** → allow permissions (*Advanced → Go to Nyati IRIS records → Select all → Allow*).
5. Run **setupBackups**: starts the daily full backup and makes the first one.
6. **Deploy → New deployment → Web app** (Execute as **Me**, Who has access **Anyone**) → copy the `/exec` address.
7. Website → Accounts → **Expenses → Set-up** → paste it → **Test and connect**.
8. Accounts → **Settings → Full backups:** keep *every day at 2 am*, 30 daily copies.

The folder **Nyati IRIS Society Records** now exists in **iris.nyati.society@gmail.com's Drive**. Everything uploaded or accepted on the
website is kept there, the same way as on the other society's site:

| What | Where in iris.nyati.society@gmail.com's Drive |
|---|---|
| Member portal agreements accepted by members (PDF; also emailed to the member, copy to iris.nyati.society@gmail.com) | `Units/<building>/<flat>/Agreements` |
| Members' uploads: sale deed / Index II, rent agreement, police verification, occupants, payment proofs | `Units/<building>/<flat>/…` |
| Each flat's complete record (unit file backup) | `Units/<building>/<flat>/<flat> unit file backup.json` |
| Staff agreements and committee undertakings, M-20 bonds, Registrar intimation (PDF, copy emailed to iris.nyati.society@gmail.com) | `Committee/…` |
| Expense bill photos, monthly reports | `Expenses/FY …`, `Reports/FY …` |
| Inward / outward letters | `Correspondence/FY …` |
| Acts, Rules, GRs, bye-laws, forms | `Library/` |
| Full backup of the whole database and sign-in list (daily) | `Backups/Full/` |

Nothing in it is shared or public; people see a file only through the website, and only if their access allows.

---

## Part 9. First day in the accounts (1 hour)

1. **Settings → Import opening balances → Import.** Creates the 114 flats (Bellis 28, Salvia 43, Yucca 43) with the
   owners' names, each at ₹0, *Under verification*, dated `OPENING_DATE`. Runs once.
2. **Balances as on the opening date:** **Settings → Tally migration** (export with
   `tools/tally-export/Export-TallyData.bat` on the accountant's laptop; ledgers like `Yucca 1101 …`, `Y-1101 …`,
   `Bellis 704 …` are matched automatically), **or** for each flat **Units → Open → Add a correction** with
   *Opening balance is now verified* ticked.
3. **Settings → Charge categories and rates:** the maintenance approved by the General Body.
4. **Settings → Society and bank details:** registration line, address, email, bank (if not done in Part 1).
5. **Website → Committee and contact:** names and phone numbers; **Website → Notices:** a first notice to members.
6. **Units:** check names; set *Rented* where a tenant lives (adds non-occupancy charges); Bellis 203's owner.
7. **Bills → Generate bills** for the first month → **Print all bills** → save one PDF.
8. Tell members: register at https://nyatiiris.com → *Member login* → *New here? Register* (flat, mobile, email) → the
   committee approves under **Members**.

---

## Part 10. Automatic monthly bills (10 minutes)

1. Firebase → ⚙ **Project settings → Service accounts → Generate new private key** → a JSON file downloads.
   **Never commit it or email it.**
2. GitHub repository → **Settings → Secrets and variables → Actions → New repository secret** → Name
   `FIREBASE_SERVICE_ACCOUNT` → paste the whole JSON file → *Add secret*. Then delete the downloaded file (or keep it
   only in a password manager).
3. **Actions → Monthly maintenance bills → Run workflow** (month e.g. `2026-12`) to test. From now on it runs on the
   1st of every month at 06:00 IST and never bills a month twice.

---

## Part 11 (optional). A test copy

To try owner, tenant and staff logins without touching real data: **TESTING.md** (a second Firebase project
`nyatiiris-test` and a test copy of the Drive script; pages show a red *TEST COPY* banner).

---

## If something goes wrong

| Symptom | Cause and fix |
|---|---|
| nyatiiris.com shows a GoDaddy parked / *coming soon* page | The `A @ Parked` record or forwarding is still there (Part 4.2), or the DNS hasn't spread yet: wait, `ipconfig /flushdns`. |
| GitHub Pages: *Domain's DNS record could not be retrieved* / *improperly configured* | Check Part 4.3 with `Resolve-DnsName`; all four A records; no extra A record to another IP. |
| GoDaddy refuses the `www` CNAME | One already exists: edit it instead of adding (Part 4.2). |
| *Enforce HTTPS* greyed out | The certificate isn't issued yet: wait up to an hour. If still grey: remove the custom domain, Save, add it again. |
| GitHub domain verification fails | TXT record name must be exactly `_github-pages-challenge-chanchalsakardeqh` (GoDaddy appends `.nyatiiris.com`); wait 30 minutes. |
| Site shows *404 There isn't a GitHub Pages site here* | Pages source isn't `main` / `/docs` (Part 3), or the push didn't include `docs/`. |
| Google sign-in: *auth/unauthorized-domain* | Part 6 step 4. |
| *Missing or insufficient permissions* | `firestore.rules` not published (Part 6 step 6), or you aren't in `admins` (Part 7). |
| Member login says *not switched on yet* | `firebase-config.js` still empty, or the browser has the old file: Ctrl + F5. |
| Drive messages | See the table at the end of `tools/drive-upload/README.md`. |
| Monthly bills workflow says *secret is not set* | Part 10. |

## Checklist

- [ ] Part 1: defaults.js filled in
- [ ] Part 2: pushed to GitHub
- [ ] Part 3: Pages on `main` / `docs`
- [ ] Part 4: TXT verified; parked A record and forwarding removed; 4 A (+4 AAAA) records; `www` CNAME
- [ ] Part 5: custom domain saved, DNS check green, Enforce HTTPS ticked
- [ ] Part 6: Firebase project, Google sign-in, authorised domains, Firestore Mumbai, rules published, config pushed
- [ ] Part 7: first admin
- [ ] Part 8: Drive script, setup, setupBackups, web app connected
- [ ] Part 9: opening import, balances, rates, committee, first bills
- [ ] Part 10: `FIREBASE_SERVICE_ACCOUNT` secret, workflow tested
