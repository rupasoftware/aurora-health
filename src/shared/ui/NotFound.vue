<template>
  <main id="home-content">
    <section class="home-wrap medics-not-found">
      <h1>Página não encontrada</h1>
      <p>A página solicitada está indisponível.</p>
      <RouterLink class="home-button" to="/">Voltar ao início</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.medics-not-found {
  padding-block: max(72px, var(--page-section-space));
}
</style>
