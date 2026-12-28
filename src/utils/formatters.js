export function formatINR(amount) {
  const num = Number(amount) || 0
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num)
}

export function formatWeight(grams) {
  const num = Number(grams) || 0
  return `${num.toFixed(2)} g`
}

export function formatDate(value) {
  if (!value) return '—'
  const date = typeof value === 'string' || typeof value === 'number'
    ? new Date(value)
    : value?.toDate?.() || new Date()
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function calculatePriceBreakup(product) {
  const metalValue = Math.round((product.netWeight || 4) * (product.ratePerGram || 7250))
  const stoneValue = Math.round(product.stoneValue || 0)
  const makingCharges = Math.round(product.makingCharges ?? metalValue * 0.12)
  const subTotal = product.price ? Math.round(product.price / 1.03) : metalValue + stoneValue + makingCharges
  const gst = Math.round(subTotal * 0.03)
  const total = product.price || subTotal + gst
  return {
    metalValue: product.price ? Math.max(0, subTotal - stoneValue - makingCharges) : metalValue,
    stoneValue,
    makingCharges,
    subTotal,
    gst,
    total,
  }
}
