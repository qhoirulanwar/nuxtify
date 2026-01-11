<template>
  <v-btn
    v-bind="$attrs"
    class="text-capitalize"
    density="compact"
    rounded="lg"
  >
    <template v-if="prependIcon || $slots.prepend" #prepend>
      <slot name="prepend">
        <BaseIcon v-if="prependIcon" :icon="prependIcon" />
      </slot>
    </template>

    <slot />

    <template v-if="appendIcon || $slots.append" #append>
      <slot name="append">
        <BaseIcon v-if="appendIcon" :icon="appendIcon" />
      </slot>
    </template>
  </v-btn>
</template>

<script setup lang="ts">
import BaseIcon from '~/components/ui/BaseIcon.vue'

defineProps<{
  prependIcon?: string
  appendIcon?: string
}>()
</script>
