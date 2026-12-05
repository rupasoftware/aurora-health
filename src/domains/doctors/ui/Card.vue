<script setup>

defineOptions({ name: 'DoctorCard' })
defineProps({
  doctor: { type: Object, required: true },
})
</script>

<template>
  <article class="home-doctor-card clinic-doctor-summary">
    <img
      class="home-portrait"
      src="/medics/placeholders/home-portrait.png"
      alt=""
      width="384"
      height="384"
      loading="lazy"
    />
    <h3>{{ doctor.label }}</h3>
    <p class="clinic-summary-specialty">{{ doctor.specialty }}</p>
    <p class="clinic-summary-experience">{{ doctor.experience }}</p>
    <div class="clinic-summary-details">
      <p>Áreas de atuação</p>
      <ul class="clinic-summary-tags" aria-label="Áreas de atuação">
        <li v-for="index in doctor.featuredExpertise" :key="index">{{ doctor.expertise[index] }}</li>
      </ul>
      <p class="clinic-summary-audience">
        <i class="fa fa-users" aria-hidden="true"></i> {{ doctor.audience }}
      </p>
    </div>
    <RouterLink
      class="home-button"
      :to="'/medicos/detalhes/' + doctor.id"
      :aria-label="'Ver perfil completo: ' + doctor.label"
    >
      Ver perfil completo <span aria-hidden="true">&rarr;</span>
    </RouterLink>
  </article>
</template>
