<script setup>
import { imageUrl } from '@/shared/ui/imageUrl.js'
import { footerContent, site } from '@/app/config/site.js'

defineOptions({ name: 'SiteFooter' })
</script>

<template>
  <!-- Footer: brand summary, navigation links, help links, and contact details. -->
  <footer class="home-footer">
    <div class="home-wrap home-footer-grid">
      <div>
        <RouterLink to="/" class="home-footer-brand"
          ><img class="home-logo-mark" :src="imageUrl('brand/brand-mark.webp')" alt="" width="40" height="40" />{{ site.name }}</RouterLink
        >
        <p>{{ site.description }}</p>
      </div>
      <div>
        <h2>{{ footerContent.usefulTitle }}</h2>
        <ul>
          <li v-for="link in footerContent.usefulLinks" :key="link.to">
            <RouterLink :to="link.to">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </div>
      <div>
        <h2>{{ footerContent.helpTitle }}</h2>
        <ul>
          <li v-for="link in footerContent.helpLinks" :key="link.to">
            <RouterLink :to="link.to">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </div>
      <div>
        <h2>{{ footerContent.contactTitle }}</h2>
        <ul class="home-footer-contact">
          <li><i class="fa fa-map-marker" aria-hidden="true"></i> {{ site.address }}</li>
          <li><i class="fa fa-phone" aria-hidden="true"></i> {{ site.phone }}</li>
          <li><i class="fa fa-envelope" aria-hidden="true"></i> {{ site.email }}</li>
          <li><i class="fa fa-calendar-o" aria-hidden="true"></i> {{ site.hours }}</li>
        </ul>
      </div>
    </div>
    <div class="home-footer-bottom">
      <div class="home-wrap">
        <span>{{ site.name }}. {{ footerContent.rights }}</span>
        <span>{{ footerContent.demoNote }}</span>
      </div>
    </div>
  </footer>
</template>
