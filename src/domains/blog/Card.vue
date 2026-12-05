<script setup>
import { blogSections } from './content.js'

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
      :to="'/blog/detalhes/' + article.id"
      :aria-labelledby="'guide-' + article.id + '-title'"
    >
      <img
        class="home-image"
        src="/medics/placeholders/home-landscape.png"
        alt=""
        width="960"
        height="640"
        loading="lazy"
      />
      <div>
        <h3 :id="'guide-' + article.id + '-title'">{{ article.title }}</h3>
        <p>{{ article.summary }}</p>
        <span class="home-text-link" aria-hidden="true">{{ blogSections.readAction }} →</span>
      </div>
    </RouterLink>
  </article>
</template>
