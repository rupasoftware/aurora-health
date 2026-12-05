<script setup>
import { useId } from 'vue'

defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  to: { type: String, default: '/contato#mensagem' },
  action: { type: String, default: 'Enviar uma pergunta' },
})

const headingId = useId()
</script>

<template>
  <section class="contact-banner" :aria-labelledby="headingId">
    <div class="home-wrap contact-banner-box">
      <div class="contact-banner-copy">
        <i class="fa fa-calendar-o contact-banner-icon" aria-hidden="true"></i>
        <div>
          <h2 :id="headingId" class="contact-banner-title">{{ title }}</h2>
          <p class="contact-banner-description">{{ description }}</p>
        </div>
      </div>
      <RouterLink class="home-button contact-banner-action" :to="to">
        {{ action }} <span aria-hidden="true">&rarr;</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped lang="scss" src="./_contact-banner.scss"></style>
