<script setup>
import ContactBanner from '@/shared/ui/ContactBanner.vue'
import { site } from '@/app/config/site.js'
import InnerPageHeader from '@/shared/ui/PageHeader.vue'
import ContactForm from './Form.vue'
import { contactHeader, contactInfo, contactItems, contactMessage } from './content.js'

defineOptions({ name: 'ContactPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader v-bind="contactHeader" />
    <section class="clinic-contact-section" aria-labelledby="contact-details">
      <div class="home-wrap clinic-contact-grid">
        <!-- Clinic details pulled from the shared site configuration -->
        <section class="clinic-contact-info">
          <p class="home-label">{{ contactInfo.label }}</p>
          <h2 id="contact-details">{{ contactInfo.title }}</h2>
          <p>{{ contactInfo.description }}</p>
          <ul class="clinic-contact-list">
            <li v-for="{ field, icon, label } in contactItems" :key="field">
              <span class="home-service-icon"><i class="fa" :class="icon" aria-hidden="true"></i></span>
              <div>
                <h3>{{ label }}</h3>
                <p>{{ site[field] }}</p>
              </div>
            </li>
          </ul>
        </section>
        <!-- Message panel: the form only prepares an email draft -->
        <section class="clinic-contact-panel" id="mensagem" aria-labelledby="contact-message-title">
          <h2 id="contact-message-title">{{ contactMessage.title }}</h2>
          <p id="contact-demo-note">
            {{ contactMessage.noteBefore }}
            <a class="home-text-link" id="clinic-contact-email" :href="'mailto:' + site.email">{{
              site.email
            }}</a>{{ contactMessage.noteAfter }}
          </p>
          <ContactForm />
        </section>
      </div>
    </section>
    <ContactBanner />
  </main>
</template>
