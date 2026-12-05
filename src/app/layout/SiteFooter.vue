<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '../config/site.js'

const route = useRoute()
const isHome = computed(() => route.meta.bodyClass?.includes('home-reference'))
</script>

<template>
  <footer class="home-footer">
    <div class="home-wrap home-footer-grid">
      <div>
        <RouterLink to="/" class="home-footer-brand"
          ><span class="home-logo-mark" aria-hidden="true">+</span>{{ site.name }}</RouterLink
        >
        <p>{{ site.description }}</p>
      </div>
      <div>
        <h2>Links úteis</h2>
        <ul>
          <li><RouterLink to="/">Início</RouterLink></li>
          <li><RouterLink to="/sobre">Sobre nós</RouterLink></li>
          <li><RouterLink to="/servicos">Nossos serviços</RouterLink></li>
          <li><RouterLink to="/medicos">Nossa equipe médica</RouterLink></li>
          <li><RouterLink to="/contato">Fale conosco</RouterLink></li>
        </ul>
      </div>
      <div>
        <h2>Ajuda</h2>
        <ul>
          <li><RouterLink to="/perguntas-frequentes">Perguntas frequentes</RouterLink></li>
          <li><RouterLink to="/termos-e-condicoes">Termos e condições</RouterLink></li>
          <li><RouterLink to="/politica-de-privacidade">Política de privacidade</RouterLink></li>
        </ul>
      </div>
      <div>
        <h2>Fale conosco</h2>
        <ul class="home-footer-contact">
          <li><i class="fa fa-map-marker" aria-hidden="true"></i> {{ site.address }}</li>
          <li><i class="fa fa-phone" aria-hidden="true"></i> {{ site.phone }}</li>
          <li><i class="fa fa-envelope" aria-hidden="true"></i> {{ site.email }}</li>
          <li v-if="!isHome">
            <i class="fa fa-calendar-o" aria-hidden="true"></i> {{ site.hours }}
          </li>
        </ul>
      </div>
      <div v-if="isHome">
        <h2>Horário de atendimento</h2>
        <p><i class="fa fa-calendar-o" aria-hidden="true"></i> {{ site.hours }}</p>
      </div>
    </div>
    <div class="home-footer-bottom">
      <div class="home-wrap">{{ site.name }} <span>Site de uma clínica fictícia</span></div>
    </div>
  </footer>
</template>
