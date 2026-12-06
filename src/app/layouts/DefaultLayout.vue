<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import BackToTop from '@/shared/components/ScrollTop.vue'

defineOptions({ name: 'AppShell' })
</script>

<template>
  <!-- Global layout: header, routed page content, footer, and back-to-top button. -->
  <div class="boxed_wrapper">
    <Header />
    <RouterView />
    <Footer />
    <BackToTop />
  </div>
</template>
