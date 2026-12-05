<script setup>
import InnerPageHeader from '../../shared/ui/PageHeader.vue'
import Questions from './Questions.vue'
import { faqHeader, faqQuestions, faqUi } from './content.js'

defineOptions({ name: 'FaqPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader v-bind="faqHeader" />
    <!-- Full FAQ list, including the questions reused from the home page. -->
    <section class="editorial-policy-section" :aria-label="faqUi.listLabel">
      <div class="home-wrap editorial-faq">
        <Questions :questions="faqQuestions" />
      </div>
    </section>
  </main>
</template>
