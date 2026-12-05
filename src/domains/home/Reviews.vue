<script setup>
import { homeSections, reviews } from './content.js'
import { shallowRef } from 'vue'

// Single-review carousel controlled by a row of buttons.
defineOptions({ name: 'HomeReviews' })

const selected = shallowRef(0)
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
        <h2 class="home-label">{{ homeSections.reviews.title }}</h2>
        <!-- The live region announces the selected review to screen readers. -->
        <div aria-live="polite" id="home-review-content">
          <figure class="ref-review">
            <blockquote>{{ reviews[selected].quote }}</blockquote>
            <figcaption>{{ reviews[selected].author }}</figcaption>
          </figure>
        </div>
      </div>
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
