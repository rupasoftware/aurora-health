<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { doctorCardContent } from './content.js'

// Compact variant renders a RouterLink; the full variant renders an article.
defineOptions({ name: 'DoctorCard' })
const { doctor } = defineProps({
  doctor: { type: Object, required: true },
  compact: Boolean,
})

const profile = computed(() => '/medicos/detalhes/' + doctor.id)
</script>

<template>
  <component
    :is="compact ? RouterLink : 'article'"
    class="card-surface"
    :class="compact ? 'ref-doctor-card' : 'home-doctor-card clinic-doctor-summary'"
    :to="compact ? profile : undefined"
  >
    <img
      class="home-portrait"
      src="/medics/placeholders/home-portrait.png"
      alt=""
      width="384"
      height="384"
      loading="lazy"
    />
    <span v-if="compact"><strong>{{ doctor.label }}</strong><small>{{ doctor.specialty }}</small></span>
    <template v-else>
      <h3>{{ doctor.label }}</h3>
      <p class="clinic-summary-specialty">{{ doctor.specialty }}</p>
      <p class="clinic-summary-experience">{{ doctor.experience }}</p>
      <div class="clinic-summary-details">
        <p>{{ doctorCardContent.expertiseLabel }}</p>
        <ul class="clinic-summary-tags" :aria-label="doctorCardContent.expertiseLabel">
          <li v-for="index in doctor.featuredExpertise" :key="index">{{ doctor.expertise[index] }}</li>
        </ul>
        <p class="clinic-summary-audience">
          <i class="fa fa-users" aria-hidden="true"></i> {{ doctor.audience }}
        </p>
      </div>
      <RouterLink
        class="home-button"
        :to="profile"
        :aria-label="doctorCardContent.profileAriaPrefix + doctor.label"
      >
        {{ doctorCardContent.profileAction }} <span aria-hidden="true">&rarr;</span>
      </RouterLink>
    </template>
  </component>
</template>
