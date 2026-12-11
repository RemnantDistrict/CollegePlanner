/* sync.js — sign-in screen + cloud sync (Firebase). Loaded after script.js. */
(function () {
  const ALLOWED = ['bedionespaulreignier@gmail.com', 'jasvidal349@gmail.com', 'justxena.official@gmail.com'];   // the only two accounts this app accepts
  const SHARED = false;   // false: each account has its own plan · true: both accounts share ONE plan

  const $ = (s) => document.querySelector(s);
  const form = $('#loginForm');
  let msgEn = '';   // the English text, so the check further down still works in other languages
  const tx = (t) => (window.tr ? window.tr(t || '') : (t || ''));
  const msg = (t, err) => { const m = $('#loginMsg'); msgEn = t || ''; m.textContent = tx(t); m.classList.toggle('err', !!err); };
  const busy = (b) => form.querySelectorAll('input,button').forEach((el) => (el.disabled = b));
  const setSync = (t) => { $('#sync').textContent = tx(t); };
  const lock = (on) => document.body.classList.toggle('locked', on);

  $('#showPw').addEventListener('change', (e) => { $('#loginPw').type = e.target.checked ? 'text' : 'password'; });

  const cfg = window.SCHEDIO_FIREBASE;
  if (typeof firebase === 'undefined') { busy(true); return msg('Could not load Firebase. Check your internet connection.', true); }
  if (!cfg || !cfg.apiKey || cfg.apiKey.startsWith('PASTE')) { busy(true); return msg('Setup needed: paste your Firebase config into firebase-config.js.', true); }

  firebase.initializeApp(cfg);
  const auth = firebase.auth(), db = firebase.firestore();
  try { db.enablePersistence({ synchronizeTabs: true }).catch(() => {}); } catch (e) { /* offline cache is optional */ }

  busy(true); msg('Checking your session…');

  const friendly = (err) => ({
    'auth/too-many-requests': 'Too many tries. Please wait a few minutes.',
    'auth/network-request-failed': 'No internet connection.',
    'auth/operation-not-allowed': 'Email sign-in is not enabled in Firebase yet.',
    'auth/invalid-api-key': 'The Firebase config is wrong. Check firebase-config.js.'
  }[err.code] || 'Wrong email or password.');   // same message for every other failure, so nobody can probe which emails exist

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = $('#loginEmail').value.trim().toLowerCase(), pw = $('#loginPw').value;
    if (!ALLOWED.includes(email) || !pw) return msg('Wrong email or password.', true);   // other accounts are refused before Firebase is even asked
    busy(true); msg('Signing in…');
    try { await auth.signInWithEmailAndPassword(email, pw); }
    catch (err) { console.warn(err.code); busy(false); msg(friendly(err), true); $('#loginPw').select(); }
  });

  let ref = null, unsub = null, saveTimer = null;

  function push() {
    const st = window.Schedio.state;
    if (!st || !ref) return Promise.resolve();
    setSync('Saving…');
    const p = ref.set(JSON.parse(JSON.stringify(st)));   // JSON round-trip drops anything Firestore can't store
    p.then(() => setSync('Synced'), () => setSync('Offline: will sync later'));
    return p.catch(() => {});
  }
  const flush = () => { if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; return push(); } return Promise.resolve(); };

  async function start(user) {
    const key = 'schedio-v3:' + user.uid;
    ref = db.collection(SHARED ? 'shared' : 'users').doc(SHARED ? 'main' : user.uid);
    const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };

    let local = read(key);
    if (!local && !localStorage.getItem('schedio-legacy-claimed')) {      // plan you made before logins existed goes to the first account that signs in
      local = read('schedio-v3');
      if (local) localStorage.setItem('schedio-legacy-claimed', user.uid);
    }
    let cloud = null, cloudKnown = true;
    try { const snap = await ref.get(); cloud = snap.exists ? snap.data() : null; } catch (e) { cloudKnown = false; }
    if (!cloudKnown && !local) { await auth.signOut(); return msg('No internet. Connect once to load your plan on this device.', true); }

    const newer = cloud && (cloud._updated || 0) >= ((local && local._updated) || 0);
    window.SchedioAuth = { email: user.email, signOut: async () => { await Promise.race([flush(), new Promise((r) => setTimeout(r, 2500))]); await auth.signOut(); } };
    window.onSchedioSave = () => { clearTimeout(saveTimer); setSync('Saving…'); saveTimer = setTimeout(() => { saveTimer = null; push(); }, 700); };
    window.Schedio.boot(key, newer ? cloud : local);
    lock(false); busy(false); msg(''); $('#loginPw').value = '';

    // Live updates: whatever you change on another device shows up here, and the other way around.
    unsub = ref.onSnapshot((snap) => {
      if (snap.metadata.hasPendingWrites) return;                         // that's our own unsent change
      const mine = window.Schedio.state; if (!mine) return;
      if (!snap.exists) { if (!snap.metadata.fromCache) push(); return; } // brand new account: create its document
      const remote = snap.data(), ru = remote._updated || 0, mu = mine._updated || 0;
      if (ru > mu) { window.Schedio.apply(remote); setSync('Synced'); }
      else if (ru < mu && !snap.metadata.fromCache) push();
      else setSync(snap.metadata.fromCache ? '' : 'Synced');
    }, (err) => { console.warn(err); setSync('Sync problem'); });
  }

  auth.onAuthStateChanged(async (user) => {
    if (unsub) { unsub(); unsub = null; }
    clearTimeout(saveTimer); saveTimer = null;
    if (!user) {                                   // signed out (or never signed in)
      window.onSchedioSave = null; window.SchedioAuth = null; window.Schedio.stop(); ref = null;
      lock(true); busy(false); setSync('');
      if (msgEn.startsWith('Checking')) msg('');
      return;
    }
    if (!ALLOWED.includes((user.email || '').toLowerCase())) {   // any other account is thrown straight back out
      await auth.signOut(); return msg('Wrong email or password.', true);
    }
    try { await start(user); }
    catch (err) { console.error(err); msg('Something went wrong loading your plan. Reload and try again.', true); }
  });

  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });   // don't lose the last change when you switch apps
  window.addEventListener('offline', () => setSync('Offline: will sync later'));
  window.addEventListener('online', () => setSync('Syncing…'));
})();
