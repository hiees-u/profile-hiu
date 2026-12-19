<script setup lang="ts">
import type { ProjectCategory } from '~/types/Project'

export type ProjectFilterValue = 'all' | ProjectCategory

defineProps<{ modelValue: ProjectFilterValue }>()
const emit = defineEmits<{ 'update:modelValue': [value: ProjectFilterValue] }>()

const filters: { label: string; value: ProjectFilterValue }[] = [
  { label: 'All projects', value: 'all' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Personal', value: 'personal' },
  { label: 'Websites', value: 'websites' },
]
</script>

<template>
  <div class="project-filters" role="group" aria-label="Filter projects">
    <button
      v-for="filter in filters"
      :key="filter.value"
      type="button"
      :aria-pressed="modelValue === filter.value"
      :class="{ 'is-active': modelValue === filter.value }"
      @click="emit('update:modelValue', filter.value)"
    >
      {{ filter.label }}
    </button>
  </div>
</template>
