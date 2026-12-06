<script setup>
import { computed, ref } from 'vue'
import InnerPageHeader from '@/shared/components/PageHeader.vue'
import ContactBanner from '@/shared/components/ContactBanner.vue'
import { articles, blogHeader, featuredArticle } from '../data/articles.js'
import ArticleCard from '../components/ArticleCard.vue'

defineOptions({ name: 'BlogPage' })

const selectedCategory = ref('')
const query = ref('')
const categories = [...new Set(articles.map((article) => article.category))]
const popularArticles = articles.slice(0, 3)
const showFeatured = computed(() => !selectedCategory.value && !query.value.trim())

function searchable(text) {
  return text.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

const visibleArticles = computed(() => {
  const term = searchable(query.value.trim())
  return articles.filter((article) =>
    (!showFeatured.value || article !== featuredArticle) &&
    (!selectedCategory.value || article.category === selectedCategory.value) &&
    searchable([article.title, article.category, article.summary].join(' ')).includes(term),
  )
})
</script>

<template>
  <main id="home-content">
    <InnerPageHeader v-bind="blogHeader" class="blog-page-header" />
    <div class="editorial-blog-list" id="article-list">
      <div class="home-wrap">
        <div class="editorial-blog-toolbar">
          <div class="clinic-filters" role="group" aria-label="Filtrar artigos por categoria">
            <button
              v-for="category in ['', ...categories]"
              :key="category"
              type="button"
              :aria-pressed="selectedCategory === category"
              @click="selectedCategory = category"
            >
              {{ category || 'Todos os artigos' }}
            </button>
          </div>
          <p aria-live="polite">{{ visibleArticles.length + Number(showFeatured) }} publicações</p>
        </div>
        <article v-if="showFeatured" class="editorial-featured">
          <img :src="featuredArticle.cover" alt="" width="1600" height="1068" />
          <div class="editorial-featured-copy">
            <div class="editorial-featured-meta">
              <span>Destaque · {{ featuredArticle.category }}</span>
              <span>{{ featuredArticle.date }} · {{ featuredArticle.readingTime }}</span>
            </div>
            <h2>{{ featuredArticle.title }}</h2>
            <p>{{ featuredArticle.summary }}</p>
            <div class="editorial-featured-footer">
              <div>
                <strong>{{ featuredArticle.author }}</strong>
                <span>{{ featuredArticle.authorSpecialty }}</span>
              </div>
              <RouterLink class="home-text-link" :to="'/blog/detalhes/' + featuredArticle.slug">
                Ler artigo completo <span aria-hidden="true">→</span>
              </RouterLink>
            </div>
          </div>
        </article>
        <div class="editorial-blog-columns">
          <div v-if="visibleArticles.length" class="home-grid editorial-article-grid">
            <ArticleCard v-for="article in visibleArticles" :key="article.id" :article="article" />
          </div>
          <p v-else role="status">Nenhum artigo encontrado.</p>
          <aside class="editorial-blog-sidebar" aria-label="Explorar o blog">
            <div class="editorial-blog-panel">
              <label for="blog-search">Buscar no blog</label>
              <input id="blog-search" v-model="query" type="search" placeholder="Pesquisar artigos e temas">
            </div>
            <div class="editorial-blog-panel">
              <h2>Categorias</h2>
              <button
                v-for="category in categories"
                :key="category"
                type="button"
                :aria-pressed="selectedCategory === category"
                @click="selectedCategory = selectedCategory === category ? '' : category"
              >
                {{ category }}
                <span>{{ articles.filter((article) => article.category === category).length }}</span>
              </button>
            </div>
            <div class="editorial-blog-panel">
              <h2>Mais lidos</h2>
              <RouterLink
                v-for="article in popularArticles"
                :key="article.id"
                class="editorial-blog-related"
                :to="'/blog/detalhes/' + article.slug"
              >
                <img :src="article.cover" alt="" width="48" height="48" loading="lazy">
                {{ article.title }}
              </RouterLink>
            </div>
          </aside>
        </div>
      </div>
    </div>
    <ContactBanner />
  </main>
</template>
