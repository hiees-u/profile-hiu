<script setup lang="ts">
import { projects } from '~/data/projects'
import { useReveal } from '~/composables/useReveal'

useReveal()

const description =
  'Nguyen Minh Hieu is a Full-stack Developer in Ho Chi Minh City with nearly two years of experience building web applications with Vue, Nuxt, React, Node.js, NestJS, and Hapi.js.'

useSeoMeta({
  title: 'Nguyen Minh Hieu — Full-stack Developer',
  description,
  ogTitle: 'Nguyen Minh Hieu — Full-stack Developer',
  ogDescription: description,
  ogType: 'website',
  ogLocale: 'en_US',
  ogImage: '/logo-hiu-portfolio.png',
  ogImageAlt: 'Nguyen Minh Hieu — Full-stack Developer',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Nguyen Minh Hieu — Full-stack Developer',
  twitterDescription: description,
  twitterImage: '/logo-hiu-portfolio.png',
  twitterImageAlt: 'Nguyen Minh Hieu — Full-stack Developer',
})

useHead({
  meta: [{ name: 'theme-color', content: '#F4F3EE' }],
})

const activeFilter = ref<import('~/components/ProjectFilter.vue').ProjectFilterValue>('all')
const activeProject = ref<(typeof projects)[number] | null>(null)
const filteredProjects = computed(() => {
  const filter = activeFilter.value
  return filter === 'all'
    ? projects
    : projects.filter((project) => project.categories.includes(filter))
})
const featuredProject = computed(
  () => filteredProjects.value.find((project) => project.slug === 'smart-check') ?? null,
)
const secondaryProjects = computed(() =>
  filteredProjects.value.filter((project) => project.slug !== 'smart-check'),
)
</script>

<template>
  <div>
    <a class="skip-link" href="#main-content">Skip to content</a>
    <AppHeader />
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceTimeline />
      <section id="projects" class="section-block projects-section">
        <div class="site-container">
          <div class="section-heading section-heading--projects" data-reveal>
            <div>
              <p class="eyebrow"><span class="eyebrow-index">05</span> SELECTED WORK</p>
              <h2 class="section-title">Work in<br />focus<span>.</span></h2>
            </div>
            <p class="section-intro">
              Production interfaces, product workflows, and independent builds.
            </p>
          </div>
          <ProjectFilter v-model="activeFilter" />
          <ProjectCard
            v-if="featuredProject"
            :project="featuredProject"
            featured
            @select="activeProject = $event"
          />
          <div
            class="projects-grid"
            :class="{ 'projects-grid--solo': secondaryProjects.length === 1 }"
            aria-live="polite"
          >
            <ProjectCard
              v-for="(project, index) in secondaryProjects"
              :key="project.slug"
              :project="project"
              :style="{ '--project-order': index }"
              @select="activeProject = $event"
            />
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
    <AppFooter />
    <ProjectModal v-if="activeProject" :project="activeProject" @close="activeProject = null" />
  </div>
</template>
