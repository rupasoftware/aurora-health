<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero">
      <div class="home-wrap editorial-policy-intro" data-enter>
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">Perguntas frequentes</span>
        </nav>
        <h1>Perguntas frequentes</h1>
        <p class="home-lead">
          Encontre respostas sobre a Aurora Health, suas especialidades e como funciona o formulário de
          contato.
        </p>
      </div>
    </section>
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
        <details class="editorial-policy-nav">
          <summary>Posso agendar uma consulta pelo site?</summary>
          <p>
            O site apresenta a clínica e seus serviços. O
            <RouterLink to="/contato#mensagem">formulário de contato</RouterLink> prepara um rascunho de e-mail
            para perguntas gerais. O formulário não agenda nem confirma consultas.
          </p>
        </details>
        <details class="editorial-policy-nav">
          <summary>Como faço para enviar uma pergunta?</summary>
          <p>
            Abra o <RouterLink to="/contato#mensagem">formulário de contato</RouterLink>, escolha um assunto e
            escreva sua pergunta. Se quiser, indique a especialidade ou o profissional. Ao selecionar
            “Abrir rascunho de e-mail”, seu aplicativo abre a mensagem para revisão com um endereço fictício.
          </p>
        </details>
        <details class="editorial-policy-nav">
          <summary>Onde ficam o endereço e o horário de atendimento?</summary>
          <p>
            A <RouterLink to="/contato">página de contato</RouterLink> informa o endereço e o horário de
            atendimento fictícios.
          </p>
        </details>
        <details class="editorial-policy-nav">
          <summary>O site cobra por alguma coisa?</summary>
          <p>O site demonstrativo não cobra valores nem processa pagamentos on-line.</p>
        </details>
        <details class="editorial-policy-nav">
          <summary>Que informações devo incluir em uma pergunta?</summary>
          <p>
            Faça perguntas gerais, como quais atendimentos uma especialidade oferece. Ao testar o formulário,
            use dados fictícios e evite incluir prontuários, resultados de exames ou outras informações pessoais.
          </p>
        </details>
      </div>
    </section>
  </main>
</template>
