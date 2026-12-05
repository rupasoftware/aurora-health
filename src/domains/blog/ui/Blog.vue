<script setup>
import InnerPageHeader from '../../../shared/ui/PageHeader.vue'
import { articles } from '../domain/articles.js'
import ArticleCard from './Card.vue'

defineOptions({ name: 'BlogPage' })

const visitArticles = articles.slice(0, 3)
const serviceArticles = articles.slice(3)
</script>

<template>
  <main id="home-content">
    <InnerPageHeader
      title="Blog da clínica"
      description="Guias práticos para encontrar informações clínicas, comparar especialidades e enviar um inquérito geral."
    />
    <div class="home-articles editorial-blog-list" id="article-list">
      <div class="home-wrap">
        <section class="editorial-blog-group" id="visit-contact" aria-labelledby="visit-contact-title">
          <h2 id="visit-contact-title">Visita e contato</h2>
          <div class="home-grid home-grid-three editorial-article-grid">
            <ArticleCard v-for="article in visitArticles" :key="article.id" :article="article" />
          </div>
        </section>
        <section class="editorial-blog-group" id="services-doctors" aria-labelledby="services-doctors-title">
          <h2 id="services-doctors-title">Conheça os serviços e os perfis médicos</h2>
          <div class="home-grid home-grid-three editorial-article-grid">
            <ArticleCard v-for="article in serviceArticles" :key="article.id" :article="article" />
          </div>
        </section>
      </div>
    </div>
  </main>
</template>
