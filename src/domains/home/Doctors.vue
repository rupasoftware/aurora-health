<script setup>
import { doctors } from '../doctors/content.js'
import { homeSections } from './content.js'
import DoctorCard from '../doctors/Card.vue'
import { onMounted, onUnmounted, shallowRef, useTemplateRef } from 'vue'
import { scrollMotion } from '../../shared/ui/scrollMotion.js'

defineOptions({ name: 'HomeDoctors' })

const track = useTemplateRef('track')
const atStart = shallowRef(true)
const atEnd = shallowRef(false)
let observer

// Read a computed CSS length (px) and fall back to 0 when it is not numeric.
function cssPixels(element, property) {
  return parseFloat(getComputedStyle(element)[property]) || 0
}

// Enable/disable the arrows based on the current scroll range.
function updateControls() {
  const { scrollLeft, clientWidth, scrollWidth } = track.value
  const gutter = cssPixels(track.value, 'scrollPaddingInlineStart')
  atStart.value = scrollLeft <= gutter + 1
  atEnd.value = scrollLeft + clientWidth >= scrollWidth - gutter - 1
}

// Scroll by whole cards so the track never stops mid-card.
function scrollCards(direction) {
  const gap = cssPixels(track.value, 'columnGap')
  const width = track.value.firstElementChild.getBoundingClientRect().width + gap
  const visibleCards = Math.max(1, Math.floor((track.value.clientWidth + gap) / width))
  track.value.scrollBy({ left: direction * visibleCards * width, behavior: scrollMotion() })
}

onMounted(() => {
  // Recompute the arrow state whenever the track is resized.
  observer = new ResizeObserver(updateControls)
  observer.observe(track.value)
  updateControls()
})
onUnmounted(() => observer.disconnect())
</script>

<template>
  <section class="ref-team" aria-labelledby="ref-team-title">
    <div class="home-wrap ref-team-grid">
      <div>
        <p class="home-label">{{ homeSections.team.label }}</p>
        <h2 id="ref-team-title">{{ homeSections.team.title }}</h2>
        <p>{{ homeSections.team.description }}</p>
        <RouterLink class="home-button ref-button-light" to="/medicos"
          >{{ homeSections.team.action }} →</RouterLink
        >
      </div>
      <!-- Scrollable list of compact doctor cards -->
      <ul
        class="ref-doctor-track"
        id="home-doctor-track"
        ref="track"
        @scroll.passive="updateControls"
        :aria-label="homeSections.team.trackLabel"
      >
        <li v-for="doctor in doctors" :key="doctor.id">
          <DoctorCard :doctor="doctor" compact />
        </li>
      </ul>
      <div class="ref-doctor-controls" :aria-label="homeSections.team.controlsLabel">
        <button
          type="button"
          data-doctor-step="-1"
          :disabled="atStart"
          @click="scrollCards(-1)"
          aria-controls="home-doctor-track"
          :aria-label="homeSections.team.previousLabel"
        >
          ‹
        </button>
        <button
          type="button"
          data-doctor-step="1"
          :disabled="atEnd"
          @click="scrollCards(1)"
          aria-controls="home-doctor-track"
          :aria-label="homeSections.team.nextLabel"
        >
          ›
        </button>
      </div>
    </div>
  </section>
</template>
