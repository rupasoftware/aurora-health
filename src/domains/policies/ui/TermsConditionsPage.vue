<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero editorial-policy-hero">
      <div class="home-wrap editorial-policy-intro" data-enter>
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">Termos e condições</span>
        </nav>
        <h1>Termos e condições</h1>
      </div>
    </section>
    <section class="editorial-policy-section">
      <div class="home-wrap editorial-policy-reading">
        <article class="editorial-policy-copy">
          <section>
            <h2>Objetivo do site</h2>
            <p>
              A Aurora Health é o site de uma clínica fictícia com várias especialidades. Os perfis médicos,
              serviços, relatos de pacientes, dados de contato e horários são exemplos.
            </p>
          </section>
          <section>
            <h2>Informações de saúde</h2>
            <p>
              As descrições de serviço e artigos de blog são ilustrações gerais. Eles não fornecem um
              diagnóstico, plano de tratamento ou aconselhamento médico. Para questões de saúde pessoal, fale
              com um profissional de saúde qualificado. Em uma emergência, entre em contato com seus serviços
              de emergência locais.
            </p>
          </section>
          <section>
            <h2>Agendamentos e pagamentos</h2>
            <p>
              O site não agenda compromissos, confirma disponibilidade, fornece consultas ou coleta de
              pagamentos. O exemplo horas e localização não correspondem a uma clínica que você pode visitar.
            </p>
          </section>
          <section>
            <h2>Usar o formulário de contato</h2>
            <p>
              A
              <RouterLink class="home-text-link" to="/contato#mensagem">Formulário de contato</RouterLink>
              cria um rascunho em seu aplicativo de e-mail com um destinatário de demonstração. Use dados
              fictícios e mantenha sua mensagem geral. Evite incluir registros médicos, documentos de
              identificação ou detalhes de pagamento.
            </p>
          </section>
          <section>
            <h2>Privacidade e perguntas</h2>
            <p>
              A
              <RouterLink class="home-text-link" to="/politica-de-privacidade"
                >Política de privacidade</RouterLink
              >
              explica o que acontece com o seu rascunho e como o site é servido
              <RouterLink class="home-text-link" to="/perguntas-frequentes">FAQ</RouterLink> para perguntas
              comuns sobre o uso da demonstração.
            </p>
          </section>
        </article>
      </div>
    </section>
  </main>
</template>
