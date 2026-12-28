import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db, isFirebaseConfigured } from './config'
import { generateSalt, hashSecret } from '../utils/crypto'

const LOCAL_CRED_KEY = 'rudraksh_auth_verifiers_v1'
const LOCAL_SESSION_KEY = 'rudraksh_active_session_v1'

function readVerifiers() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_CRED_KEY) || '{}')
  } catch {
    return {}
  }
}

function writeVerifiers(map) {
  localStorage.setItem(LOCAL_CRED_KEY, JSON.stringify(map))
}

export async function registerCustomer({ name, email, phone, password }) {
  const cleanEmail = email.trim().toLowerCase()
  if (isFirebaseConfigured && auth && db) {
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password)
    await updateProfile(cred.user, { displayName: name.trim() })
    const profile = {
      uid: cred.user.uid,
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      tier: 'Silver Patron',
      loyaltyPoints: 250,
      addresses: [],
      createdAt: serverTimestamp(),
    }
    await setDoc(doc(db, 'customers', cred.user.uid), profile)
    return profile
  }

  const verifiers = readVerifiers()
  if (verifiers[cleanEmail]) {
    throw new Error('An account with this email already exists.')
  }
  const salt = generateSalt()
  const verifier = await hashSecret(password, salt)
  const uid = `cust-${Date.now()}`
  verifiers[cleanEmail] = { uid, name: name.trim(), email: cleanEmail, phone: phone.trim(), salt, verifier }
  writeVerifiers(verifiers)

  const sessionUser = {
    uid,
    name: name.trim(),
    email: cleanEmail,
    phone: phone.trim(),
    tier: 'Silver Patron',
    loyaltyPoints: 250,
    addresses: [],
    createdAt: new Date().toISOString(),
  }
  localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionUser))
  return sessionUser
}

export async function loginCustomer({ email, password }) {
  const cleanEmail = email.trim().toLowerCase()
  if (isFirebaseConfigured && auth && db) {
    const cred = await signInWithEmailAndPassword(auth, cleanEmail, password)
    const snap = await getDoc(doc(db, 'customers', cred.user.uid))
    if (snap.exists()) {
      return { uid: cred.user.uid, ...snap.data() }
    }
    return {
      uid: cred.user.uid,
      name: cred.user.displayName || cleanEmail.split('@')[0],
      email: cleanEmail,
      phone: '',
      tier: 'Silver Patron',
      loyaltyPoints: 0,
      addresses: [],
    }
  }

  const verifiers = readVerifiers()
  const record = verifiers[cleanEmail]
  if (!record) {
    throw new Error('No customer account found with that email.')
  }
  const candidate = await hashSecret(password, record.salt)
  if (candidate !== record.verifier) {
    throw new Error('Invalid email or password.')
  }
  const sessionUser = {
    uid: record.uid,
    name: record.name,
    email: record.email,
    phone: record.phone,
    tier: 'Gold Patron',
    loyaltyPoints: 650,
    addresses: [],
  }
  localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(sessionUser))
  return sessionUser
}

export async function verifyAdminCredentials({ email, password, employees = [] }) {
  const cleanEmail = email.trim().toLowerCase()
  if (isFirebaseConfigured && auth && db) {
    const cred = await signInWithEmailAndPassword(auth, cleanEmail, password)
    const adminSnap = await getDoc(doc(db, 'admins', cred.user.uid))
    if (!adminSnap.exists() || adminSnap.data()?.active !== true) {
      await signOut(auth)
      throw new Error('Access denied: This account does not hold an active RUDRAKSH admin role.')
    }
    return {
      uid: cred.user.uid,
      email: cleanEmail,
      ...adminSnap.data(),
    }
  }

  // Sandbox mode: verifies against registered verifier or creates a verified role session for active listed staff
  const staff = employees.find((emp) => emp.email.toLowerCase() === cleanEmail && emp.active)
  if (!staff) {
    throw new Error('Access denied: No active staff or admin role found for this email.')
  }
  const verifiers = readVerifiers()
  const existing = verifiers[`admin:${cleanEmail}`]
  if (existing) {
    const candidate = await hashSecret(password, existing.salt)
    if (candidate !== existing.verifier) {
      throw new Error('Invalid administrator credentials.')
    }
  } else {
    if (String(password || '').length < 8) {
      throw new Error('Password must be at least 8 characters.')
    }
    const salt = generateSalt()
    const verifier = await hashSecret(password, salt)
    verifiers[`admin:${cleanEmail}`] = { uid: staff.uid, salt, verifier }
    writeVerifiers(verifiers)
  }
  return staff
}

export async function logoutAll() {
  if (isFirebaseConfigured && auth) {
    await signOut(auth)
  }
  localStorage.removeItem(LOCAL_SESSION_KEY)
}

export function subscribeAuth(callback) {
  if (isFirebaseConfigured && auth) {
    return onAuthStateChanged(auth, callback)
  }
  try {
    const saved = JSON.parse(localStorage.getItem(LOCAL_SESSION_KEY) || 'null')
    callback(saved)
  } catch {
    callback(null)
  }
  return () => {}
}

export function getSavedSandboxSession() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_SESSION_KEY) || 'null')
  } catch {
    return null
  }
}
