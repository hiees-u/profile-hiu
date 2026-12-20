<script setup lang="ts">
import type { Project } from '~/types/Project'
import { withBase } from '~/utils/withBase'

const props = defineProps<{ project: Project; featured?: boolean }>()
defineEmits<{ select: [project: Project] }>()
const coverFailed = ref(false)
const coverLoaded = ref(false)
const previewFailed = ref(false)
const coverMedia = ref<HTMLIFrameElement | HTMLImageElement | HTMLVideoElement | null>(null)
let previewTimeout: number | undefined
const runtimeConfig = useRuntimeConfig()
const assetUrl = (path: string) => withBase(path, runtimeConfig.app.baseURL)
const projectClassification = (project: Project) =>
  [
    project.engagement,
    ...project.categories.filter((category) => category !== project.engagement),
  ].join(' · ')

onMounted(() => {
  if (coverMedia.value instanceof HTMLIFrameElement) {
    previewTimeout = window.setTimeout(() => {
      if (!coverLoaded.value) previewFailed.value = true
    }, props.project.previewTimeoutMs ?? 10000)
  }

  const media = coverMedia.value
  if (media instanceof HTMLImageElement && media.complete) {
    coverLoaded.value = media.naturalWidth > 0
    coverFailed.value = !coverLoaded.value
  } else if (media instanceof HTMLVideoElement) {
    coverLoaded.value = media.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
    coverFailed.value = !coverLoaded.value && media.error !== null
  }
})

onBeforeUnmount(() => {
  if (previewTimeout !== undefined) window.clearTimeout(previewTimeout)
})

function onPreviewLoad() {
  coverLoaded.value = true
  if (previewTimeout !== undefined) window.clearTimeout(previewTimeout)
}

function onPreviewError() {
  previewFailed.value = true
  if (previewTimeout !== undefined) window.clearTimeout(previewTimeout)
}
</script>

<template>
  <article
    class="project-card"
    :class="[`project-card--${project.slug}`, { 'project-card--featured': featured }]"
    data-reveal
  >
    <div class="project-card-layout">
      <button
        type="button"
        class="project-cover-button"
        :aria-label="`View details for ${project.title}`"
        @click="$emit('select', project)"
      >
        <div
          v-if="coverFailed || (!project.media[0] && (!project.previewUrl || previewFailed))"
          class="project-cover project-cover--placeholder"
          aria-hidden="true"
        >
          <div class="cover-placeholder">
            <span class="cover-placeholder-index">VISUAL STUDY / 01</span>
            <strong>{{ project.title }}</strong>
            <span class="cover-placeholder-note">
              {{ project.confidential ? 'SANITIZED VISUALS' : 'ADD PROJECT MEDIA' }}
            </span>
          </div>
        </div>
        <div
          v-else
          class="project-cover"
          :class="{ 'project-cover--loading': !coverLoaded && !coverFailed }"
        >
          <template v-if="!coverLoaded">
            <div class="cover-placeholder" aria-hidden="true">
              <span class="cover-placeholder-index">VISUAL STUDY / 01</span>
              <strong>{{ project.title }}</strong>
              <span class="cover-placeholder-note">
                {{
                  project.confidential
                    ? 'SANITIZED VISUALS'
                    : project.previewUrl && !previewFailed
                      ? 'LOADING WEBSITE'
                      : 'LOADING PREVIEW'
                }}
              </span>
            </div>
          </template>
          <iframe
            v-if="project.previewUrl && !previewFailed"
            ref="coverMedia"
            :src="project.previewUrl"
            :title="`${project.title} website preview`"
            loading="eager"
            sandbox="allow-scripts allow-same-origin allow-forms"
            referrerpolicy="no-referrer"
            tabindex="-1"
            aria-hidden="true"
            @load="onPreviewLoad"
            @error="onPreviewError"
          ></iframe>
          <img
            v-else-if="project.media[0]?.type === 'image'"
            ref="coverMedia"
            :src="assetUrl(project.media[0].src)"
            :alt="
              project.confidential
                ? `${project.title} — sanitized visual placeholder`
                : project.media[0].alt
            "
            width="1200"
            height="675"
            loading="lazy"
            decoding="async"
            @load="coverLoaded = true"
            @error="coverFailed = true"
          />
          <video
            v-else-if="project.media[0]"
            ref="coverMedia"
            :src="assetUrl(project.media[0].src)"
            :poster="project.media[0].poster ? assetUrl(project.media[0].poster) : undefined"
            muted
            playsinline
            preload="metadata"
            aria-hidden="true"
            @loadeddata="coverLoaded = true"
            @error="coverFailed = true"
          ></video>
        </div>
        <span v-if="project.confidential" class="sanitized-badge">Sanitized visuals</span>
        <span class="project-view" aria-hidden="true">VIEW PROJECT ↗</span>
      </button>
      <div class="project-card-content">
        <div class="project-title-line">
          <div class="project-title-meta">
            <span class="project-category">{{ projectClassification(project) }}</span>
            <span v-if="project.period" class="project-period">{{ project.period }}</span>
          </div>
          <h3>{{ project.title }}</h3>
          <p class="project-description">{{ project.description }}</p>
        </div>
        <div class="project-card-details">
          <p class="project-role"><span>ROLE</span>{{ project.role }}</p>
          <div v-if="project.tags.length" class="tag-list project-tags" aria-label="Technologies">
            <BaseTag v-for="tag in project.tags" :key="tag" :label="tag" />
          </div>
          <a
            v-if="project.liveUrl"
            :href="project.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="project-live-link"
            @click.stop
            >{{ project.linkLabel ?? 'Live demo' }} <span aria-hidden="true">↗</span></a
          >
        </div>
      </div>
    </div>
  </article>
</template>
