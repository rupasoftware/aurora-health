<script setup>
import { onMounted, onUnmounted, shallowRef, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navigationItems } from '../config/navigation.js'
import { site } from '../config/site.js'

const route = useRoute()
const topBar = useTemplateRef('topBar')
const menuBar = useTemplateRef('menuBar')
const navigation = useTemplateRef('navigation')
const menuButton = useTemplateRef('menuButton')
const menuOpen = shallowRef(false)
const openSubmenu = shallowRef(null)
const sticky = shallowRef(false)
const menuHeight = shallowRef(0)
const smallScreen = window.matchMedia('(max-width: 767px)')
const listeners = new AbortController()

function isCurrent(path) {
  const current = route.matched[0]?.aliasOf?.path ?? route.path
  return path === '/' ? current === '/' : current === path || current.startsWith(path + '/')
}

function toggleMenu(open) {
  menuOpen.value = open
  if (!open) openSubmenu.value = null
}

function hasSubmenu(item) {
  return Boolean(item.children && (!item.childrenOnCurrentRoute || isCurrent(item.path)))
}

function toggleSubmenu(item) {
  openSubmenu.value = openSubmenu.value === item.id ? null : item.id
}

function openOnHover(event, item) {
  if (hasSubmenu(item) && !smallScreen.matches && event.pointerType === 'mouse') {
    openSubmenu.value = item.id
  }
}

function closeOnLeave(event, item) {
  if (
    openSubmenu.value &&
    openSubmenu.value === item.id &&
    !smallScreen.matches &&
    event.pointerType === 'mouse' &&
    !event.currentTarget.querySelector('ul').contains(document.activeElement)
  ) {
    openSubmenu.value = null
  }
}

function onFocusOut(event) {
  const dropdown = event.target.closest('.dropdown')
  if (dropdown?.dataset.submenu === openSubmenu.value && !dropdown.contains(event.relatedTarget)) {
    openSubmenu.value = null
  }
}

function onEscape(event) {
  if (event.key !== 'Escape') return
  if (openSubmenu.value) {
    navigation.value.querySelector('#' + openSubmenu.value + '-toggle')?.focus()
    openSubmenu.value = null
  } else if (menuOpen.value) {
    toggleMenu(false)
    menuButton.value.focus()
  }
}

function updateHeader() {
  sticky.value = window.scrollY > topBar.value.offsetHeight
  menuHeight.value = menuBar.value.offsetHeight
}

watch(
  () => route.fullPath,
  () => toggleMenu(false),
)

onMounted(() => {
  const { signal } = listeners
  window.addEventListener('scroll', updateHeader, { signal, passive: true })
  window.addEventListener('resize', updateHeader, { signal })
  smallScreen.addEventListener('change', () => toggleMenu(false), { signal })
  document.addEventListener('keydown', onEscape, { signal })
  document.addEventListener(
    'click',
    (event) => {
      if (!navigation.value.contains(event.target)) toggleMenu(false)
    },
    { signal },
  )
  updateHeader()
})

onUnmounted(() => listeners.abort())
</script>

<template>
  <section ref="topBar" class="top-bar-area">
    <div class="container">
      <div class="row">
        <div class="col-lg-10 col-md-4 col-sm-12 col-xs-12">
          <div class="top-left">
            <ul class="top-contact-info">
              <li><i class="fa fa-map-marker" aria-hidden="true"></i>{{ site.address }}</li>
              <li><i class="fa fa-envelope" aria-hidden="true"></i>{{ site.email }}</li>
              <li><i class="fa fa-phone" aria-hidden="true"></i>Telefone: {{ site.phone }}</li>
            </ul>
          </div>
        </div>
        <div class="col-lg-2 col-md-3 col-sm-12 col-xs-12">
          <ul class="pull-right mb-0">
            <li class="blink_me">
              <RouterLink class="rp1" to="/sobre">{{ site.hours }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
  <section ref="menuBar" class="mainmenu-area stricky h-86" :class="{ 'stricky-fixed': sticky }">
    <div class="container">
      <div class="row">
        <div class="col-lg-12 clearfix">
          <div class="logo pull-left">
            <RouterLink to="/"
              ><span class="home-logo-mark" aria-hidden="true">+</span><span>{{ site.name }}</span>
            </RouterLink>
          </div>
          <nav
            ref="navigation"
            class="main-menu pull-left"
            aria-label="Menu principal"
            @focusout="onFocusOut"
          >
            <div class="navbar-header">
              <button
                class="navbar-toggle"
                ref="menuButton"
                aria-label="Abrir ou fechar o menu"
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
                  :class="{ current: isCurrent(item.path), dropdown: hasSubmenu(item) }"
                  :data-submenu="item.id"
                  @pointerenter="openOnHover($event, item)"
                  @pointerleave="closeOnLeave($event, item)"
                >
                  <RouterLink :to="item.path">{{ item.label }}</RouterLink>
                  <template v-if="hasSubmenu(item)">
                    <button
                      :id="item.id + '-toggle'"
                      type="button"
                      class="dropdown-btn"
                      :aria-label="'Submenu de ' + item.label.toLowerCase()"
                      :aria-controls="item.id + '-submenu'"
                      :aria-expanded="openSubmenu === item.id"
                      @click="toggleSubmenu(item)"
                    ></button>
                    <ul
                      :id="item.id + '-submenu'"
                      :class="{ 'medics-submenu-open': openSubmenu === item.id }"
                    >
                      <li v-for="child in item.children" :key="child.path">
                        <RouterLink :to="child.path">{{ child.label }}</RouterLink>
                      </li>
                    </ul>
                  </template>
                </li>
              </ul>
            </div>
          </nav>
          <div class="mainmenu-right-box">
            <RouterLink class="rp1-02" to="/contato#mensagem"
              ><i class="fa fa-envelope-o" aria-hidden="true"></i> Envie uma pergunta</RouterLink
            >
          </div>
        </div>
      </div>
    </div>
  </section>
  <div class="medics-menu-spacer" :hidden="!sticky" :style="{ height: menuHeight + 'px' }"></div>
</template>
