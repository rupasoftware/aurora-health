<script setup>
import ContactBanner from '@/shared/components/ContactBanner.vue'
import { computed } from 'vue'
import PageHeader from '@/shared/components/PageHeader.vue'
import { doctors } from '@/domains/doctors/data/doctors.js'
import { site } from '@/app/config/site.js'
import { articles, blogSections } from '../data/articles.js'
import { articleSections } from '../data/articleSections.js'

defineOptions({ name: 'ArticlePage' })

const { slug } = defineProps({ slug: { type: String, required: true } })

// Resolve the article metadata and its long-form sections.
const article = computed(() => articles.find((item) => item.slug === slug))
const sections = computed(() => articleSections[article.value.id])
const relatedArticles = computed(() => articles.filter((item) => item.slug !== slug).slice(0, 3))
const author = computed(() => doctors.find((doctor) => doctor.label === article.value.author))
const parent = { to: '/blog', label: blogSections.parentLabel }
</script>

<template>
  <main id="home-content" class="editorial-post">
    <PageHeader
      class="blog-page-header"
      :title="article.title"
      :current="article.category"
      :parent="parent"
    />
    <div class="home-wrap editorial-post-inner editorial-blog-columns">
      <article>
        <p class="editorial-post-byline">
          {{ blogSections.bylinePrefix }}{{ article.author || site.name }}
          <span v-if="article.date"> · {{ article.date }} · {{ article.readingTime }}</span>
        </p>
        <p class="home-lead editorial-post-summary">{{ article.summary }}</p>
        <img
          class="editorial-post-cover"
          :src="article.cover"
          alt=""
          width="960"
          height="640"
          fetchpriority="high"
        />
        <div class="editorial-guide-copy">
          <!-- Each paragraph is an array of parts: plain text, links, or bold emphasis. -->
          <section v-for="section in sections" :id="section.id" :key="section.id">
            <h2>{{ section.title }}</h2>
            <p v-for="(paragraph, index) in section.paragraphs" :key="index">
              <template v-for="(part, partIndex) in paragraph" :key="partIndex"
                ><RouterLink v-if="part.to" :to="part.to">{{ part.text }}</RouterLink
                ><strong v-else-if="part.emphasis">{{ part.emphasis }}</strong
                ><template v-else>{{ part }}</template></template
              >
            </p>
          </section>
        </div>
        <div v-if="author" class="editorial-blog-panel">
          <RouterLink class="editorial-blog-related" :to="'/medicos/detalhes/' + author.slug">
            <img :src="author.portrait" alt="" width="48" height="48" loading="lazy">
            <span><strong>{{ author.label }}</strong><br>{{ author.specialty }} · Ver perfil</span>
          </RouterLink>
        </div>
      </article>
      <aside class="editorial-blog-sidebar" aria-label="Artigos relacionados e contato">
        <div class="editorial-blog-panel">
          <h2>Artigos relacionados</h2>
          <RouterLink
            v-for="item in relatedArticles"
            :key="item.id"
            class="editorial-blog-related"
            :to="'/blog/detalhes/' + item.slug"
          >
            <img :src="item.cover" alt="" width="48" height="48" loading="lazy">
            {{ item.title }}
          </RouterLink>
        </div>
        <div class="editorial-blog-panel">
          <h2>Quer falar com a clínica?</h2>
          <RouterLink class="home-button" to="/contato#mensagem">Enviar mensagem →</RouterLink>
        </div>
      </aside>
    </div>
    <ContactBanner />
  </main>
</template>
