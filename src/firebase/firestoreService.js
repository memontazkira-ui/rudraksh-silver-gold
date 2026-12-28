import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from './config'

export async function fetchCollection(name) {
  if (!isFirebaseConfigured || !db) return null
  const snap = await getDocs(collection(db, name))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function upsertDocument(collectionName, id, payload) {
  if (!isFirebaseConfigured || !db) return
  const cleanPayload = { ...payload }
  delete cleanPayload.password
  delete cleanPayload.passwordHash
  await setDoc(
    doc(db, collectionName, String(id)),
    {
      ...cleanPayload,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  )
}

export async function removeDocument(collectionName, id) {
  if (!isFirebaseConfigured || !db) return
  await deleteDoc(doc(db, collectionName, String(id)))
}

export async function syncCartToFirestore(userId, items) {
  if (!isFirebaseConfigured || !db || !userId) return
  await setDoc(
    doc(db, 'carts', String(userId)),
    {
      customerId: userId,
      items,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  )
}
