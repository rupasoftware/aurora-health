<script setup>
import { useId } from 'vue'
import { contactBannerContent } from '../data/content.js'

// Reusable call-to-action banner used at the bottom of listing pages.
// Unique id keeps the aria-labelledby reference valid when several banners coexist.
const headingId = useId()
</script>

<template>
  <section class="contact-banner" :aria-labelledby="headingId">
    <div class="home-wrap contact-banner-box">
      <div>
        <h2 :id="headingId" class="contact-banner-title">{{ contactBannerContent.title }}</h2>
        <p class="contact-banner-description">{{ contactBannerContent.description }}</p>
      </div>
      <RouterLink class="home-button contact-banner-action" to="/contato#mensagem">
        {{ contactBannerContent.action }} <span aria-hidden="true">&rarr;</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped lang="scss" src="../styles/components/_contact-banner.scss"></style>
