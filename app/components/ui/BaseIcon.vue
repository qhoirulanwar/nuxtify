<template>
  <Icon
    v-bind="$attrs"
    :name="(icon || name) || ''"
    :style="iconStyle"
  >
    <slot/>
  </Icon>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  icon?: string
  name?: string
  color?: string
}>()

// Map Vuetify color names to CSS variables or direct colors
const iconStyle = computed(() => {
  if (!props.color) return {}
  
  // Common Vuetify color mappings
  const colorMap: Record<string, string> = {
    'primary': 'rgb(var(--v-theme-primary))',
    'secondary': 'rgb(var(--v-theme-secondary))',
    'error': 'rgb(var(--v-theme-error))',
    'info': 'rgb(var(--v-theme-info))',
    'success': 'rgb(var(--v-theme-success))',
    'warning': 'rgb(var(--v-theme-warning))',
    'white': '#ffffff',
    'black': '#000000',
  }
  
  // Check if it's a Vuetify color name or a custom color
  const color = colorMap[props.color] || props.color
  
  return {
    color: color
  }
})
</script>
