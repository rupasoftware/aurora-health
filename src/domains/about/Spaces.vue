<script setup>
import { aboutSections, photos } from './content.js'
import { computed, shallowRef, useTemplateRef } from 'vue'
import GridSection from '../../shared/ui/GridSection.vue'

defineOptions({ name: 'AboutSpaces' })

// Placeholder image shared by every gallery item in the demo.
const placeholder = '/medics/placeholders/home-landscape.png'
const selected = shallowRef(0)
const activePhoto = computed(() => photos[selected.value])
const lightbox = useTemplateRef('lightbox')

function openPhoto(index) {
  selected.value = index
  lightbox.value.showModal()
}

// Move through the gallery and wrap around at both ends.
function stepPhoto(delta) {
  selected.value = (selected.value + delta + photos.length) % photos.length
}
</script>

<template>
  <GridSection
    class="about-section about-spaces"
    :title="aboutSections.spaces.title"
    :label="aboutSections.spaces.label"
    :description="aboutSections.spaces.description"
    grid-class="home-grid-three"
  >
    <!-- Gallery cards -->
    <article v-for="(photo, index) in photos" :key="photo.caption" class="card-surface about-space">
      <button
        type="button"
        class="ref-gallery-trigger"
        :aria-label="aboutSections.spaces.openPrefix + photo.caption"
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
      <!-- Native dialog used as a lightweight lightbox -->
      <Teleport to="body">
        <dialog ref="lightbox" class="medics-lightbox" :aria-label="aboutSections.spaces.galleryLabel">
          <button
            type="button"
            class="medics-dialog-close"
            :aria-label="aboutSections.spaces.closeLabel"
            @click="lightbox.close()"
          >
            ×
          </button>
          <img :src="placeholder" :alt="activePhoto.caption + aboutSections.spaces.imageAltSuffix" />
          <p class="medics-gallery-caption" aria-live="polite">{{ activePhoto.caption }}</p>
          <button type="button" :aria-label="aboutSections.spaces.previousLabel" @click="stepPhoto(-1)">
            ‹
          </button>
          <button type="button" :aria-label="aboutSections.spaces.nextLabel" @click="stepPhoto(1)">›</button>
        </dialog>
      </Teleport>
    </template>
  </GridSection>
</template>
