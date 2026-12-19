<script setup lang="ts">
import type { MediaItem } from '~/types/MediaItem'
import { withBase } from '~/utils/withBase'

const props = defineProps<{ media: MediaItem[]; projectTitle: string; confidential?: boolean }>()
const emit = defineEmits<{ openLightbox: [media: MediaItem] }>()
const activeIndex = ref(0)
const videoElement = ref<HTMLVideoElement | null>(null)
const activeImage = ref<HTMLImageElement | null>(null)
const thumbnails = ref<HTMLElement | null>(null)
const mediaFailed = ref(false)
const mediaLoaded = ref(false)
const touchStartX = ref<number | null>(null)
const runtimeConfig = useRuntimeConfig()
const assetUrl = (path: string) => withBase(path, runtimeConfig.app.baseURL)

const activeMedia = computed(() => props.media[activeIndex.value])
const counter = computed(() => `${activeIndex.value + 1} / ${props.media.length}`)

function syncMediaState() {
  const image = activeImage.value
  if (image?.complete) {
    mediaLoaded.value = image.naturalWidth > 0
    mediaFailed.value = !mediaLoaded.value
    return
  }
  const video = videoElement.value
  if (video) {
    mediaLoaded.value = video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
    mediaFailed.value = !mediaLoaded.value && video.error !== null
  }
}

async function showSlide(index: number) {
  if (!props.media.length) return
  videoElement.value?.pause()
  activeIndex.value = (index + props.media.length) % props.media.length
  mediaFailed.value = false
  mediaLoaded.value = false
  await nextTick()
  syncMediaState()
}

function onKeydown(event: KeyboardEvent) {
  if (
    event.target instanceof HTMLInputElement ||
    event.target instanceof HTMLTextAreaElement ||
    event.target instanceof HTMLVideoElement
  ) {
    return
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    showSlide(activeIndex.value - 1)
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    showSlide(activeIndex.value + 1)
  }
}

function onTouchStart(event: TouchEvent) {
  touchStartX.value = event.changedTouches[0]?.clientX ?? null
}

function onTouchEnd(event: TouchEvent) {
  const endX = event.changedTouches[0]?.clientX
  if (touchStartX.value === null || endX === undefined) return
  const distance = endX - touchStartX.value
  if (Math.abs(distance) > 48) showSlide(activeIndex.value + (distance < 0 ? 1 : -1))
  touchStartX.value = null
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  syncMediaState()
  thumbnails.value?.querySelectorAll<HTMLImageElement>('img').forEach((image) => {
    if (image.complete && image.naturalWidth > 0) image.classList.add('is-loaded')
  })
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  videoElement.value?.pause()
})
</script>

<template>
  <div class="gallery">
    <div class="gallery-viewer" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
      <div v-if="activeMedia && !mediaLoaded && !mediaFailed" class="gallery-placeholder">
        <span class="gallery-placeholder-index">VISUAL STUDY / {{ counter }}</span>
        <strong>{{ projectTitle }}</strong>
        <span class="gallery-placeholder-note">
          {{ confidential ? 'SANITIZED VISUALS' : 'PROJECT MEDIA' }}
        </span>
      </div>
      <template v-if="activeMedia && !mediaFailed">
        <button
          v-if="activeMedia.type === 'image'"
          class="gallery-image-button"
          type="button"
          :aria-label="`Open full screen image: ${activeMedia.alt}`"
          @click="emit('openLightbox', activeMedia)"
        >
          <img
            :key="activeMedia.src"
            ref="activeImage"
            :src="assetUrl(activeMedia.src)"
            :alt="confidential ? `${projectTitle} — sanitized visual placeholder` : activeMedia.alt"
            width="1600"
            height="900"
            decoding="async"
            fetchpriority="high"
            :class="{ 'is-loading': !mediaLoaded }"
            @load="mediaLoaded = true"
            @error="mediaFailed = true"
          />
        </button>
        <video
          v-else
          :key="activeMedia.src"
          ref="videoElement"
          :src="assetUrl(activeMedia.src)"
          :poster="activeMedia.poster ? assetUrl(activeMedia.poster) : undefined"
          :aria-label="activeMedia.alt"
          controls
          playsinline
          preload="metadata"
          muted
          :class="{ 'is-loading': !mediaLoaded }"
          @loadeddata="mediaLoaded = true"
          @error="mediaFailed = true"
        ></video>
      </template>
      <div v-else class="gallery-placeholder">
        <span class="gallery-placeholder-index">VISUAL STUDY / {{ counter }}</span>
        <strong>{{ projectTitle }}</strong>
        <span class="gallery-placeholder-note">
          {{ confidential ? 'SANITIZED VISUALS' : 'ADD PROJECT MEDIA' }}
        </span>
      </div>
      <button
        class="gallery-arrow gallery-arrow--previous"
        type="button"
        :aria-label="'Previous media item'"
        @click="showSlide(activeIndex - 1)"
      >
        ←
      </button>
      <button
        class="gallery-arrow gallery-arrow--next"
        type="button"
        aria-label="Next media item"
        @click="showSlide(activeIndex + 1)"
      >
        →
      </button>
      <span class="gallery-counter" aria-live="polite">{{ counter }}</span>
    </div>
    <p v-if="activeMedia?.caption" class="gallery-caption">{{ activeMedia.caption }}</p>
    <div
      ref="thumbnails"
      class="gallery-thumbnails"
      role="tablist"
      :aria-label="`${projectTitle} media`"
    >
      <button
        v-for="(item, index) in media"
        :key="item.src"
        type="button"
        role="tab"
        :aria-selected="activeIndex === index"
        :aria-label="`Show ${item.type}: ${item.caption || item.alt}`"
        :class="{ 'is-active': activeIndex === index }"
        @click="showSlide(index)"
      >
        <img
          v-if="item.type === 'image'"
          :src="assetUrl(item.src)"
          :alt="''"
          width="160"
          height="90"
          loading="lazy"
          decoding="async"
          @load="($event.target as HTMLImageElement).classList.add('is-loaded')"
          @error="($event.target as HTMLImageElement).style.opacity = '0'"
        />
        <span v-else class="video-thumbnail">▶</span>
        <span v-if="confidential" class="thumbnail-sanitized">{{ index + 1 }}</span>
      </button>
    </div>
  </div>
</template>
