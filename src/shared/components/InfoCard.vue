<script setup>
// Non-interactive card with an icon and descriptive text.
defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
})
</script>

<template>
  <article class="card-surface info-card">
    <span class="home-service-icon"><i class="fa" :class="icon" aria-hidden="true"></i></span>
    <div>
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </div>
  </article>
</template>

<style scoped lang="scss" src="../styles/components/_info-card.scss"></style>
