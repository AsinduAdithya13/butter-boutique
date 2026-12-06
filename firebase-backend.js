/* ==========================================================================
   Butter Boutique — Super-Security Firebase Cloud Firestore & Auth Backend
   Project: butter-boutique-lk (Region: asia-south1)
   - Zero-Trust Anonymous Auth JWT per customer session (request.auth.uid)
   - Strict client-side & server-side schema validation matching firestore.rules
   - Cryptographic Order / Inquiry Reference IDs (crypto.getRandomValues)
   - Real-time order & custom cake inquiry status tracking (onSnapshot)
   ========================================================================== */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAoqVs3M5YWUoNiM_ROKw4UeDcNPgGtrRY',
  authDomain: 'butter-boutique-lk.firebaseapp.com',
  projectId: 'butter-boutique-lk',
  storageBucket: 'butter-boutique-lk.firebasestorage.app',
  messagingSenderId: '715173097492',
  appId: '1:715173097492:web:5aeec89868b02a37ad3701',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let currentUser = null;
let authReadyResolve = null;
const authReadyPromise = new Promise((resolve) => {
  authReadyResolve = resolve;
});

let unsubOrders = null;
let unsubInquiries = null;

// Cryptographically secure uppercase alphanumeric code generator
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function cryptoCode(length = 8) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return out;
}

function generateOrderRef() {
  return `BB-ORD-${cryptoCode(8)}`;
}

function generateInquiryRef() {
  return `BB-CC-${cryptoCode(8)}`;
}

function cleanStr(val, maxLen) {
  return String(val ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function cleanPhone(val) {
  return String(val ?? '')
    .replace(/[^+0-9 ()-]/g, '')
    .trim()
    .slice(0, 20);
}

// Automatically authenticate session via Firebase Anonymous Auth
let signingInPromise = null;
async function ensureSignedIn() {
  if (auth.currentUser) {
    currentUser = auth.currentUser;
    return currentUser;
  }
  if (!signingInPromise) {
    signingInPromise = signInAnonymously(auth)
      .then((cred) => {
        currentUser = cred.user;
        return currentUser;
      })
      .finally(() => {
        signingInPromise = null;
      });
  }
  return signingInPromise;
}

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
    if (authReadyResolve) {
      authReadyResolve(user);
      authReadyResolve = null;
    }
    window.dispatchEvent(
      new CustomEvent('bb:auth-ready', { detail: { uid: user.uid } })
    );
  } else {
    ensureSignedIn().catch((err) => {
      console.warn('[ButterBoutiqueDB] Auth init deferred:', err?.code || err?.message);
      if (authReadyResolve) {
        authReadyResolve(null);
        authReadyResolve = null;
      }
    });
  }
});

// Save Order to Cloud Firestore (`orders/{orderRef}`)
async function saveOrder({
  orderType,
  customerName,
  customerPhone,
  deliveryAddress,
  notes,
  cartItems,
}) {
  const user = await ensureSignedIn();
  if (!user) {
    return { ok: false, error: 'Unable to verify secure session.' };
  }

  const validTypes = ['Delivery', 'Takeaway', 'Dine-in'];
  const safeType = validTypes.includes(orderType) ? orderType : 'Delivery';
  const safeName = cleanStr(customerName, 80);
  const safePhone = cleanPhone(customerPhone);
  const safeAddress =
    safeType === 'Delivery' ? cleanStr(deliveryAddress, 240) : '';
  const safeNotes = cleanStr(notes, 300);

  if (safeName.length < 2) {
    return { ok: false, error: 'Please enter a valid name (at least 2 characters).' };
  }
  if (!/^[+0-9 ()-]{7,20}$/.test(safePhone)) {
    return { ok: false, error: 'Please enter a valid contact number (7–20 digits).' };
  }
  if (safeType === 'Delivery' && safeAddress.length < 5) {
    return {
      ok: false,
      error: 'Please enter a Colombo delivery address (at least 5 characters) for Delivery orders.',
    };
  }

  if (!Array.isArray(cartItems) || cartItems.length === 0 || cartItems.length > 30) {
    return { ok: false, error: 'Order must contain between 1 and 30 line items.' };
  }

  const sanitizedItems = cartItems.map((it) => {
    const qty = Math.max(1, Math.min(50, Math.round(Number(it.qty) || 1)));
    const unitPriceLkr = Math.max(100, Math.round(Number(it.price) || 0));
    return {
      id: cleanStr(it.id, 60),
      name: cleanStr(it.name, 90),
      variant: cleanStr(it.variant, 60),
      qty,
      unitPriceLkr,
      lineTotalLkr: qty * unitPriceLkr,
    };
  });

  const itemCount = sanitizedItems.reduce((sum, it) => sum + it.qty, 0);
  const subtotalLkr = sanitizedItems.reduce((sum, it) => sum + it.lineTotalLkr, 0);

  if (itemCount < 1 || itemCount > 100) {
    return { ok: false, error: 'Total item quantity must be between 1 and 100.' };
  }
  if (subtotalLkr < 600 || subtotalLkr > 500000) {
    return { ok: false, error: 'Order total is outside valid online checkout limits.' };
  }

  const orderRef = generateOrderRef();
  const payload = {
    orderRef,
    ownerUid: user.uid,
    status: 'pending',
    orderType: safeType,
    customerName: safeName,
    customerPhone: safePhone,
    deliveryAddress: safeAddress,
    notes: safeNotes,
    items: sanitizedItems,
    itemCount,
    subtotalLkr,
    currency: 'LKR',
    source: 'web_storefront',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'orders', orderRef), payload);
    return { ok: true, orderRef, uid: user.uid, subtotalLkr, itemCount };
  } catch (err) {
    console.error('[ButterBoutiqueDB] saveOrder error:', err);
    return {
      ok: false,
      error: err?.code === 'permission-denied'
        ? 'Security validation rejected this order. Please double-check your details.'
        : 'Could not reach secure order server. Please check your connection.',
    };
  }
}

// Save Custom Cake Inquiry to Cloud Firestore (`customInquiries/{inquiryRef}`)
async function saveCustomInquiry({
  occasion,
  flavor,
  weight,
  eventDate,
  cakeMessage,
  customerName,
  customerPhone,
  notes,
}) {
  const user = await ensureSignedIn();
  if (!user) {
    return { ok: false, error: 'Unable to verify secure session.' };
  }

  const safeOccasion = cleanStr(occasion, 80);
  const safeFlavor = cleanStr(flavor, 80);
  const safeWeight = cleanStr(weight, 60);
  const safeDate = cleanStr(eventDate, 10);
  const safeCakeMessage = cleanStr(cakeMessage, 100);
  const safeName = cleanStr(customerName, 80);
  const safePhone = cleanPhone(customerPhone);
  const safeNotes = cleanStr(notes, 600);

  if (safeOccasion.length < 2 || safeFlavor.length < 2 || safeWeight.length < 2) {
    return { ok: false, error: 'Please select Occasion, Flavor, and Cake Weight.' };
  }
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(safeDate)) {
    return { ok: false, error: 'Please choose a valid Event Date.' };
  }
  if (safeName.length < 2 || !/^[+0-9 ()-]{7,20}$/.test(safePhone)) {
    return { ok: false, error: 'Please enter a valid Name and Contact Number.' };
  }

  const inquiryRef = generateInquiryRef();
  const payload = {
    inquiryRef,
    ownerUid: user.uid,
    status: 'new',
    occasion: safeOccasion,
    flavor: safeFlavor,
    weight: safeWeight,
    eventDate: safeDate,
    cakeMessage: safeCakeMessage,
    customerName: safeName,
    customerPhone: safePhone,
    notes: safeNotes,
    source: 'web_storefront',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'customInquiries', inquiryRef), payload);
    return { ok: true, inquiryRef, uid: user.uid };
  } catch (err) {
    console.error('[ButterBoutiqueDB] saveCustomInquiry error:', err);
    return {
      ok: false,
      error: err?.code === 'permission-denied'
        ? 'Security validation rejected this inquiry. Please verify your details.'
        : 'Could not reach secure server. Please check your connection.',
    };
  }
}

  // Subscribe to current customer's own Orders & Custom Cake Inquiries in real time
async function subscribeMyActivity({ onOrders, onInquiries, onError }) {
  let user = auth.currentUser || currentUser;
  if (!user) {
    user = await ensureSignedIn().catch(() => null);
  }
  if (!user) return () => {};

  if (unsubOrders) unsubOrders();
  if (unsubInquiries) unsubInquiries();

  const sortNewest = (a, b) => {
    const ta = a.createdAt && typeof a.createdAt.toMillis === 'function' ? a.createdAt.toMillis() : Date.now();
    const tb = b.createdAt && typeof b.createdAt.toMillis === 'function' ? b.createdAt.toMillis() : Date.now();
    return tb - ta;
  };

  // Uses built-in single-field ownerUid index for instant availability & strict owner isolation
  const ordersQ = query(
    collection(db, 'orders'),
    where('ownerUid', '==', user.uid),
    limit(25)
  );

  const inquiriesQ = query(
    collection(db, 'customInquiries'),
    where('ownerUid', '==', user.uid),
    limit(25)
  );

  unsubOrders = onSnapshot(
    ordersQ,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortNewest);
      if (onOrders) onOrders(list);
    },
    (err) => {
      console.warn('[ButterBoutiqueDB] orders snapshot warning:', err?.code);
      if (onError) onError(err);
    }
  );

  unsubInquiries = onSnapshot(
    inquiriesQ,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(sortNewest);
      if (onInquiries) onInquiries(list);
    },
    (err) => {
      console.warn('[ButterBoutiqueDB] inquiries snapshot warning:', err?.code);
      if (onError) onError(err);
    }
  );

  return () => {
    if (unsubOrders) unsubOrders();
    if (unsubInquiries) unsubInquiries();
  };
}

// Secure single-record lookup (only succeeds for the authenticated owner's own ref)
async function lookupOwnRecord(refId) {
  const user = await ensureSignedIn();
  if (!user) return { ok: false, error: 'Session unavailable.' };

  const cleanRef = cleanStr(refId, 24).toUpperCase();
  let colName = null;
  if (/^BB-ORD-[A-Z0-9]{6,12}$/.test(cleanRef)) {
    colName = 'orders';
  } else if (/^BB-CC-[A-Z0-9]{6,12}$/.test(cleanRef)) {
    colName = 'customInquiries';
  } else {
    return {
      ok: false,
      error: 'Enter a valid reference ID (e.g., BB-ORD-XXXXXXXX or BB-CC-XXXXXXXX).',
    };
  }

  try {
    const snap = await getDoc(doc(db, colName, cleanRef));
    if (!snap.exists()) {
      return { ok: false, error: `No record found for ${cleanRef} in this session.` };
    }
    return { ok: true, type: colName === 'orders' ? 'order' : 'inquiry', data: snap.data() };
  } catch (err) {
    return {
      ok: false,
      error:
        err?.code === 'permission-denied'
          ? 'Access denied — for customer privacy, only the device that placed this order can track it.'
          : 'Unable to look up reference right now.',
    };
  }
}

window.ButterBoutiqueDB = {
  projectId: firebaseConfig.projectId,
  ensureSignedIn,
  saveOrder,
  saveCustomInquiry,
  subscribeMyActivity,
  lookupOwnRecord,
  getCurrentUid: () => currentUser?.uid || auth.currentUser?.uid || null,
};
