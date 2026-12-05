<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero editorial-policy-hero">
      <div class="home-wrap editorial-policy-intro" data-enter>
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">Política de privacidade</span>
        </nav>
        <h1>Política de privacidade</h1>
      </div>
    </section>
    <section class="editorial-policy-section">
      <div class="home-wrap editorial-policy-reading">
        <article class="editorial-policy-copy">
          <section>
            <h2>O que o formulário pede</h2>
            <p>
              O formulário pede um nome, um método de resposta e detalhes de contato, um tópico e uma
              mensagem. Você também pode selecionar uma especialidade ou médico e, se você escolher o
              telefone, um tempo de retorno preferido. Use detalhes fictícios ao testar.
            </p>
          </section>
          <section>
            <h2>O que acontece com a sua mensagem</h2>
            <p>
              Selecionar "Abrir rascunho de e-mail" passa os detalhes inseridos para o seu aplicativo de
              e-mail para preparar um rascunho. O site não envia a mensagem para um servidor web ou salvá-lo
              em um banco de dados do site. O destinatário mostrado no formulário é um endereço de
              demonstração.
            </p>
          </section>
          <section>
            <h2>O que o seu aplicativo de email pode guardar</h2>
            <p>
              Seu aplicativo de e-mail pode salvar ou sincronizar o rascunho de acordo com suas configurações.
              Você pode editá-lo ou descartá-lo lá. Se você optar por enviá-lo, seu provedor de e-mail lida
              com a entrega sob seus próprios termos e configurações de privacidade.
            </p>
          </section>
          <section>
            <h2>Cookies e registros de servidores</h2>
            <p>
              A demonstração não define cookies de rastreamento ou inclui scripts de análise. O servidor web
              pode registrar pedidos básicos, como a página solicitada, tempo de solicitação e endereço IP. O
              formulário de contato não envia seu conteúdo para esse servidor.
            </p>
          </section>
          <section>
            <h2>Informações que devem ficar de fora</h2>
            <p>
              Manter perguntas gerais e deixar de fora sintomas, registros médicos, resultados de exames,
              documentos de identidade e informações de pagamento
              <RouterLink class="home-text-link" to="/termos-e-condicoes">Termos e condições</RouterLink>.
            </p>
          </section>
        </article>
      </div>
    </section>
  </main>
</template>
