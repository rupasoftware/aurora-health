export const defaultImageBase = 'https://pub-bfa3749535d64e01a6e1da3d9aef1d2a.r2.dev/images'

export function imageUrl(path) {
  const baseUrl = import.meta.env?.VITE_R2_IMAGES_URL?.trim().replace(/\/+$/, '') || defaultImageBase
  return baseUrl + '/' + path
}
