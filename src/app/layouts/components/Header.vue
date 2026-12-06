<script setup>
import { onMounted, onUnmounted, shallowRef, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navigationItems } from '@/app/config/navigation.js'
import { headerContent, site } from '@/app/config/site.js'

defineOptions({ name: 'SiteHeader' })

const route = useRoute()
const topBar = useTemplateRef('topBar')
const menuBar = useTemplateRef('menuBar')
const navigation = useTemplateRef('navigation')
const menuButton = useTemplateRef('menuButton')

// UI state for the mobile menu, the active submenu, and the sticky header.
const menuOpen = shallowRef(false)
const openSubmenu = shallowRef(null)
const sticky = shallowRef(false)
const menuHeight = shallowRef(0)

// AbortController lets us remove every global listener on unmount.
const listeners = new AbortController()
let frame = 0

// Match both the canonical path and any alias used by the router.
function isCurrent(path) {
  const current = route.matched[0]?.aliasOf?.path ?? route.path
  return path === '/' ? current === '/' : current === path || current.startsWith(path + '/')
}

function toggleMenu(open) {
  menuOpen.value = open
  // Collapse any open submenu when the whole menu closes.
  if (!open) openSubmenu.value = null
}

function toggleSubmenu(item) {
  openSubmenu.value = openSubmenu.value === item.id ? null : item.id
}

// Close a submenu when keyboard focus leaves its dropdown.
function onFocusOut(event) {
  const dropdown = event.target.closest('.dropdown')
  if (dropdown?.dataset.submenu === openSubmenu.value && !dropdown.contains(event.relatedTarget)) {
    openSubmenu.value = null
  }
}

function onEscape(event) {
  if (event.key !== 'Escape') return
  if (openSubmenu.value) {
    // Return focus to the trigger so keyboard users keep their place.
    navigation.value.querySelector('#' + openSubmenu.value + '-toggle')?.focus()
    openSubmenu.value = null
  } else if (menuOpen.value) {
    toggleMenu(false)
    menuButton.value.focus()
  }
}

// Keep the sticky header and the spacer height in sync with the real layout.
function updateHeader() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    const nextSticky = window.scrollY > topBar.value.offsetHeight
    const height = menuBar.value.offsetHeight
    sticky.value = nextSticky
    menuHeight.value = height
  })
}

// Close the mobile menu whenever the route changes.
watch(
  () => route.fullPath,
  () => toggleMenu(false),
)

function onOutsideClick(event) {
  if (!navigation.value.contains(event.target)) toggleMenu(false)
}

onMounted(() => {
  const { signal } = listeners
  window.addEventListener('scroll', updateHeader, { signal, passive: true })
  window.addEventListener('resize', updateHeader, { signal })
  window.matchMedia('(max-width: 767px)').addEventListener('change', () => toggleMenu(false), { signal })
  document.addEventListener('keydown', onEscape, { signal })
  document.addEventListener('click', onOutsideClick, { signal })
  updateHeader()
})

onUnmounted(() => {
  listeners.abort()
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <!-- Top contact bar: address, email, phone, and opening hours. -->
  <section ref="topBar" class="top-bar-area">
    <div class="container">
      <div class="row">
        <div class="col-lg-10 col-md-4 col-sm-12 col-xs-12">
          <div class="top-left">
            <ul class="top-contact-info">
              <li><i class="fa fa-map-marker" aria-hidden="true"></i>{{ site.address }}</li>
              <li><i class="fa fa-envelope" aria-hidden="true"></i>{{ site.email }}</li>
              <li><i class="fa fa-phone" aria-hidden="true"></i>{{ headerContent.phonePrefix }}{{ site.phone }}</li>
            </ul>
          </div>
        </div>
        <div class="col-lg-2 col-md-3 col-sm-12 col-xs-12">
          <ul class="pull-right mb-0">
            <li>
              <RouterLink class="top-bar-hours" to="/sobre">{{ site.hours }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
  <!-- Main navigation: becomes sticky after scrolling past the top bar. -->
  <section ref="menuBar" class="mainmenu-area stricky h-86" :class="{ 'stricky-fixed': sticky }">
    <div class="container">
      <div class="row">
        <div class="col-lg-12 clearfix">
          <div class="logo pull-left">
            <RouterLink to="/">
              <img class="home-logo" src="/images/brand/logo-web.webp" :alt="site.name" width="420" height="140" />
            </RouterLink>
          </div>
          <nav
            ref="navigation"
            class="main-menu pull-left"
            :aria-label="headerContent.menuLabel"
            @focusout="onFocusOut"
          >
            <div class="navbar-header">
              <button
                class="navbar-toggle"
                ref="menuButton"
                :aria-label="headerContent.menuToggleLabel"
                aria-controls="medics-navigation"
                :aria-expanded="menuOpen"
                @click="toggleMenu(!menuOpen)"
                type="button"
              >
                <span class="icon-bar"></span>
                <span class="icon-bar"></span>
                <span class="icon-bar"></span>
              </button>
            </div>
            <div
              id="medics-navigation"
              class="navbar-collapse collapse clearfix medics-disclosures"
              :class="{ in: menuOpen }"
            >
              <ul class="navigation clearfix">
                <li
                  v-for="item in navigationItems"
                  :key="item.path"
                  :class="{ current: isCurrent(item.path), dropdown: item.children }"
                  :data-submenu="item.id"
                >
                  <template v-if="item.children">
                    <button
                      :id="item.id + '-toggle'"
                      type="button"
                      class="nav-trigger"
                      :aria-controls="item.id + '-submenu'"
                      :aria-expanded="openSubmenu === item.id"
                      @click="toggleSubmenu(item)"
                    >
                      {{ item.label }}
                    </button>
                    <ul
                      :id="item.id + '-submenu'"
                      :class="{ 'medics-submenu-open': openSubmenu === item.id }"
                    >
                      <li v-for="child in item.children" :key="child.path">
                        <RouterLink class="submenu-link" :to="child.path">
                          <i v-if="child.icon" class="fa" :class="child.icon" aria-hidden="true"></i>
                          <span>{{ child.label }}</span>
                        </RouterLink>
                      </li>
                      <li v-if="item.overviewLabel" class="submenu-overview">
                        <RouterLink class="submenu-link" :to="item.path">
                          {{ item.overviewLabel }}
                          <span aria-hidden="true">&rarr;</span>
                        </RouterLink>
                      </li>
                    </ul>
                  </template>
                  <RouterLink v-else :to="item.path">{{ item.label }}</RouterLink>
                </li>
              </ul>
            </div>
          </nav>
          <div class="mainmenu-right-box">
            <RouterLink class="rp1-02" to="/contato#mensagem"
              ><i class="fa fa-envelope-o" aria-hidden="true"></i> {{ headerContent.askAction }}</RouterLink
            >
          </div>
        </div>
      </div>
    </div>
  </section>
  <div class="medics-menu-spacer" :hidden="!sticky" :style="{ height: menuHeight + 'px' }"></div>
</template>
