<script setup>
import { site } from '../../../app/config/site.js'
import InnerPageHeader from '../../../shared/ui/PageHeader.vue'
import ContactForm from './Form.vue'

defineOptions({ name: 'ContactPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader
      title="Fale conosco"
      description="Encontre os dados de contato da clínica, verifique o horário de atendimento ou envie uma pergunta geral por e-mail."
    />
    <section class="clinic-contact-section" aria-labelledby="contact-details">
      <div class="home-wrap clinic-contact-grid">
        <section class="clinic-contact-info">
          <p class="home-label">Informação clínica</p>
          <h2 id="contact-details">Planeje sua visita</h2>
          <p>São detalhes de uma clínica fictícia.</p>
          <ul class="clinic-contact-list">
            <li>
              <span class="home-service-icon"><i class="fa fa-map-marker" aria-hidden="true"></i></span>
              <div>
                <h3>Endereço</h3>
                <p>{{ site.address }}</p>
              </div>
            </li>
            <li>
              <span class="home-service-icon"><i class="fa fa-phone" aria-hidden="true"></i></span>
              <div>
                <h3>Telefone</h3>
                <p>{{ site.phone }}</p>
              </div>
            </li>
            <li>
              <span class="home-service-icon"><i class="fa fa-envelope-o" aria-hidden="true"></i></span>
              <div>
                <h3>E-mail</h3>
                <p>{{ site.email }}</p>
              </div>
            </li>
            <li>
              <span class="home-service-icon"><i class="fa fa-clock-o" aria-hidden="true"></i></span>
              <div>
                <h3>Horário de atendimento</h3>
                <p>{{ site.hours }}</p>
              </div>
            </li>
          </ul>
        </section>
        <section class="clinic-contact-panel" id="mensagem" aria-labelledby="contact-message-title">
          <h2 id="contact-message-title">Envie uma pergunta</h2>
          <p id="contact-demo-note">
            Este formulário prepara um rascunho no seu aplicativo de e-mail. O endereço de exemplo é
            <a class="home-text-link" id="clinic-contact-email" :href="'mailto:' + site.email">{{
              site.email
            }}</a>.
          </p>
          <ContactForm />
        </section>
      </div>
    </section>
  </main>
</template>
