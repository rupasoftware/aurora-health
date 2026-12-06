<script setup>
import { services, servicesDirectory, servicesHeader } from '../data/services.js'
import ServiceCard from '../components/ServiceCard.vue'
import InnerPageHeader from '@/shared/components/PageHeader.vue'
import GridSection from '@/shared/components/GridSection.vue'
import ContactBanner from '@/shared/components/ContactBanner.vue'

defineOptions({ name: 'ServicesPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader v-bind="servicesHeader" />
    <!-- Directory of every service in the catalog -->
    <GridSection
      id="directory-list"
      class="home-services clinic-directory-list"
      :title="servicesDirectory.title"
      :description="servicesDirectory.description"
      grid-class="clinic-service-grid"
    >
      <ServiceCard v-for="service in services" :key="service.id" :service="service" />
    </GridSection>
    <ContactBanner />
  </main>
</template>
