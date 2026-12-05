<script setup>
defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
})
</script>

<template>
  <article class="card-surface info-card">
    <span class="home-service-icon"><i class="fa" :class="icon" aria-hidden="true"></i></span>
    <div>
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </div>
  </article>
</template>

<style scoped>
.info-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: clamp(14px, 1.65vw, 21px);
}
.info-card .home-service-icon {
  flex: 0 0 auto;
  width: clamp(38px, 4vw, 60px);
  height: clamp(38px, 4vw, 60px);
  margin: 0;
  font-size: clamp(19px, 2.2vw, 29px);
}
.info-card p { margin: 5px 0 0; line-height: 1.4; }
</style>
