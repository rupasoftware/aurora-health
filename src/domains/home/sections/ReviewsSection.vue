<script setup>
import { homeSections, reviews } from '../data/content.js'
import { shallowRef } from 'vue'

// Single-review carousel controlled by a row of buttons.
defineOptions({ name: 'HomeReviews' })

const selected = shallowRef(0)
</script>

<template>
  <section class="ref-reviews" id="example-reviews" :aria-label="homeSections.reviews.title">
    <div class="home-wrap ref-review-grid">
      <figure class="ref-review" aria-live="polite" id="home-review-content">
        <blockquote>{{ reviews[selected].quote }}</blockquote>
        <figcaption>
          <i class="fa fa-user-circle" aria-hidden="true"></i>
          <span>{{ reviews[selected].author }}<small>Relato ilustrativo</small></span>
        </figcaption>
      </figure>
      <div class="ref-review-controls" :aria-label="homeSections.reviews.controlsLabel">
        <button
          v-for="(review, index) in reviews"
          :key="review.author"
          type="button"
          :data-show-review="index"
          :aria-label="homeSections.reviews.itemLabel + ' ' + (index + 1)"
          :aria-pressed="index === selected"
          @click="selected = index"
        ></button>
      </div>
    </div>
  </section>
</template>
