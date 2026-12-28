/**
 * Web Crypto SHA-256 hashing helper for local sandbox authentication fallback.
 * Plain-text passwords are never persisted anywhere.
 */
export async function hashSecret(secret, salt = 'rudraksh-salt-v1') {
  const encoder = new TextEncoder()
  const data = encoder.encode(`${salt}:${secret}`)
  if (window?.crypto?.subtle) {
    const digest = await window.crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  }
  let hash = 2166136261
  const str = `${salt}:${secret}`
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return `fallback-${(hash >>> 0).toString(16)}`
}

export function generateSalt() {
  const bytes = new Uint8Array(12)
  window.crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}
