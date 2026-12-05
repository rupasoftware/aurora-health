// Respect the visitor's reduced-motion preference when scrolling.
export function scrollMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
}
