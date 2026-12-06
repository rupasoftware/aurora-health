<script setup>
import ContactBanner from '@/shared/components/ContactBanner.vue'
import InnerPageHeader from '@/shared/components/PageHeader.vue'
import { site } from '@/app/config/site.js'
import Questions from '../sections/QuestionsSection.vue'
import { faqHeader, faqQuestions, faqUi } from '../data/questions.js'

defineOptions({ name: 'FaqPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader v-bind="faqHeader" />
    <!-- Full FAQ list, including the questions reused from the home page. -->
    <section class="editorial-policy-section" :aria-label="faqUi.listLabel">
      <div class="home-wrap clinic-faq-layout">
        <aside class="clinic-faq-help">
          <i class="fa fa-headphones" aria-hidden="true"></i>
          <h2>Ainda tem dúvidas?</h2>
          <p>Fale com a equipe da Aurora Health para saber mais sobre o atendimento.</p>
          <p><i class="fa fa-phone" aria-hidden="true"></i> {{ site.phone }}</p>
          <p><i class="fa fa-clock-o" aria-hidden="true"></i> {{ site.hours }}</p>
          <RouterLink class="home-button" to="/contato#mensagem">
            <i class="fa fa-envelope-o" aria-hidden="true"></i> Envie uma pergunta
          </RouterLink>
        </aside>
        <div class="editorial-faq">
          <Questions :questions="faqQuestions" />
        </div>
      </div>
    </section>
    <ContactBanner />
  </main>
</template>
