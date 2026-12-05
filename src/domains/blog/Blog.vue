<script setup>
import InnerPageHeader from '../../shared/ui/PageHeader.vue'
import ContactBanner from '../../shared/ui/ContactBanner.vue'
import { articles, blogHeader, blogSections } from './content.js'
import ArticleCard from './Card.vue'

defineOptions({ name: 'BlogPage' })

// Split the catalog into the two editorial groups shown on the listing page.
const visitArticles = articles.slice(0, 3)
const serviceArticles = articles.slice(3)
</script>

<template>
  <main id="home-content">
    <InnerPageHeader v-bind="blogHeader" />
    <div class="editorial-blog-list" id="article-list">
      <div class="home-wrap">
        <!-- Group 1: visiting and contact guides -->
        <section class="editorial-blog-group" id="visit-contact" aria-labelledby="visit-contact-title">
          <h2 id="visit-contact-title">{{ blogSections.visitTitle }}</h2>
          <div class="home-grid home-grid-three editorial-article-grid">
            <ArticleCard v-for="article in visitArticles" :key="article.id" :article="article" />
          </div>
        </section>
        <!-- Group 2: services and doctor profiles -->
        <section class="editorial-blog-group" id="services-doctors" aria-labelledby="services-doctors-title">
          <h2 id="services-doctors-title">{{ blogSections.servicesTitle }}</h2>
          <div class="home-grid home-grid-three editorial-article-grid">
            <ArticleCard v-for="article in serviceArticles" :key="article.id" :article="article" />
          </div>
        </section>
      </div>
    </div>
    <ContactBanner
      :title="blogSections.banner.title"
      :description="blogSections.banner.description"
    />
  </main>
</template>
