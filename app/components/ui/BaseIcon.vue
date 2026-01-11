<template>
  <Icon
    v-bind="$attrs"
    :name="(icon || name) || ''"
  >
    <slot/>
  </Icon>
</template>

<script setup lang="ts">
defineProps<{
  icon?: string
  name?: string
}>()
</script>
