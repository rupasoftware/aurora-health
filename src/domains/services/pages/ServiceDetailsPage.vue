<script setup>
import ContactBanner from '@/shared/components/ContactBanner.vue'
import { computed } from 'vue'
import RelatedDoctors from '@/domains/doctors/sections/RelatedDoctorsSection.vue'
import InnerPageHeader from '@/shared/components/PageHeader.vue'
import GridSection from '@/shared/components/GridSection.vue'
import { serviceDetailsContent, services } from '../data/services.js'
import { serviceDetails } from '../data/serviceDetails.js'
import ServiceCard from '../components/ServiceCard.vue'

defineOptions({ name: 'ServiceDetailsPage' })

const { slug } = defineProps({ slug: { type: String, required: true } })
const content = serviceDetailsContent
const parent = { to: '/servicos', label: content.parentLabel }

// Resolve the service, its extended details, and related catalog entries.
const service = computed(() => services.find((item) => item.slug === slug))
const details = computed(() => serviceDetails[service.value.id])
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
          :to="{ path: '/contato', query: { especialidade: service.slug }, hash: '#mensagem' }"
        >
          <i class="fa fa-envelope-o" aria-hidden="true"></i> {{ content.contactAction }}
          <span aria-hidden="true">→</span>
        </RouterLink>
      </div>
    </InnerPageHeader>
    <!-- Service overview, key topics, and sidebar facts -->
    <section class="clinic-service-content" aria-labelledby="service-overview">
      <div class="home-wrap clinic-service-content-grid">
        <div class="clinic-service-overview">
          <p class="home-label">{{ service.category }}</p>
          <h2 id="service-overview">{{ content.aboutTitle }}</h2>
          <p v-for="paragraph in details.overview" :key="paragraph">{{ paragraph }}</p>
          <h2>{{ content.topicsTitle }}</h2>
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
          <h2 id="service-facts">{{ content.factsTitle }}</h2>
          <dl>
            <div>
              <dt><i class="fa fa-users" aria-hidden="true"></i> {{ content.audienceLabel }}</dt>
              <dd>{{ details.audience }}</dd>
            </div>
            <div>
              <dt>
                <i class="fa fa-envelope-o" aria-hidden="true"></i> {{ content.enquiryLabel }}
              </dt>
              <dd>{{ details.enquiry }}</dd>
            </div>
          </dl>
          <p>{{ content.disclaimer }}</p>
        </aside>
      </div>
    </section>
    <RelatedDoctors
      :ids="details.doctorIds"
      :title="content.doctorsTitle"
      :label="content.doctorsLabel"
    />
    <GridSection
      class="clinic-directory-related"
      :title="content.relatedTitle"
      grid-class="clinic-service-grid"
    >
      <ServiceCard v-for="item in relatedServices" :key="item.id" :service="item" />
    </GridSection>
    <ContactBanner />
  </main>
</template>
