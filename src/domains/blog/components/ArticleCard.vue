<script setup>
import { blogSections } from '../data/articles.js'

// Article summary card used by the blog listing.
defineOptions({ name: 'ArticleCard' })
defineProps({
  article: { type: Object, required: true },
})
</script>

<template>
  <article class="card-surface home-post editorial-article-card">
    <RouterLink
      class="home-post-link"
      :to="'/blog/detalhes/' + article.slug"
      :aria-labelledby="'guide-' + article.id + '-title'"
    >
      <img
        class="home-image"
        :src="article.cover"
        alt=""
        width="960"
        height="640"
        loading="lazy"
      />
      <div>
        <small>{{ article.category }}</small>
        <h3 :id="'guide-' + article.id + '-title'">{{ article.title }}</h3>
        <p>{{ article.summary }}</p>
        <span class="home-text-link" aria-hidden="true">{{ blogSections.readAction }} →</span>
      </div>
    </RouterLink>
  </article>
</template>
