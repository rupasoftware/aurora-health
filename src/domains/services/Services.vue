<script setup>
import { services, servicesDirectory, servicesHeader } from './content.js'
import ServiceCard from './Card.vue'
import InnerPageHeader from '../../shared/ui/PageHeader.vue'
import GridSection from '../../shared/ui/GridSection.vue'
import ContactBanner from '../../shared/ui/ContactBanner.vue'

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
    <ContactBanner
      :title="servicesDirectory.banner.title"
      :description="servicesDirectory.banner.description"
    />
  </main>
</template>
