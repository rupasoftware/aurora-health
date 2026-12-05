<script setup>
import { doctors } from '../../doctors/domain/doctors.js'
import { onMounted, onUnmounted, shallowRef, useTemplateRef } from 'vue'
import { scrollMotion } from '../../../shared/ui/scrollMotion.js'

defineOptions({ name: 'HomeDoctors' })

const track = useTemplateRef('track')
const atStart = shallowRef(true)
const atEnd = shallowRef(false)
let observer

function updateControls() {
  const { scrollLeft, clientWidth, scrollWidth } = track.value
  const gutter = parseFloat(getComputedStyle(track.value).scrollPaddingInlineStart) || 0
  atStart.value = scrollLeft <= gutter + 1
  atEnd.value = scrollLeft + clientWidth >= scrollWidth - gutter - 1
}

function scrollCards(direction) {
  const gap = parseFloat(getComputedStyle(track.value).columnGap) || 0
  const width = track.value.firstElementChild.getBoundingClientRect().width + gap
  const visibleCards = Math.max(1, Math.floor((track.value.clientWidth + gap) / width))
  track.value.scrollBy({ left: direction * visibleCards * width, behavior: scrollMotion() })
}

onMounted(() => {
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
        <p class="home-label">A nossa equipe</p>
        <h2 id="ref-team-title">Conheçam nossos médicos</h2>
        <p>Navegue por perfis fictícios por especialidade.</p>
        <RouterLink class="home-button ref-button-light" to="/medicos">Ver todos os médicos →</RouterLink>
      </div>
      <ul
        class="ref-doctor-track"
        id="home-doctor-track"
        ref="track"
        @scroll.passive="updateControls"
        aria-label="Perfis médicos ilustrativos"
      >
        <li v-for="doctor in doctors" :key="doctor.id">
          <RouterLink class="ref-doctor-card" :to="'/medicos/detalhes/' + doctor.id">
            <img
              class="home-portrait"
              src="/medics/placeholders/home-portrait.png"
              alt=""
              width="384"
              height="384"
              loading="lazy"
            />
            <span
              ><strong>{{ doctor.label }}</strong
              ><small>{{ doctor.specialty }}</small></span
            >
          </RouterLink>
        </li>
      </ul>
      <div class="ref-doctor-controls" aria-label="Perfis médicos de rolagem">
        <button
          type="button"
          data-doctor-step="-1"
          :disabled="atStart"
          @click="scrollCards(-1)"
          aria-controls="home-doctor-track"
          aria-label="Perfis anteriores"
        >
          ‹
        </button>
        <button
          type="button"
          data-doctor-step="1"
          :disabled="atEnd"
          @click="scrollCards(1)"
          aria-controls="home-doctor-track"
          aria-label="Próximos perfis"
        >
          ›
        </button>
      </div>
    </div>
  </section>
</template>
