<script setup>
import { doctors } from '../domain/doctors.js'
import DoctorCard from './DoctorCard.vue'

const visibleDoctors = ['11', '13', '14', '18'].map((id) => doctors.find((doctor) => doctor.id === id))
</script>

<template>
  <main id="home-content">
    <section class="clinic-doctor-profile">
      <div class="home-wrap">
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><RouterLink to="/medicos">Médicos</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">Perfil médico 02</span>
        </nav>
        <article class="clinic-doctor-sheet" aria-labelledby="doctor-profile-title">
          <header class="clinic-doctor-overview">
            <img
              class="clinic-doctor-portrait"
              src="/medics/placeholders/home-portrait.png"
              alt=""
              width="384"
              height="384"
            />
            <div>
              <p class="home-label">Pediatria</p>
              <h1 id="doctor-profile-title">Perfil médico 02</h1>
              <p class="clinic-doctor-role">Especialista em pediatria</p>
              <p class="clinic-doctor-example">Perfil profissional fictício</p>
              <p class="clinic-doctor-experience">
                Experiência ilustrativa: 8 anos <span aria-hidden="true">&middot;</span> Crianças e
                adolescentes
              </p>
              <p class="clinic-doctor-languages">
                <i class="fa fa-language" aria-hidden="true"></i
                ><span><strong>Idiomas</strong> Português · Inglês</span>
              </p>
              <RouterLink class="home-button" to="/contato?medico=12&amp;especialidade=38#mensagem"
                ><i class="fa fa-envelope-o" aria-hidden="true"></i> Pergunte sobre este perfil
                <span aria-hidden="true">&rarr;</span></RouterLink
              >
            </div>
          </header>
          <div class="clinic-doctor-info">
            <div class="clinic-doctor-sections">
              <section>
                <h2>Sobre o médico</h2>
                <p>
                  Este perfil de exemplo abrange consultas de rotina para crianças e adolescentes, sendo que a
                  abordagem da amostra enfatiza explicações claras para pais e cuidadores.
                </p>
              </section>
              <section>
                <h2>Áreas de atuação</h2>
                <ul class="clinic-doctor-expertise">
                  <li><i class="fa fa-check-circle-o" aria-hidden="true"></i>Cuidados preventivos</li>
                  <li><i class="fa fa-check-circle-o" aria-hidden="true"></i>Desenvolvimento infantil</li>
                  <li>
                    <i class="fa fa-check-circle-o" aria-hidden="true"></i>acompanhamento do recém-nascido
                  </li>
                  <li><i class="fa fa-check-circle-o" aria-hidden="true"></i>Saúde do adolescente</li>
                </ul>
              </section>
              <section class="clinic-doctor-education">
                <h2>Formação e qualificações</h2>
                <ul>
                  <li>
                    <i class="fa fa-graduation-cap" aria-hidden="true"></i>
                    <div>
                      <strong>Educação médica</strong>
                      <p>Graduação em Medicina (exemplo)</p>
                    </div>
                  </li>
                  <li>
                    <i class="fa fa-certificate" aria-hidden="true"></i>
                    <div>
                      <strong>Formação de especialistas</strong>
                      <p>Exemplo de formação especializada em pediatria</p>
                    </div>
                  </li>
                </ul>
              </section>
            </div>
            <aside class="clinic-doctor-facts" aria-labelledby="consultation-details-title">
              <h2 id="consultation-details-title">Informações sobre a consulta</h2>
              <p class="clinic-doctor-example">Informação ilustrativa</p>
              <dl>
                <div>
                  <dt><i class="fa fa-calendar-o" aria-hidden="true"></i>Disponibilidade</dt>
                  <dd>Segunda-feira a sábado</dd>
                </div>
                <div>
                  <dt><i class="fa fa-clock-o" aria-hidden="true"></i>Duração</dt>
                  <dd>30 minutos</dd>
                </div>
                <div>
                  <dt><i class="fa fa-map-marker" aria-hidden="true"></i>Localização</dt>
                  <dd>Unidade principal · São Paulo (SP)</dd>
                </div>
                <div>
                  <dt><i class="fa fa-video-camera" aria-hidden="true"></i>Modalidade de atendimento</dt>
                  <dd>Presencial ou on-line</dd>
                </div>
                <div>
                  <dt><i class="fa fa-credit-card" aria-hidden="true"></i>Valor da consulta</dt>
                  <dd>Fale com a clínica</dd>
                </div>
              </dl>
            </aside>
          </div>
          <section class="clinic-doctor-feedback">
            <h2>Relatos de pacientes</h2>
            <figure>
              <blockquote>
                “O médico explicou a visita de forma que minha família pudesse entender.”
              </blockquote>
              <figcaption>Relato ilustrativo de paciente</figcaption>
            </figure>
          </section>
          <RouterLink class="clinic-doctor-related" to="/servicos/detalhes/38">
            <span
              ><strong>Explore a pediatria</strong
              ><small>Saiba mais sobre esta especialidade no catálogo de serviços.</small></span
            ><span aria-hidden="true">&rarr;</span>
          </RouterLink>
        </article>
      </div>
    </section>
    <section class="home-services clinic-directory-list">
      <div class="home-wrap">
        <div class="home-section-intro">
          <p class="home-label">Explore a equipe</p>
          <h2>Mais perfis médicos</h2>
        </div>
        <div class="home-grid home-grid-four">
          <DoctorCard v-for="doctor in visibleDoctors" :key="doctor.id" :doctor="doctor" />
        </div>
        <p class="clinic-summary-note">As informações desta demonstração são fictícias.</p>
      </div>
    </section>
  </main>
</template>
