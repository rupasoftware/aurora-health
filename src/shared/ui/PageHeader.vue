<script setup>
import PageBreadcrumbs from './Breadcrumbs.vue'

// Page hero with breadcrumbs, a title, an optional description, and a default slot.
defineProps({
  title: { type: String, required: true },
  current: { type: String, default: '' },
  description: { type: String, default: '' },
  parent: { type: Object, default: null },
})
</script>

<template>
  <section class="home-hero clinic-inner-hero">
    <div class="home-wrap clinic-inner-hero-grid" data-enter>
      <div>
        <PageBreadcrumbs :current="current || title" :parent="parent" />
        <h1>{{ title }}</h1>
        <p v-if="description" class="home-lead">{{ description }}</p>
        <slot />
      </div>
    </div>
  </section>
</template>
