<script setup>
import { onMounted, onUnmounted, shallowRef } from 'vue'
import { scrollMotion } from '../utils/scrollMotion.js'
import { scrollTopContent } from '../data/content.js'

// Floating button that appears after the visitor scrolls down the page.
const visible = shallowRef(false)

function updateVisibility() {
  visible.value = window.scrollY > 220
}

function goToTop() {
  window.scrollTo({ top: 0, behavior: scrollMotion() })
}

onMounted(() => {
  window.addEventListener('scroll', updateVisibility, { passive: true })
  updateVisibility()
})
onUnmounted(() => window.removeEventListener('scroll', updateVisibility))
</script>

<template>
  <button
    type="button"
    class="scroll-to-top"
    :class="{ 'medics-visible': visible }"
    :aria-label="scrollTopContent.label"
    @click="goToTop"
  >
    <span class="fa fa-chevron-circle-up" aria-hidden="true"></span>
  </button>
</template>
