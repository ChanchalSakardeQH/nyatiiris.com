// Paste the config from Firebase console → Project settings → Your apps → Web app.
// These values are not secret; access is controlled by firestore.rules.
// Until apiKey is filled in, the Member login tab shows "not switched on yet" and the site works as a public site.

export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// Optional test copy (see TESTING.md): a separate Firebase project with test data, used only on the addresses below.
// export const testFirebaseConfig = { apiKey: '…', authDomain: 'nyatiiris-test.firebaseapp.com', projectId: 'nyatiiris-test', storageBucket: '…', messagingSenderId: '…', appId: '…' };
// export const testSites = ['chanchalsakardeqh.github.io/nyatiiris-test'];
