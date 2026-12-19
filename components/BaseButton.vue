<script setup lang="ts">
withDefaults(
  defineProps<{
    href?: string
    variant?: 'primary' | 'secondary' | 'text'
    type?: 'button' | 'submit'
    target?: string
    rel?: string
    ariaLabel?: string
  }>(),
  { variant: 'primary', type: 'button' },
)
</script>

<template>
  <a
    v-if="href"
    :href="href"
    :target="target"
    :rel="rel"
    :aria-label="ariaLabel"
    class="button"
    :class="`button--${variant}`"
  >
    <slot />
  </a>
  <button v-else :type="type" :aria-label="ariaLabel" class="button" :class="`button--${variant}`">
    <slot />
  </button>
</template>
