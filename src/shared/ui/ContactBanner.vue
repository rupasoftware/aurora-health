<script setup>
import { useId } from 'vue'

defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  to: { type: String, default: '/contato#mensagem' },
  action: { type: String, default: 'Enviar uma pergunta' },
})

const headingId = useId()
</script>

<template>
  <section class="contact-banner" :aria-labelledby="headingId">
    <div class="home-wrap contact-banner-box">
      <div class="contact-banner-copy">
        <i class="fa fa-calendar-o contact-banner-icon" aria-hidden="true"></i>
        <div>
          <h2 :id="headingId" class="contact-banner-title">{{ title }}</h2>
          <p class="contact-banner-description">{{ description }}</p>
        </div>
      </div>
      <RouterLink class="home-button contact-banner-action" :to="to">
        {{ action }} <span aria-hidden="true">&rarr;</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.contact-banner { padding-block: clamp(8px, 1.7vw, 24px) var(--page-section-space); }
.contact-banner-box {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: clamp(18px, 2.5vw, 32px);
  padding: clamp(22px, 3vw, 42px) clamp(18px, 4vw, 54px);
  border-radius: 18px;
  background:
    radial-gradient(ellipse at -8% -50%, #ffffff1a 0 40%, transparent 40.5%),
    radial-gradient(ellipse at 108% 150%, #ffffff1a 0 38%, transparent 38.5%),
    var(--callout-background);
}
.contact-banner-copy { display: flex; align-items: center; gap: clamp(12px, 2vw, 24px); }
.contact-banner-icon {
  display: grid;
  place-items: center;
  flex: 0 0 clamp(42px, 4vw, 54px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #ffffff24;
  color: white;
  font-size: 26px;
}
.contact-banner-title { color: white; font-size: clamp(22px, 2.35vw, 32px); line-height: 1.15; }
.contact-banner-description { color: white; margin: 7px 0 0; }
.home-button.contact-banner-action {
  justify-self: start;
  background: white;
  color: var(--home-navy) !important;
}
.home-button.contact-banner-action:hover { background: var(--home-cyan); }

@media (max-width: 767px) {
  .contact-banner-box { grid-template-columns: minmax(0, 1fr); }
}
</style>
