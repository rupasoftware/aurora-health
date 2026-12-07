<script setup>
import DefaultLayout from './layouts/DefaultLayout.vue'
import { usePageMetadata } from './metadata/usePageMetadata.js'

usePageMetadata()
</script>

<template>
  <DefaultLayout />
</template>
