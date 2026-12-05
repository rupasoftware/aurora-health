<script setup>
import PageHeader from '../../shared/ui/PageHeader.vue'

// Generic policy page; the `policy` prop supplies the title and sections.
defineOptions({ name: 'PolicyPage' })

defineProps({
  policy: { type: Object, required: true },
})
</script>

<template>
  <main id="home-content">
    <PageHeader :title="policy.title" />
    <section class="editorial-policy-section">
      <div class="home-wrap editorial-policy-reading">
        <article class="editorial-policy-copy">
          <!-- Each section may mix plain text with inline router links. -->
          <section v-for="section in policy.sections" :key="section.title">
            <h2>{{ section.title }}</h2>
            <p>
              <template v-for="(part, index) in section.parts" :key="index"
                ><RouterLink v-if="part.to" class="home-text-link" :to="part.to">{{ part.text }}</RouterLink
                ><template v-else>{{ part }}</template></template
              >
            </p>
          </section>
        </article>
      </div>
    </section>
  </main>
</template>
