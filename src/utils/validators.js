export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())
}

export function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(String(phone || '').replace(/[\s+-]/g, '').slice(-10))
}

export function isValidPincode(pin) {
  return /^\d{6}$/.test(String(pin || '').trim())
}

export function validatePassword(password) {
  const val = String(password || '')
  if (val.length < 8) return 'Password must be at least 8 characters long.'
  if (!/[A-Z]/.test(val)) return 'Include at least one uppercase letter.'
  if (!/[0-9]/.test(val)) return 'Include at least one number.'
  return ''
}

export function validateRequired(fields) {
  const errors = {}
  Object.entries(fields).forEach(([key, { value, label, type }]) => {
    const trimmed = String(value ?? '').trim()
    if (!trimmed) {
      errors[key] = `${label} is required.`
      return
    }
    if (type === 'email' && !isValidEmail(trimmed)) {
      errors[key] = 'Enter a valid email address.'
    } else if (type === 'phone' && !isValidPhone(trimmed)) {
      errors[key] = 'Enter a valid 10-digit Indian mobile number.'
    } else if (type === 'pincode' && !isValidPincode(trimmed)) {
      errors[key] = 'Enter a valid 6-digit PIN code.'
    } else if (type === 'number' && (Number.isNaN(Number(trimmed)) || Number(trimmed) < 0)) {
      errors[key] = `${label} must be a valid non-negative number.`
    }
  })
  return errors
}
