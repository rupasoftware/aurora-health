<script setup>
import InnerPageHeader from '../../../shared/ui/PageHeader.vue'
import VisitQuestions from './VisitQuestions.vue'

defineOptions({ name: 'FaqPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader
      title="Perguntas frequentes"
      description="Encontre respostas sobre a Aurora Health, suas especialidades e como funciona o formulário de contato."
    />
    <section class="editorial-policy-section" aria-label="Perguntas e respostas">
      <div class="home-wrap editorial-faq">
        <details class="editorial-policy-nav">
          <summary>A Aurora Health é uma clínica de verdade?</summary>
          <p>
            A Aurora Health é uma clínica fictícia. Os perfis médicos, dados da clínica e relatos de pacientes
            são ilustrativos.
          </p>
        </details>
        <details class="editorial-policy-nav">
          <summary>Que especialidades posso explorar?</summary>
          <p>
            O <RouterLink to="/servicos">catálogo de serviços</RouterLink> reúne 11 especialidades, incluindo
            cardiologia, pediatria, dermatologia, laboratório e fisioterapia. Cada página apresenta os
            principais temas e links para serviços relacionados.
          </p>
        </details>
        <details class="editorial-policy-nav">
          <summary>Onde encontro os perfis médicos?</summary>
          <p>
            Consulte a <RouterLink to="/medicos">equipe médica</RouterLink> e escolha um perfil para ver o
            tempo de experiência, as áreas de atuação e o público atendido. Esses dados são ilustrativos.
          </p>
        </details>
        <VisitQuestions />
        <details class="editorial-policy-nav">
          <summary>O site cobra por alguma coisa?</summary>
          <p>O site demonstrativo não cobra valores nem processa pagamentos on-line.</p>
        </details>
        <details class="editorial-policy-nav">
          <summary>Que informações devo incluir em uma pergunta?</summary>
          <p>
            Faça perguntas gerais, como quais atendimentos uma especialidade oferece. Ao testar o formulário,
            use dados fictícios e evite incluir prontuários, resultados de exames ou outras informações
            pessoais.
          </p>
        </details>
      </div>
    </section>
  </main>
</template>
