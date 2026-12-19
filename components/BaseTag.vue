<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <span class="base-tag">{{ label }}</span>
</template>
