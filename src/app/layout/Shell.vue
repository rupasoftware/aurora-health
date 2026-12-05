<script setup>
import Header from './Header.vue'
import Footer from './Footer.vue'
import BackToTop from '../../shared/ui/ScrollTop.vue'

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
