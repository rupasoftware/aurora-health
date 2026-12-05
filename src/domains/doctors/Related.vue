<script setup>
import { computed } from 'vue'
import { doctors } from './content.js'
import DoctorCard from './Card.vue'
import GridSection from '../../shared/ui/GridSection.vue'

// Related doctor profiles resolved from a list of ids.
defineOptions({ name: 'RelatedDoctors' })

const { ids } = defineProps({
  ids: { type: Array, required: true },
  title: { type: String, required: true },
  label: { type: String, required: true },
})
const relatedDoctors = computed(() => ids.map((id) => doctors.find((doctor) => doctor.id === id)))
</script>

<template>
  <GridSection
    v-if="relatedDoctors.length"
    class="home-services clinic-directory-list"
    :title="title"
    :label="label"
    grid-class="clinic-doctor-grid"
  >
    <DoctorCard v-for="doctor in relatedDoctors" :key="doctor.id" :doctor="doctor" />
  </GridSection>
</template>
