<script setup lang="ts">
import type { Project } from '~/types/Project'
import type { MediaItem } from '~/types/MediaItem'

const props = defineProps<{ project: Project }>()
const emit = defineEmits<{ close: [] }>()
const projectClassification = computed(() =>
  [
    props.project.engagement,
    ...props.project.categories.filter((category) => category !== props.project.engagement),
  ].join(' · '),
)
const dialog = ref<HTMLElement | null>(null)
const lightboxMedia = ref<MediaItem | null>(null)
const lightboxReturnFocus = ref<HTMLElement | null>(null)
let previouslyFocused: HTMLElement | null = null
let previousOverflow = ''

function openLightbox(media: MediaItem) {
  lightboxReturnFocus.value =
    document.activeElement instanceof HTMLElement ? document.activeElement : null
  lightboxMedia.value = media
}

function closeLightbox() {
  lightboxMedia.value = null
  nextTick(() => lightboxReturnFocus.value?.focus())
}

function close() {
  if (lightboxMedia.value) {
    closeLightbox()
    return
  }
  emit('close')
}

function handleKeydown(event: KeyboardEvent) {
  if (lightboxMedia.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
  } else if (event.key === 'Tab' && dialog.value) {
    const focusable = Array.from(
      dialog.value.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], video[controls], [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.offsetParent !== null)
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
}

onMounted(async () => {
  previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', handleKeydown)
  await nextTick()
  dialog.value?.querySelector<HTMLElement>('button')?.focus()
})

onBeforeUnmount(() => {
  document.body.style.overflow = previousOverflow
  window.removeEventListener('keydown', handleKeydown)
  previouslyFocused?.focus()
})
</script>

<template>
  <Teleport to="body">
    <div class="modal-backdrop" @click.self="emit('close')">
      <section
        ref="dialog"
        class="project-modal"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`modal-title-${project.slug}`"
      >
        <button
          class="modal-close"
          type="button"
          aria-label="Close project details"
          @click="emit('close')"
        >
          ×
        </button>
        <div class="modal-layout">
          <div class="modal-main">
            <div class="modal-heading">
              <p class="eyebrow">
                {{ projectClassification
                }}<span v-if="project.period"> · {{ project.period }}</span>
              </p>
              <h2 :id="`modal-title-${project.slug}`">{{ project.title }}</h2>
              <p>{{ project.description }}</p>
              <div v-if="project.confidential" class="sanitized-note">
                <span aria-hidden="true">◈</span> Sanitized visuals · No real production or
                confidential business data is shown.
              </div>
            </div>
            <ProjectGallery
              :media="project.media"
              :project-title="project.title"
              :confidential="project.confidential"
              @open-lightbox="openLightbox($event)"
            />
          </div>
          <aside class="modal-aside">
            <p class="eyebrow">MY ROLE</p>
            <h3>{{ project.role }}</h3>
            <p class="project-period-detail">
              <span>Period</span>
              {{ project.period ?? 'Not provided' }}
            </p>
            <ul class="project-detail-list">
              <li v-for="detail in project.details" :key="detail">{{ detail }}</li>
            </ul>
            <template v-if="project.problemSolutionResult?.length">
              <p class="eyebrow modal-detail-title">Problem — Solution — Result</p>
              <div
                v-for="item in project.problemSolutionResult"
                :key="item.problem"
                class="project-case-study"
              >
                <p><strong>Problem</strong>{{ item.problem }}</p>
                <p><strong>Solution</strong>{{ item.solution }}</p>
                <p><strong>Result</strong>{{ item.result }}</p>
              </div>
            </template>
            <template v-if="project.architecture?.length">
              <p class="eyebrow modal-detail-title">Architecture</p>
              <div class="project-architecture" aria-label="Simple architecture diagram">
                <span
                  v-for="(layer, index) in project.architecture"
                  :key="layer"
                  class="architecture-layer"
                >
                  {{ layer }}
                  <span v-if="index < project.architecture!.length - 1" aria-hidden="true">↓</span>
                </span>
              </div>
            </template>
            <p v-if="project.tags.length" class="eyebrow modal-tech-title">PROJECT TAGS</p>
            <div v-if="project.tags.length" class="tag-list">
              <BaseTag v-for="tag in project.tags" :key="tag" :label="tag" />
            </div>
            <a
              v-if="project.liveUrl"
              class="button button--primary modal-live-link"
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              >{{ project.linkLabel ?? 'Live demo' }} <span aria-hidden="true">↗</span></a
            >
          </aside>
        </div>
      </section>
      <ImageLightbox
        :media="lightboxMedia"
        :confidential="project.confidential"
        :project-title="project.title"
        @close="closeLightbox"
      />
    </div>
  </Teleport>
</template>
