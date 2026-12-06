<script setup>
import { breadcrumbsContent } from '../data/content.js'

// Props: the current page label and an optional parent link ({ to, label }).
defineOptions({ name: 'PageBreadcrumbs' })
defineProps({
  current: { type: String, required: true },
  parent: { type: Object, default: null },
})
</script>

<template>
  <nav class="clinic-crumbs" :aria-label="breadcrumbsContent.label">
    <RouterLink to="/">{{ breadcrumbsContent.home }}</RouterLink><span aria-hidden="true">/</span>
    <template v-if="parent">
      <RouterLink :to="parent.to">{{ parent.label }}</RouterLink><span aria-hidden="true">/</span>
    </template>
    <span aria-current="page">{{ current }}</span>
  </nav>
</template>
