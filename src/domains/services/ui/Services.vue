<script setup>
import { services } from '../domain/services.js'
import ServiceCard from './Card.vue'
import InnerPageHeader from '../../../shared/ui/PageHeader.vue'

defineOptions({ name: 'ServicesPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader
      title="Nossos serviços"
      current="Serviços"
      description="Explore as especialidades exemplo da clínica, diagnósticos e serviços de reabilitação."
    />
    <section class="home-services clinic-directory-list" id="directory-list">
      <div class="home-wrap">
        <div class="home-section-intro">
          <h2>Navegar nas especialidades</h2>
          <p>Veja o que cada serviço cobre e encontre a página certa para sua pergunta.</p>
        </div>
        <div class="home-grid clinic-service-grid">
          <ServiceCard v-for="service in services" :key="service.id" :service="service" />
        </div>
      </div>
    </section>
  </main>
</template>
