<script setup>
import InnerPageHeader from '../../../shared/ui/PageHeader.vue'

defineOptions({ name: 'DisclaimerPolicyPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader title="Aviso legal" />
    <section class="editorial-policy-section">
      <div class="home-wrap editorial-policy-reading">
        <article class="editorial-policy-copy">
          <section>
            <h2>Conteúdo fictício</h2>
            <p>
              A Aurora Health é um site demonstrativo. Os perfis, relatos e informações sobre os serviços são
              fictícios.
            </p>
          </section>
        </article>
      </div>
    </section>
  </main>
</template>
