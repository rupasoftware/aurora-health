<script setup>
import { notFoundContent } from '../data/content.js'

// Fallback page rendered for unmatched routes.
defineOptions({ name: 'NotFoundPage' })
</script>

<template>
  <main id="home-content">
    <section class="home-wrap medics-not-found">
      <h1>{{ notFoundContent.title }}</h1>
      <p>{{ notFoundContent.description }}</p>
      <RouterLink class="home-button" to="/">{{ notFoundContent.action }}</RouterLink>
    </section>
  </main>
</template>

<style scoped lang="scss" src="../styles/pages/_not-found.scss"></style>
