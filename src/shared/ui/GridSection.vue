<script setup>
import { useId } from 'vue'

// Section wrapper with an optional label/description and a named "after" slot.
defineProps({
  title: { type: String, required: true },
  label: { type: String, default: '' },
  description: { type: String, default: '' },
  headingId: { type: String, default: '' },
  gridClass: { type: String, required: true },
})

// Fallback id so sections without an explicit heading id stay accessible.
const generatedId = useId()
</script>

<template>
  <section :aria-labelledby="headingId || generatedId">
    <div class="home-wrap">
      <div class="home-section-intro">
        <p v-if="label" class="home-label">{{ label }}</p>
        <h2 :id="headingId || generatedId">{{ title }}</h2>
        <p v-if="description">{{ description }}</p>
      </div>
      <slot name="before" />
      <div class="home-grid" :class="gridClass">
        <slot />
      </div>
      <slot name="after" />
    </div>
  </section>
</template>
