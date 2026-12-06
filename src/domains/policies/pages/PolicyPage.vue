<script setup>
import ContactBanner from '@/shared/components/ContactBanner.vue'
import PageHeader from '@/shared/components/PageHeader.vue'

// Generic policy page; the `policy` prop supplies the title and sections.
defineOptions({ name: 'PolicyPage' })

defineProps({
  policy: { type: Object, required: true },
})
</script>

<template>
  <main id="home-content">
    <PageHeader :title="policy.title" :description="policy.description" />
    <section class="editorial-policy-section">
      <div
        class="home-wrap editorial-policy-reading"
        :class="{ 'editorial-policy-with-index': policy.index }"
      >
        <aside v-if="policy.index" class="editorial-policy-index">
          <h2><i class="fa" :class="policy.index.icon" aria-hidden="true"></i> {{ policy.index.title }}</h2>
          <nav :aria-label="'Seções de ' + policy.title">
            <ol>
              <li v-for="section in policy.sections" :key="section.id">
                <RouterLink :to="{ hash: '#' + section.id }">{{ section.indexLabel }}</RouterLink>
              </li>
            </ol>
          </nav>
          <div class="editorial-policy-index-notes">
            <p v-for="note in policy.index.notes" :key="note">{{ note }}</p>
          </div>
        </aside>
        <article class="editorial-policy-copy">
          <section v-for="section in policy.sections" :id="section.id" :key="section.title">
            <i v-if="section.icon" class="fa editorial-policy-section-icon" :class="section.icon" aria-hidden="true"></i>
            <div>
              <h2>{{ section.title }}</h2>
              <p>
                <template v-for="(part, index) in section.parts" :key="index"
                  ><RouterLink v-if="part.to" class="home-text-link" :to="part.to">{{ part.text }}</RouterLink
                  ><template v-else>{{ part }}</template></template
                >
              </p>
            </div>
          </section>
        </article>
      </div>
    </section>
    <ContactBanner />
  </main>
</template>
