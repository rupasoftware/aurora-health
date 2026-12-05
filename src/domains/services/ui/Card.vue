<script setup>
import IconLink from '../../../shared/ui/IconLink.vue'
defineOptions({ name: 'ServiceCard' })
defineProps({
  service: { type: Object, required: true },
})
</script>

<template>
  <IconLink
    :to="'/servicos/detalhes/' + service.id"
    :icon="service.icon"
    :title="service.label"
    :description="service.summary"
    action="Explorar o serviço"
  />
</template>
