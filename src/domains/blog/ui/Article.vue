<script setup>
import { computed } from 'vue'
import PageBreadcrumbs from '../../../shared/ui/Breadcrumbs.vue'
import { site } from '../../../app/config/site.js'
import { articles } from '../domain/articles.js'
import { articleSections } from '../domain/articleSections.js'

defineOptions({ name: 'ArticlePage' })

const { id } = defineProps({ id: { type: String, required: true } })
const article = computed(() => articles.find((item) => item.id === id))
const sections = computed(() => articleSections[id])
const parent = { to: '/blog', label: 'Blog' }
</script>

<template>
  <main id="home-content" class="editorial-post">
    <article class="home-wrap editorial-post-inner">
      <header class="editorial-post-header">
        <PageBreadcrumbs :current="article.title" :parent="parent" />
        <h1>{{ article.title }}</h1>
        <p class="home-lead">{{ article.summary }}</p>
        <p class="editorial-post-byline">Por {{ site.name }}</p>
      </header>
      <img
        class="editorial-post-cover"
        src="/medics/placeholders/home-landscape.png"
        alt=""
        width="960"
        height="640"
        fetchpriority="high"
      />
      <div class="editorial-guide-copy">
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
    </article>
  </main>
</template>
