<script setup>
import IconLink from '@/shared/components/IconLink.vue'
import { serviceCardContent } from '../data/services.js'

// Service summary card backed by the shared IconLink component.
defineOptions({ name: 'ServiceCard' })
defineProps({
  service: { type: Object, required: true },
})
</script>

<template>
  <IconLink
    :to="'/servicos/detalhes/' + service.slug"
    :icon="service.icon"
    :title="service.label"
    :description="service.summary"
    :action="serviceCardContent.action"
  />
</template>
