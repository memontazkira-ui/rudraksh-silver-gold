import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { storage, isFirebaseConfigured } from './config'

export async function uploadMediaFile(file, folder = 'products') {
  if (!file) throw new Error('No file selected.')
  if (!file.type.startsWith('image/')) {
    throw new Error('Only image files (JPG, PNG, WEBP) are supported.')
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Image size must be under 5 MB.')
  }

  if (isFirebaseConfigured && storage) {
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`
    const storageRef = ref(storage, `${folder}/${safeName}`)
    await uploadBytes(storageRef, file)
    return getDownloadURL(storageRef)
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Could not read selected image file.'))
    reader.readAsDataURL(file)
  })
}
