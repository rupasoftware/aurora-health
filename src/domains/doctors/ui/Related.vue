<script setup>
import { computed } from 'vue'
import { doctors } from '../domain/doctors.js'
import DoctorCard from './Card.vue'

defineOptions({ name: 'RelatedDoctors' })

const { ids } = defineProps({
  ids: { type: Array, required: true },
  title: { type: String, required: true },
  label: { type: String, required: true },
})
const relatedDoctors = computed(() => ids.map((id) => doctors.find((doctor) => doctor.id === id)))
</script>

<template>
  <section v-if="relatedDoctors.length" class="home-services clinic-directory-list">
    <div class="home-wrap">
      <div class="home-section-intro">
        <p class="home-label">{{ label }}</p>
        <h2>{{ title }}</h2>
      </div>
      <div class="home-grid home-grid-four">
        <DoctorCard v-for="doctor in relatedDoctors" :key="doctor.id" :doctor="doctor" />
      </div>
    </div>
  </section>
</template>
