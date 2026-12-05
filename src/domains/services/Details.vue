<script setup>
import { computed } from 'vue'
import RelatedDoctors from '../doctors/Related.vue'
import InnerPageHeader from '../../shared/ui/PageHeader.vue'
import GridSection from '../../shared/ui/GridSection.vue'
import { services } from './content.js'
import { serviceDetails } from './serviceDetails.js'
import ServiceCard from './Card.vue'

defineOptions({ name: 'ServiceDetailsPage' })

const { id } = defineProps({ id: { type: String, required: true } })
const parent = { to: '/servicos', label: 'Serviços' }

// Resolve the service, its extended details, and related catalog entries.
const service = computed(() => services.find((item) => item.id === id))
const details = computed(() => serviceDetails[id])
const relatedServices = computed(() =>
  details.value.relatedIds.map((id) => services.find((item) => item.id === id)),
)
</script>

<template>
  <main id="home-content">
    <InnerPageHeader :title="service.label" :description="details.lead || service.summary" :parent="parent">
      <div class="home-actions">
        <RouterLink
          class="home-button"
          :to="{ path: '/contato', query: { especialidade: id }, hash: '#mensagem' }"
        >
          <i class="fa fa-envelope-o" aria-hidden="true"></i> Envie uma pergunta
          <span aria-hidden="true">→</span>
        </RouterLink>
      </div>
    </InnerPageHeader>
    <!-- Service overview, key topics, and sidebar facts -->
    <section class="clinic-service-content" aria-labelledby="service-overview">
      <div class="home-wrap clinic-service-content-grid">
        <div class="clinic-service-overview">
          <p class="home-label">{{ service.category }}</p>
          <h2 id="service-overview">Sobre este serviço</h2>
          <p v-for="paragraph in details.overview" :key="paragraph">{{ paragraph }}</p>
          <h2>Principais temas</h2>
          <ul class="clinic-service-points">
            <li v-for="topic in details.topics" :key="topic.title">
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>{{ topic.title }}</h3>
                <p>{{ topic.description }}</p>
              </div>
            </li>
          </ul>
        </div>
        <aside class="clinic-service-facts" aria-labelledby="service-facts">
          <h2 id="service-facts">Informações sobre o serviço</h2>
          <dl>
            <div>
              <dt><i class="fa fa-users" aria-hidden="true"></i> Para quem é</dt>
              <dd>{{ details.audience }}</dd>
            </div>
            <div>
              <dt><i class="fa fa-envelope-o" aria-hidden="true"></i> Perguntas para a clínica</dt>
              <dd>{{ details.enquiry }}</dd>
            </div>
          </dl>
          <p>As informações de serviço são ilustrativas.</p>
        </aside>
      </div>
    </section>
    <RelatedDoctors :ids="details.doctorIds" title="Médicos desta especialidade" label="Nossa equipe" />
    <GridSection class="clinic-directory-related" title="Serviços relacionados" grid-class="clinic-service-grid">
      <ServiceCard v-for="item in relatedServices" :key="item.id" :service="item" />
    </GridSection>
  </main>
</template>
