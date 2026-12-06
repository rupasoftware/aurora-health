<script setup>
// Link card with an icon, title, description, and optional action label.
// `compact` renders the horizontal list variant used on the home page.
defineProps({
  to: { type: [String, Object], required: true },
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  action: { type: String, default: '' },
  compact: Boolean,
})
</script>

<template>
  <RouterLink
    :to="to"
    :class="{
      'card-surface home-service-card icon-link-card': !compact,
      'icon-link-row': compact,
    }"
  >
    <span :class="compact ? 'icon-link-row-icon' : 'home-service-icon'">
      <i class="fa" :class="icon" aria-hidden="true"></i>
    </span>
    <span v-if="compact"><strong>{{ title }}</strong><small>{{ description }}</small></span>
    <template v-else>
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </template>
    <span
      :class="compact ? 'icon-link-row-arrow' : 'icon-link-action'"
      :aria-hidden="action ? undefined : true"
    >
      <template v-if="action">{{ action }}</template>
      <span aria-hidden="true">&rarr;</span>
    </span>
  </RouterLink>
</template>

<style scoped lang="scss" src="../styles/components/_icon-link.scss"></style>
