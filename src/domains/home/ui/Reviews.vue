<script setup>
import { shallowRef } from 'vue'

defineOptions({ name: 'HomeReviews' })

const selected = shallowRef(0)
const reviews = [
  {
    quote: '“A apresentação da clínica me ajudou a entender quais serviços estão disponíveis.”',
    author: 'Visitante Exemplo 01',
  },
  {
    quote: '“O catálogo facilitou a busca pelas especialidades.”',
    author: 'Visitante Exemplo 02',
  },
  {
    quote: '“Encontrei com facilidade o horário de atendimento e o endereço de e-mail.”',
    author: 'Visitante Exemplo 03',
  },
]
</script>

<template>
  <section class="ref-reviews" id="example-reviews">
    <div class="home-wrap ref-review-grid">
      <div class="ref-review-media">
        <img
          class="home-portrait"
          src="/medics/placeholders/home-portrait.png"
          alt=""
          width="384"
          height="384"
          loading="lazy"
        /><span aria-hidden="true">“</span>
      </div>
      <div>
        <h2 class="home-label">Relatos ilustrativos de pacientes</h2>
        <div aria-live="polite" id="home-review-content">
          <figure class="ref-review">
            <blockquote>{{ reviews[selected].quote }}</blockquote>
            <figcaption>{{ reviews[selected].author }}</figcaption>
          </figure>
        </div>
      </div>
      <div class="ref-review-controls" aria-label="Escolher avaliação de exemplo">
        <button
          v-for="(review, index) in reviews"
          :key="review.author"
          type="button"
          :data-show-review="index"
          :aria-label="'Mostrar avaliação de exemplo ' + (index + 1)"
          :aria-pressed="index === selected"
          @click="selected = index"
        ></button>
      </div>
    </div>
  </section>
</template>
