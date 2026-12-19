<script setup lang="ts">
import type { MediaItem } from '~/types/MediaItem'
import { withBase } from '~/utils/withBase'

const props = defineProps<{
  media: MediaItem | null
  confidential?: boolean
  projectTitle: string
}>()
const emit = defineEmits<{ close: [] }>()
const closeButton = ref<HTMLButtonElement | null>(null)
const imageElement = ref<HTMLImageElement | null>(null)
const imageFailed = ref(false)
const imageLoaded = ref(false)
const runtimeConfig = useRuntimeConfig()
const assetUrl = (path: string) => withBase(path, runtimeConfig.app.baseURL)

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.stopPropagation()
    emit('close')
  } else if (event.key === 'Tab') {
    event.preventDefault()
    closeButton.value?.focus()
  }
}

watch(
  () => props.media,
  async (media) => {
    if (media) {
      imageFailed.value = false
      imageLoaded.value = false
      await nextTick()
      closeButton.value?.focus()
      const image = imageElement.value
      if (image?.complete) {
        imageLoaded.value = image.naturalWidth > 0
        imageFailed.value = !imageLoaded.value
      }
    }
  },
)

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <div
      v-if="media"
      class="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="`${projectTitle} image viewer`"
      @click.self="emit('close')"
    >
      <button
        ref="closeButton"
        class="lightbox-close"
        type="button"
        aria-label="Close image viewer"
        @click="emit('close')"
      >
        ×
      </button>
      <figure class="lightbox-content">
        <img
          v-if="!imageFailed"
          ref="imageElement"
          :src="assetUrl(media.src)"
          :alt="confidential ? `${projectTitle} — sanitized visual placeholder` : media.alt"
          width="1920"
          height="1080"
          decoding="async"
          :class="{ 'is-loaded': imageLoaded }"
          @load="imageLoaded = true"
          @error="imageFailed = true"
        />
        <div v-else class="gallery-placeholder">
          <span class="gallery-placeholder-index">IMAGE / PREVIEW</span>
          <strong>{{ projectTitle }}</strong>
          <span class="gallery-placeholder-note">IMAGE UNAVAILABLE</span>
        </div>
        <figcaption v-if="media.caption">{{ media.caption }}</figcaption>
      </figure>
    </div>
  </Teleport>
</template>
