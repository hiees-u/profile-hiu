<script setup lang="ts">
import { useScrollSpy } from '~/composables/useScrollSpy'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
const { activeSection } = useScrollSpy(['home', ...links.map((link) => link.id)])
const menuOpen = ref(false)
const menuElement = ref<HTMLElement | null>(null)
const runtimeConfig = useRuntimeConfig()
const logoUrl = `${runtimeConfig.app.baseURL}logo-hiu-portfolio.png`

function closeMenu() {
  menuOpen.value = false
}

function handleMenuKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
  if (event.key !== 'Tab' || !menuOpen.value || !menuElement.value) return
  const focusable = Array.from(
    menuElement.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
  )
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}

watch(menuOpen, async (open) => {
  if (open) {
    await nextTick()
    menuElement.value?.querySelector<HTMLElement>('a')?.focus()
  }
})
</script>

<template>
  <header class="site-header">
    <div class="site-container header-inner">
      <a class="brand" href="#home" aria-label="Nguyen Minh Hieu — home" @click="closeMenu">
        <img class="brand-logo" :src="logoUrl" alt="" width="36" height="36" />
        <span class="brand-name">NGUYEN MINH HIEU <small>FULL-STACK DEVELOPER</small></span>
      </a>
      <nav class="desktop-nav" aria-label="Main navigation">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          :aria-current="activeSection === link.id ? 'location' : undefined"
        >
          {{ link.label }}
        </a>
      </nav>
      <div class="header-actions">
        <ThemeToggle />
        <a class="header-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
          @keydown="handleMenuKeydown"
        >
          <span></span><span></span>
        </button>
      </div>
    </div>
    <div
      v-if="menuOpen"
      id="mobile-navigation"
      ref="menuElement"
      class="mobile-nav"
      @keydown="handleMenuKeydown"
    >
      <nav class="site-container" aria-label="Mobile navigation">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          :aria-current="activeSection === link.id ? 'location' : undefined"
          @click="closeMenu"
        >
          {{ link.label }} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </div>
  </header>
</template>
