// Starting values for Nyati IRIS Co-op. Hsg. Soc. Ltd.
// Everything here can be edited later in Admin → Website and Admin → Settings; these are used only at first set-up.
// Fill in what is marked "to be filled in" (registration, bank, committee, rates) before the opening import,
// or edit them afterwards on the website.

/** Date of the opening balances: the website's own accounts start the day after (first bills: the month after). */
export const OPENING_DATE = '2026-11-30';

/** Society details used where no setting exists yet (agreements, letters, notices, the Drive script's PDFs). */
export const SOCIETY_INFO = {
  name: 'Nyati IRIS Co-operative Housing Society Ltd.',
  nameCaps: 'NYATI IRIS CO-OPERATIVE HOUSING SOCIETY LIMITED',
  short: 'Nyati IRIS',
  regd: 'Regd. No. PNA/PNA/4/HSG (TC)/12415/2012-13 dt. 11th Sep 2012',
  address: 'S.No.3/3, Mohommadwadi, Hadapsar, Pune – 411060',
  phone: '+91 8605396050',
  buildings: 'Bellis, Salvia and Yucca'
};


export const DEFAULT_SITE = {
  society: {
    name: SOCIETY_INFO.nameCaps,
    regd: SOCIETY_INFO.regd,
    address: SOCIETY_INFO.address,
    email: 'iris.nyati.society@gmail.com', // the Society's Gmail: owns the Firebase project and the records Drive
    website: 'www.nyatiiris.com',
    contactNo: SOCIETY_INFO.phone   // printed on bills and the Contact page
  },
  bank: { name: '', accountName: SOCIETY_INFO.nameCaps, accountNo: '', ifsc: '' },
  committee: [
    { role: 'Chairman', name: '', phone: '' },
    { role: 'Secretary', name: '', phone: '' },
    { role: 'Treasurer', name: '', phone: '' }
  ],
  contact: { hours: '' },
  chargesBasis: 'Charges as per Bye-laws 65 to 71 of the Society and the rates approved by the General Body.',
  chargesBasisMmc: 'Charges calculated as per Bye-laws 65 to 71 and Rule 106C-12 of the MCS Rules, 1961 (as amended 2026), at rates approved by the General Body.',
  notices: [],
  theme: 'iris',                // 1.1.0: Accounts → Website → Look of the website
  banner: { on: false, text: '', tone: 'warn', place: 'top', link: '', linkText: '', until: '', onAccounts: false }
};

/**
 * Charge categories ("AGM method": a fixed rate per category). The amounts are 0 until the committee enters the
 * rates approved by the General Body in Admin → Settings → Charge categories. Amounts are per unit per month,
 * except liftYearly. maintenancePerSqft (Rs per sq ft of carpet area per month) is used when the unit's carpet
 * area is recorded; otherwise the fixed maintenance applies. Education & Training Fund: Rs 10 per unit per month.
 * (The name AGM_2015_CATEGORIES is kept so the code shared with the other society's site stays the same.)
 */
export const AGM_2015_CATEGORIES = [
  { id: 'RES', name: 'Residential flat', maintenance: 0, water: 0, liftYearly: 0, liftMonthly: 0, maintenancePerSqft: 0, parking: 0, education: 10, federation: 0, election: 0 },
  { id: 'RESCOM', name: 'Residential flat used as commercial / office', maintenance: 0, water: 0, liftYearly: 0, liftMonthly: 0, maintenancePerSqft: 0, parking: 0, education: 10, federation: 0, election: 0 }
];

/** Maintenance as passed by the General Body over time (shown to members). Add each resolution as it is passed. */
export const RATE_HISTORY = [];

/**
 * Monthly Maintenance Calculation (MMC) as per Bye-laws 65–71 and Rule 106C-12 of the MCS Rules (amended 2026).
 * Fill in the society's actual monthly expenses; amounts start at 0 except the Education & Training Fund
 * (Rs 10 per unit per month). appliesTo: 'all' = equal among all units; 'BELLIS' / 'SALVIA' / 'YUCCA' / 'ALL' =
 * equal among the units served by that building's lifts (or all buildings' lifts).
 */
export const MMC_TEMPLATE = {
  expenses: [
    { id: 'security', name: 'Security / watchmen salaries', monthly: 0, appliesTo: 'all' },
    { id: 'housekeeping', name: 'Housekeeping and cleaning', monthly: 0, appliesTo: 'all' },
    { id: 'commonElec', name: 'Common electricity (MSEB, excluding lifts and water pump)', monthly: 0, appliesTo: 'all' },
    { id: 'office', name: 'Office, printing, stationery and postage', monthly: 0, appliesTo: 'all' },
    { id: 'audit', name: 'Accounting and audit fees', monthly: 0, appliesTo: 'all' },
    { id: 'meetings', name: 'General body and committee meeting expenses', monthly: 0, appliesTo: 'all' },
    { id: 'legal', name: 'Legal and professional charges', monthly: 0, appliesTo: 'all' },
    { id: 'education', name: 'Education & Training Fund (Rs 10 per unit)', monthly: 1140, appliesTo: 'all' },
    { id: 'federation', name: 'Housing Federation subscription', monthly: 0, appliesTo: 'all' },
    { id: 'election', name: 'Election fund', monthly: 0, appliesTo: 'all' },
    { id: 'drainage', name: 'Drainage, tank cleaning and pest control', monthly: 0, appliesTo: 'all' },
    { id: 'safety', name: 'Fire fighting, CCTV and intercom maintenance', monthly: 0, appliesTo: 'all' },
    { id: 'garden', name: 'Garden and common amenities', monthly: 0, appliesTo: 'all' },
    { id: 'liftBellis', name: 'Bellis lifts: electricity and AMC (monthly)', monthly: 0, appliesTo: 'BELLIS' },
    { id: 'liftSalvia', name: 'Salvia lifts: electricity and AMC (monthly)', monthly: 0, appliesTo: 'SALVIA' },
    { id: 'liftYucca', name: 'Yucca lifts: electricity and AMC (monthly)', monthly: 0, appliesTo: 'YUCCA' }
  ],
  waterMonthly: 0,        // monthly water expense (PMC water bill, tanker, pump electricity) shared per inlet
  costPerSqft: 0,         // construction cost per sq ft certified by the architect
  propertyTaxYearly: 0,   // only if the society pays property tax for the building
  insuranceYearly: 0,     // building insurance premium per year
  parking2w: 0,           // per two-wheeler per month, as fixed by the General Body
  parking4w: 0            // per four-wheeler per month
};

export const DEFAULT_BILLING = {
  method: 'agm',            // 'agm' = fixed rates per charge category; 'mmc' = calculated as per 2026 Rules
  mmc: MMC_TEMPLATE,
  categories: AGM_2015_CATEGORIES,
  interestRatePA: 0,        // 0 = no penal interest; maximum 12% simple p.a. (MCS Rules as amended 2026)
  dueDays: 15,              // due date = bill date + this many days
  liftBilling: 'yearly',    // 'yearly' = full year's lift charge in liftBillMonth; 'monthly' = 1/12 every month
  liftBillMonth: 4,         // April, start of the financial year
  sinkingPct: 0.25,         // % per year of construction cost (minimum under the bye-laws / Rules)
  repairsPct: 0.75,         // % per year of construction cost (minimum under the bye-laws / Rules)
  nonOccupancyPct: 10       // % of service charges for let-out premises
};

/** No one-off bill is posted with the opening import (the other society's site posted its October 2026 bill here). */
export const OCTOBER_2026_BILL = null;
