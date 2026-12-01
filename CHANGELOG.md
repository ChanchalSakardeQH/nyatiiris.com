# Changelog – nyatiiris.com

The software version is shown at the foot of the accounts page (`SITE_VERSION` in `docs/assets/js/firebase.js`).
Update this file and `DOCUMENTATION.md` with every change.

## [1.2.0] – 2026-12-01

- **Tenant / licensee undertaking (Part B).** People who register as *Tenant / licensee* now accept the portal
  agreement **plus** a separate Part B: the Tenant / Licensee Undertaking (6 sections, 20 clauses): registered leave and
  licence agreement, police verification and occupant details before moving in; renewal submitted before expiry;
  complete self-information; no nuisance; no garbage or dust thrown; careful water use and reporting leaks; no
  sub-letting, other occupants, illegal activity or business; no smoking or drinking in common areas; parking as per
  rules and not in others' spaces or on others' vehicles; no parties, events, religious or social functions or games in
  common areas without permission; respect for committee and staff; no damage or structural alteration; recovery of
  damage costs; maintenance paid on time (member stays liable); shifting notice and deposit as fixed by the General
  Body; wet/dry segregation; garden and campus clean; gas safety; obeying the Society's rules. Tenants get their own
  4-line declaration. Owners, family and caretakers see no change.
- Accounts → Members → *Member portal agreement*: new **Part B** box (title, introduction, sections, closing), filled
  with the draft; *Preview as a tenant*; *Put back the draft tenant undertaking*. Part B is saved with each published
  version (`memberAgreementVersions/{v}.tenant`).
- **Publish a new agreement version** for Part B to take effect (everyone re-accepts the new version).
- **Drive script changed (`Code.gs`):** the PDF includes Part B for tenants; file name *… Tenant agreement v<n> …*;
  email subject *Your portal agreement and tenant undertaking*. Paste the new `Code.gs`, then Deploy → Manage
  deployments → edit → New version. No rules change.

**What Part B covers.** All 20 of your points are in it, grouped into 6 sections:

- Agreement, documents and information
- Conduct and neighbours
- Use of the flat and safety
- Cleanliness, water and garbage
- Vehicles and parking
- Payments, damage and the Society's rules

**Wording I made safer so it holds up under the bye-laws.** Please check that these suit you:

- **Smoking, drinking, parties, religious or social events and games** are banned in the **common areas**, and events there need the committee's written permission. Inside their own flat, tenants only have to make sure they don't disturb others. A total ban inside the flat would be hard to enforce.
- **Maintenance:** the tenant pays on time if their rent agreement says so, but the owner stays responsible to the Society for the flat's dues.
- **Recovering damage costs:** the Society recovers the full cost from the tenant and the owner, after giving them a chance to explain, as the bye-laws require.
- **Shifting deposit:** the amount is whatever the General Body fixes. I also added 48 hours' notice before shifting.
- **Things I added:** police verification and an occupant details form before moving in, and a rule that tenants report changes within 7 days.

## [1.1.0] – 2026-11-29

- **Colour themes.** Accounts → Website → *Look of the website*: Iris (purple, the new default for Nyati IRIS),
  Classic blue (the look shared with the other society's site), Teal, Green, Maroon, Saffron. Changes buttons, links,
  the page background tint and a new coloured bar across the top of every page, on the website, the member pages and
  the accounts page; each has a dark-mode version. Picking one previews it at once; *Save* applies it for everyone.
  The choice is remembered in each browser, so pages open in the right colours straight away.
- **Message banner.** Same card: a message on every page, e.g. *This website is under development…*: at the top
  (above the header) or as a bar at the bottom of the screen; Information (theme colour), Important (amber) or Urgent
  (red, can't be closed); optional link (e.g. `#notices`) and last day to show it; optionally on the accounts page
  too. Visitors can close an Information or Important message for the rest of their visit.
- `defaults.js`: `DEFAULT_SITE.theme` and `DEFAULT_SITE.banner`. New files `assets/css/theme.css`,
  `assets/js/sitelook.js`. No rules or Drive script change (stored in `public/site`, which the Website permission
  already writes).

## [1.0.9] – 2026-11-29

- **Notice attachments.** Website → Notices: up to 3 files (PDF, JPEG or PNG, each under 5 MB) can be attached when
  publishing. They are saved in the database in parts (`noticeFiles/{id}`), and anyone reading the notice can open them
  (📎 buttons under the notice) without signing in. Removing a notice removes its attachments.
- The notice's date can be any day, including earlier than today (the date written on the notice); the form says so.
- **Rules changed: publish `firestore.rules`** (new `noticeFiles` collection). No Drive script change.

## [1.0.8] – 2026-11-29

- **Library file** (`"format": "nyati-iris-library"`): library entries with each document inside the file. Settings →
  *Restore from a file…* reads it like the other society's settings file, but no folder needs to be chosen: each ticked
  document is uploaded from the file itself into Library/<category>, with its entry and searchable words.
- First library file made: *Nyati IRIS library 2026-11-29.json*: 34 documents (Model Bye-laws, MCS Rules 1961, the
  Election to Committee Rules 2014, and Appendices 1–29 with their form guides), 6.3 MB. The other society's own papers
  were left out.
- No Drive script or rules change.

## [1.0.7] – 2026-11-29

- **Library import without sharing Drives.** The other society's documents are no longer copied from its Drive (the
  Drive script's `libraryAdopt` is removed). Instead, after choosing the other society's settings file, choose the
  *Library* folder downloaded (and unzipped) from its Drive: each ticked entry's file is found there by name and size
  and uploaded into this Society's Library. See DOCUMENTATION → *Importing the library from another society's website*.
- From that settings file only the library entries are read; its format name, project, version and all other settings
  are dropped as soon as it is opened, and the entries lose their old *added by* / *updated by* and Drive file ids.
  Nothing on this website names the other society: no *imported from* label. Entries whose text names it are marked
  *Mentions the other society by name*.
- Drive script: no new action needed (uploads use the existing library upload). The script from 1.0.6 stays valid;
  pasting this one just removes the unused action.

## [1.0.6] – 2026-11-29

- **The Society's details** (from the committee): name, *Regd. No. PNA/PNA/4/HSG (TC)/12415/2012-13 dt. 11th Sep 2012*,
  address *S.No.3/3, Mohommadwadi, Hadapsar, Pune – 411060*, phone *+91 8605396050* (now `SOCIETY_INFO.phone`, printed
  on bills and the Contact page, instead of inside the address), Firebase project `nyati-iris` in `firebase-config.js`.
  `nameCaps` corrected to *CO-OPERATIVE* (was *CO-OPERATING*).
- Used on the home and About pages, the footer, recovery notices (English and Marathi address), and the headers of the
  PDFs the Drive script makes (agreements, undertakings).
- New **CONFIG.md**: every file and outside setting that holds Nyati IRIS values. Update zips now carry
  `firebase-config.js` and `defaults.js` filled in.
- **Paste the new Code.gs and deploy a new version** (PDF header only). No rules change.

## [1.0.5] – 2026-11-29

- **Library from Sunshree Suntec.** Settings → *Restore from a file…* now also accepts the settings file downloaded
  from the Sunshree Suntec website. From it, **only the Rules, GRs and forms library** is shown and can be imported
  (nothing else of that society's). Tick the documents wanted → *Restore*: each document's file is copied into this
  Society's Drive (Library/<category>), and its catalogue entry and searchable words are added, marked
  *imported from Sunshree Suntec library*, with the importer as *added by*.
- Drive script version 17: `libraryAdopt` copies a file shared with the Society's account into its Library (once per
  source file). **Paste the new Code.gs and deploy a new version.** No rules change.

## [1.0.4] – 2026-11-29

- **Member emails held until launch.** Drive script: unless the Script property `MEMBER_EMAILS` is `on`, every email
  meant for a member or staff member (agreement copies, decisions, invitations, reminders, letters) is sent only to the
  Society's account (or `HOLD_COPY_TO`), with its attachments, subject *[Not sent to member] …* and a note naming who it
  would have gone to. Emails to the Society itself (backup alerts, applications) are unchanged.
- The agreement copy is still saved in the flat's *Agreements* folder; the Members tab shows *Emailed to
  iris.nyati.society@gmail.com (Member emails are off …)*, and the member is told a copy is kept in the Society's
  records for their unit (not that it was emailed to them).
- *Your member portal agreement* email: the sign-off is *Managing Committee, Nyati IRIS Co-operative Housing Society
  Ltd.* (the Society's email address line removed).
- **Update the Drive script** (paste the new `Code.gs`, Deploy → Manage deployments → New version). No rules change.

## [1.0.3] – 2026-11-29

- **Website administrator** (`admins/{uid}` with `kind: 'webadmin'`, role *Website administrator*): full access to the
  portal to maintain it, like the committee, but not an elected member: no committee undertaking at sign-in, no M-20
  bond reminders, not in the managing committee list or post holders, and not an approver of applications to view the
  accounts. The database rules already treat it as committee (full access); no rules change to publish.
- SETUP.md Part 7: Chanchal Sakarde (chanchaljsakarde@gmail.com) is set up as Website administrator.

## [1.0.2] – 2026-11-29

- The Society's Gmail is **iris.nyati.society@gmail.com**: it owns the Firebase project `nyati-iris` (with chanchaljsakarde@gmail.com as
  second Owner) and its Google Drive keeps all records (agreements, uploads, unit files, bills, backups).
  `DEFAULT_SITE.society.email` set to it (shown as the Society's email; copy of agreement emails; reply-to).
- SETUP.md: how to make it Owner, switch the support emails to it, install the Drive script as it, and a table of what
  is kept where in its Drive. README and tools/drive-upload/README.md name it.

## [1.0.1] – 2026-11-29

### Set-up and documentation
- The domain `nyatiiris.com` is registered with **GoDaddy** (default GoDaddy nameservers), not Hostycare: README,
  DOCUMENTATION (hosting diagram and services table) updated.
- New **SETUP.md**: the complete set-up in order, from pushing to GitHub to GoDaddy DNS (GitHub domain verification TXT,
  removing GoDaddy's parked A record and forwarding, the four A / four AAAA records, the `www` CNAME, checking with
  `Resolve-DnsName`), HTTPS, Firebase, the first admin, the Society's Google Drive, the first day in the accounts and
  the monthly bills, with a troubleshooting table and a checklist.
- SETUP.md Part 6: the Firebase project is created with chanchaljsakarde@gmail.com; the Society's Gmail is added as
  a second Owner later (and must be before the Drive set-up).
- No change to the website's behaviour.

## [1.0.0] – 2026-11-28

First version for **Nyati IRIS Co-op. Hsg. Soc. Ltd.**, built from the society website and accounts software already
in use at another Pune society (its version 3.36.0), with everything specific to that society taken out.

### The Society
- Name, address (NIBM Road, Mohammadwadi, Pune), domain `nyatiiris.com` and a placeholder emblem (`docs/assets/img/seal.svg`:
  an iris with *Bellis · Salvia · Yucca*) everywhere: public site, accounts, bills, receipts, agreements, letters, recovery
  notices (English and Marathi), emails and the Drive script's PDFs.
- Society details that change or are not known yet are in one place, `docs/assets/js/defaults.js`: `SOCIETY_INFO`
  (registration line, address), `DEFAULT_SITE` (email, bank, committee), `OPENING_DATE` and the charge categories. The
  registration line is shown on the website only once it is filled in (here or in Settings → Society and bank details).
- The public site reads the address and registration line from the committee's settings once they are saved.

### Buildings and flats
- Three buildings: **Bellis** (floors 1–7), **Salvia** and **Yucca** (floors 1–11), four flats a floor.
- `docs/data/dues.json`: the 114 flats with the owners' names from the buildings' name boards (photos of 28 Nov 2026).
  No amounts. Salvia 804 and Yucca 803 (refuge flats) are not units. Bellis 203 had no name on the board: it starts as
  *Under verification*.
- Unit ids `BELLIS-101` … `YUCCA-1104`, shown as *Bellis 101* … *Yucca 1104*. Search finds *1101*, *Yucca 1101* or a name.
- Adding a flat (Units → Add a unit missing from the list): choose the building and type the flat number.
- Premises types: residential flat, residential flat used as commercial, commercial office (no shops, hotel terrace).

### Lifts per building
- Each flat is served by its building's lifts (*Bellis lifts*, *Salvia lifts*, *Yucca lifts*) instead of the other
  society's C and D wing lifts. Lift expenses (Lift tab, Expenses → recover from bills) and Monthly Maintenance
  Calculation lines can be shared by one building's flats or by all flats (*All lift units*, one contract for all lifts).
- MMC template: one lift line per building.

### Billing and accounts
- Bill numbers use the building initial: `Y1101/01122026`. Receipt numbers: `NI/2026-27/0001`.
- Starting charge categories *Residential flat* and *Residential flat used as commercial / office* at ₹0 until the
  committee enters the General Body's rates; Education & Training Fund ₹10 per flat. No penal interest until the General
  Body fixes it (the suggestion button fills in 12% from 18/07/2026 with a blank resolution date).
- Opening import: creates the 114 flats at ₹0, *Under verification*, dated `OPENING_DATE` (30 Nov 2026). No one-off bill.
  Balances come from Tally (Settings → Tally migration) or corrections.
- Tally ledger names are matched to flats by building and number: `Yucca 1101 …`, `Y-1101 …`, `Bellis 704 …`, `S 903 …`.
- The other society's earlier-history imports (audited accounts 2011–2018, past committee's receipts) are hidden; the
  code stays for later use.

### Set-up
- `firebase-config.js` is empty until the Society's Firebase project is made (README section 2); until then the website
  works as a public site and the accounts page says it isn't available yet.
- The monthly bills workflow skips quietly until the `FIREBASE_SERVICE_ACCOUNT` secret is added (instead of failing).
- `tools/drive-upload/README.md` rewritten as a single first-time installation, including full backups.
- Unit ids up to 16 characters accepted by the database rules and the Drive script.
