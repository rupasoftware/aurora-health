<script setup>
import { computed, shallowRef, useTemplateRef } from 'vue'
import GridSection from '../../../shared/ui/GridSection.vue'

defineOptions({ name: 'AboutSpaces' })

const placeholder = '/medics/placeholders/home-landscape.png'
const photos = [
  {
    caption: 'Recepção',
    icon: 'fa-user',
    description: 'Um espaço de acolhimento desde a chegada.',
  },
  {
    caption: 'Consultório',
    icon: 'fa-stethoscope',
    description: 'Ambiente reservado para consultas e avaliações.',
  },
  {
    caption: 'Sala de espera',
    icon: 'fa-clock-o',
    description: 'Conforto e tranquilidade antes da consulta.',
  },
]
const selected = shallowRef(0)
const activePhoto = computed(() => photos[selected.value])
const lightbox = useTemplateRef('lightbox')

function openPhoto(index) {
  selected.value = index
  lightbox.value.showModal()
}

function stepPhoto(delta) {
  selected.value = (selected.value + delta + photos.length) % photos.length
}
</script>

<template>
  <GridSection
    class="about-section about-spaces"
    title="Um ambiente pensado para você"
    label="Conheça nosso espaço"
    description="Conheça os espaços de atendimento da clínica fictícia."
    grid-class="home-grid-three"
  >
    <article v-for="(photo, index) in photos" :key="photo.caption" class="card-surface about-space">
      <button
        type="button"
        class="ref-gallery-trigger"
        :aria-label="'Abrir ' + photo.caption"
        @click="openPhoto(index)"
      >
        <img class="home-image" :src="placeholder" alt="" width="960" height="640" loading="lazy" />
      </button>
      <div class="about-space-copy">
        <i class="fa" :class="photo.icon" aria-hidden="true"></i>
        <div>
          <h3>{{ photo.caption }}</h3>
          <p>{{ photo.description }}</p>
        </div>
      </div>
    </article>
    <template #after>
      <Teleport to="body">
        <dialog ref="lightbox" class="medics-lightbox" aria-label="Galeria">
          <button
            type="button"
            class="medics-dialog-close"
            aria-label="Fechar galeria"
            @click="lightbox.close()"
          >
            ×
          </button>
          <img :src="placeholder" :alt="activePhoto.caption + ' imagem ilustrativa'" />
          <p class="medics-gallery-caption" aria-live="polite">{{ activePhoto.caption }}</p>
          <button type="button" aria-label="Foto anterior" @click="stepPhoto(-1)">‹</button>
          <button type="button" aria-label="Próxima foto" @click="stepPhoto(1)">›</button>
        </dialog>
      </Teleport>
    </template>
  </GridSection>
</template>
