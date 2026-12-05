<script setup>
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

<style scoped>
.home-service-card.icon-link-card { padding: var(--card-padding); }
.icon-link-card .home-service-icon { width: 43px; height: 43px; font-size: 20px; }
.icon-link-action {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  margin-top: auto;
  padding-top: 8px;
  color: var(--home-teal);
  font-weight: 800;
}
.home-service-card:is(:hover, :focus-visible) .icon-link-action {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.icon-link-row {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr) 21px;
  align-items: center;
  gap: 12px;
  padding: var(--icon-link-row-padding, 13px 8px);
  border-bottom: 1px solid #d7e7eb;
  line-height: 1.25;
  color: var(--ref-ink, var(--home-navy));
}
.icon-link-row:is(:hover, :focus-visible) {
  background: #d9eff2;
  border-bottom-color: transparent;
  border-radius: 8px;
}
.icon-link-row-icon, .icon-link-row-arrow {
  color: var(--home-teal);
  font-size: 19px;
  text-align: center;
}
.icon-link-row-arrow { opacity: 0; }
.icon-link-row:is(:hover, :focus-visible) .icon-link-row-arrow { opacity: 1; }
.icon-link-row small { display: block; color: var(--home-muted); margin-top: 5px; }
</style>
