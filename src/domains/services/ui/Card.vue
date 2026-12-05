<script setup>

defineOptions({ name: 'ServiceCard' })
defineProps({
  service: { type: Object, required: true },
})
</script>

<template>
  <RouterLink class="home-service-card clinic-service-rich-card" :to="'/servicos/detalhes/' + service.id">
    <div class="clinic-service-card-heading">
      <span class="home-service-icon"><i class="fa" :class="service.icon" aria-hidden="true"></i></span>
      <span>{{ service.category }}</span>
    </div>
    <h3>{{ service.label }}</h3>
    <p>{{ service.summary }}</p>
    <span class="clinic-service-card-action"> Explorar o serviço <span aria-hidden="true">→</span> </span>
  </RouterLink>
</template>
