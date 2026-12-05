<script setup>
import Header from './Header.vue'
import Footer from './Footer.vue'
import BackToTop from '../../shared/ui/ScrollTop.vue'

defineOptions({ name: 'AppShell' })
</script>

<template>
  <div class="boxed_wrapper">
    <Header />
    <RouterView />
    <Footer />
    <BackToTop />
  </div>
</template>
