<script setup>
import { computed, shallowRef, useTemplateRef } from 'vue'

defineOptions({ name: 'HomeGallery' })

const photos = [
  {
    source: '/medics/placeholders/home-landscape.png',
    caption: 'Recepção',
  },
  {
    source: '/medics/placeholders/home-landscape.png',
    caption: 'Consultório',
  },
  {
    source: '/medics/placeholders/home-landscape.png',
    caption: 'Sala de diagnóstico',
  },
  {
    source: '/medics/placeholders/home-landscape.png',
    caption: 'Sala de fisioterapia',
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
  <section class="home-gallery ref-gallery">
    <div class="home-wrap ref-gallery-grid">
      <div>
        <p class="home-label">Nossa galeria</p>
        <h2>Conheça os espaços da clínica</h2>
        <p>Veja imagens ilustrativas dos espaços da clínica.</p>
      </div>
      <div class="ref-gallery-images">
        <figure v-for="(photo, index) in photos" :key="photo.caption" class="home-gallery-item">
          <button
            type="button"
            class="ref-gallery-trigger"
            data-medics-gallery
            :aria-label="'Abrir ' + photo.caption"
            @click="openPhoto(index)"
          >
            <img class="medic-galery" :src="photo.source" alt="" width="960" height="640" loading="lazy" />
          </button>
          <figcaption>{{ photo.caption }}</figcaption>
        </figure>
      </div>
    </div>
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
        <img :src="activePhoto.source" :alt="activePhoto.caption + ' imagem ilustrativa'" />
        <p class="medics-gallery-caption" aria-live="polite">{{ activePhoto.caption }}</p>
        <button type="button" aria-label="Foto anterior" @click="stepPhoto(-1)">‹</button>
        <button type="button" aria-label="Próxima foto" @click="stepPhoto(1)">›</button>
      </dialog>
    </Teleport>
  </section>
</template>
