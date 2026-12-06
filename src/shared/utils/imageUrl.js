export const defaultImageBase = 'https://pub-bfa3749535d64e01a6e1da3d9aef1d2a.r2.dev/images'
const existingBucketFolders = { doctors: 'team', facilities: 'clinic', services: 'consultations' }

export function imageUrl(path) {
  const baseUrl = import.meta.env?.VITE_R2_IMAGES_URL?.trim().replace(/\/+$/, '') || '/images'
  if (baseUrl === defaultImageBase) {
    const folder = path.split('/', 1)[0]
    if (Object.hasOwn(existingBucketFolders, folder)) {
      return baseUrl + '/' + existingBucketFolders[folder] + path.slice(folder.length)
    }
  }
  return baseUrl + '/' + path
}
