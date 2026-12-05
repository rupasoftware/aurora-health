<script setup>
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'
import BackToTop from '../../shared/ui/BackToTop.vue'
</script>

<template>
  <div class="boxed_wrapper">
    <SiteHeader />
    <RouterView />
    <SiteFooter />
    <BackToTop />
  </div>
</template>
