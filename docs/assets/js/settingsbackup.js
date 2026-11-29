/**
 * 3.26: the website's settings — maintenance and billing, agreements, access by role, committee, reminders, transfer
 * lists, website content, library catalogue — saved as one file (downloaded, and a copy in the Society's Drive) and
 * put back item by item after comparing with what the website has now. Records (units, bills, receipts, members…)
 * are not settings: they are in the full backup (3.25).
 */
import { toJSONValue, fromJSONValue } from './unitfiles.js';

export const SETTINGS_FORMAT = 'nyati-iris-settings';
/**
 * Settings files of other societies' websites built on the same software. From such a file only the Rules, GRs and
 * forms library is taken (its files are copied into this Society's Drive); nothing else of theirs is ever imported.
 */
export const OTHER_SOCIETY_FORMATS = { 'sunshree-suntec-settings': 'Sunshree Suntec' };
/** Words that show an entry is about that other society itself (left unticked, marked, for the committee to judge). */
export const OTHER_SOCIETY_WORDS = /sunshree|suntec|सनश्री|सनटेक/i;

/** Single documents, in the order shown. */
export const SETTINGS_DOCS = [
  ['settings/billing', 'Maintenance charges, billing, interest and the Society’s details'],
  ['public/site', 'Website content: home page, notices, committee, contacts'],
  ['settings/memberAgreement', 'Member portal agreement: the version in force'],
  ['settings/staffAgreement', 'Staff agreement (text and version)'],
  ['settings/rolePolicies', 'Staff access by role'],
  ['settings/committeeUndertaking', 'Committee undertaking (text and version)'],
  ['settings/committeeRegister', 'Committee register: Registrar intimation details'],
  ['settings/memberReminders', 'Reminder and invitation messages'],
  ['settings/transferChecklists', 'Membership transfer lists and their formats'],
  ['settings/fullBackupConfig', 'Full backup schedule'],
  ['settings/files', 'Google Drive connection (storage script and records folder)']
];
/** Whole collections that are configuration. */
export const SETTINGS_COLLECTIONS = [
  { col: 'memberAgreementVersions', label: (d, id) => `Member portal agreement, version ${d.version ?? id}`, permanent: true },
  { col: 'libraryDocs', label: (d) => `Library: ${d.title || '(untitled)'}`, sub: 'index' }
];
/** Changes only in these fields don't make an item "different". */
const IGNORE = new Set(['updatedAt', 'updatedBy', 'updatedByName']);

function canon(v) {
  if (Array.isArray(v)) return v.map(canon);
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).filter((k) => !IGNORE.has(k)).sort().map((k) => [k, canon(v[k])]));
  return v;
}
const same = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));

export function labelFor(path, data) {
  const d = SETTINGS_DOCS.find(([p]) => p === path);
  if (d) return d[1];
  const [col, id] = path.split('/');
  const c = SETTINGS_COLLECTIONS.find((x) => x.col === col);
  return c ? c.label(data || {}, id) : path;
}

/** Everything that is configuration, as the signed-in committee member can read it. */
export async function collectSettings(fb, { siteVersion, project, byName }) {
  const { F, db } = fb, items = [];
  for (const [path] of SETTINGS_DOCS) {
    const [c, id] = path.split('/');
    const s = await F.getDoc(F.doc(db, c, id)).catch(() => null);
    if (s?.exists()) items.push({ path, data: toJSONValue(s.data()) });
  }
  for (const c of SETTINGS_COLLECTIONS) {
    const snap = await F.getDocs(F.collection(db, c.col)).catch(() => null);
    for (const d of snap?.docs || []) {
      const it = { path: `${c.col}/${d.id}`, data: toJSONValue(d.data()) };
      if (c.sub) {
        const sub = await F.getDocs(F.collection(db, c.col, d.id, c.sub)).catch(() => null);
        it.sub = (sub?.docs || []).map((x) => ({ id: x.id, data: toJSONValue(x.data()) }));
      }
      items.push(it);
    }
  }
  return { format: SETTINGS_FORMAT, formatVersion: 1, siteVersion, project, exportedAt: new Date().toISOString(), by: byName || '', items };
}

/** 1.0.8: a library file: library entries only, each with its document inside (base64), ready to import. */
export const LIBRARY_FILE_FORMAT = 'nyati-iris-library';

export function checkSettingsFile(data) {
  if (!data || !Array.isArray(data.items)) throw new Error('This is not a website settings file.');
  if (data.format === SETTINGS_FORMAT) return data;
  if (data.format === LIBRARY_FILE_FORMAT) {
    const items = data.items.filter((i) => typeof i.path === 'string' && /^libraryDocs\/[A-Za-z0-9_-]{1,80}$/.test(i.path) && i.data?.title)
      .map((i) => ({ path: i.path, data: { ...i.data, removed: false }, sub: Array.isArray(i.sub) ? i.sub : [], fileData: typeof i.fileData === 'string' ? i.fileData : '',
        mentionsOther: OTHER_SOCIETY_WORDS.test(JSON.stringify(i.data)) }));
    if (!items.length) throw new Error('This library file has no documents.');
    return { format: SETTINGS_FORMAT, formatVersion: 1, exportedAt: data.createdAt || data.exportedAt, items, foreign: true, embedded: items.every((i) => !i.data.file || i.fileData) };
  }
  const from = OTHER_SOCIETY_FORMATS[data.format];
  if (!from) throw new Error('This is not a website settings file.');
  // Another society's file: keep only its library entries.
  // Its project, site version and other settings are not kept: only the library entries go further, and only what
  // describes the document (not who added it there).
  const items = data.items.filter((i) => typeof i.path === 'string' && i.path.startsWith('libraryDocs/') && !i.data?.removed)
    .map((i) => {
      const d = { ...i.data };
      for (const k of ['addedBy', 'addedByName', 'addedAt', 'updatedBy', 'updatedByName', 'updatedAt', 'indexedAt']) delete d[k];
      const { id: _drop, ...file } = d.file || {};
      return { ...i, data: d.file ? { ...d, file } : d, mentionsOther: OTHER_SOCIETY_WORDS.test(JSON.stringify(d)) };
    });
  if (!items.length) throw new Error('This settings file has no library documents.');
  return { format: SETTINGS_FORMAT, formatVersion: 1, exportedAt: data.exportedAt, items, foreign: true };
}

/**
 * Compares a settings file with what the website has now. Status: same, different, missing (not on the website now),
 * extra (only on the website now: left as it is), permanent (published agreement versions can't be changed),
 * skip (the Drive connection of another site).
 */
export function compareSettings(current, backup, project) {
  const now = new Map(current.items.map((i) => [i.path, i])), then = new Map(backup.items.map((i) => [i.path, i]));
  const order = (p) => { const i = SETTINGS_DOCS.findIndex(([x]) => x === p); return i >= 0 ? i : 100 + SETTINGS_COLLECTIONS.findIndex((c) => p.startsWith(`${c.col}/`)); };
  const paths = [...new Set([...then.keys(), ...now.keys()])].sort((a, b) => order(a) - order(b) || labelFor(a, then.get(a)?.data || now.get(a)?.data).localeCompare(labelFor(b, then.get(b)?.data || now.get(b)?.data)));
  return paths.map((path) => {
    const b = then.get(path), c = now.get(path), label = labelFor(path, (b || c).data);
    const permanent = SETTINGS_COLLECTIONS.some((x) => x.permanent && path.startsWith(`${x.col}/`));
    let status;
    if (!b) status = 'extra';
    else if (path === 'settings/files' && backup.project && project && backup.project !== project) status = 'skip';
    else if (!c) status = 'missing';
    else if (same(b.data, c.data) && (b.sub || []).length === (c.sub || []).length) status = 'same';
    else status = permanent ? 'permanent' : 'different';
    const changed = b && c && status !== 'same' ? Object.keys({ ...canon(b.data), ...canon(c.data) }).filter((k) => !same(b.data[k], c.data[k])) : [];
    return { path, label, status, changed };
  });
}

/**
 * Writes the chosen items from the settings file (each replaced as it was in the file). For another society's
 * library entries, adopt(entry) first copies the file into this Society's Drive and returns the new file.
 */
export async function restoreSettings(fb, backup, paths, onStep, { adopt, who } = {}) {
  const { F, db } = fb, want = new Set(paths), done = [], failed = [];
  // Times go back as Firestore times (a Date would also do; this keeps them exact everywhere).
  const back = (v) => { const x = fromJSONValue(v); return F.Timestamp?.fromDate ? toTs(x, F.Timestamp) : x; };
  for (const it of backup.items.filter((i) => want.has(i.path))) {
    onStep?.(labelFor(it.path, it.data));
    try {
      const [col, id] = it.path.split('/');
      let data = it.data;
      if (backup.foreign) {
        if (col !== 'libraryDocs') throw new Error('Only library documents are taken from another society’s file.');
        data = { ...data, addedBy: who?.uid || '', addedByName: who?.name || '', importedAt: new Date().toISOString() };
        if (data.file) {
          if (!adopt) throw new Error('The Society’s Google Drive isn’t connected.');
          data.file = await adopt(data, it);
        }
      }
      await F.setDoc(F.doc(db, col, id), back(data));
      for (const s of it.sub || []) await F.setDoc(F.doc(db, col, id, SETTINGS_COLLECTIONS.find((c) => c.col === col).sub, s.id), back(s.data));
      done.push(it.path);
    } catch (err) { failed.push({ path: it.path, error: err?.message || String(err) }); }
  }
  return { done, failed };
}

function toTs(v, T) {
  if (v instanceof Date) return T.fromDate(v);
  if (Array.isArray(v)) return v.map((x) => toTs(x, T));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, toTs(x, T)]));
  return v;
}

export const settingsFileName = (when = new Date()) => {
  const ist = new Date(when.getTime() + 5.5 * 3600e3).toISOString();
  return `Website settings ${ist.slice(0, 10)} ${ist.slice(11, 13)}${ist.slice(14, 16)}.json`;
};
