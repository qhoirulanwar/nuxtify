<template>
  <BaseCard hover class="h-100 pa-2">
    <v-card-text>
      <div class="d-flex justify-space-between align-start mb-4">
        <BaseAvatar :color="color" variant="tonal" rounded="lg" size="48">
          <BaseIcon :icon="icon" size="24" />
        </BaseAvatar>
        <div 
          v-if="trendColor === 'success'"
          class="d-flex align-center bg-green-lighten-5 px-2 py-1 rounded" 
        >
          <BaseIcon icon="ic:baseline-arrow-upward" color="success" size="x-small" class="mr-1" />
          <span class="text-success text-caption font-weight-bold">{{ trend }}</span>
        </div>
        <div 
          v-else
          class="d-flex align-center bg-red-lighten-5 px-2 py-1 rounded" 
        >
          <BaseIcon icon="ic:baseline-arrow-downward" color="error" size="x-small" class="mr-1" />
          <span class="text-error text-caption font-weight-bold">{{ trend }}</span>
        </div>
      </div>
      
      <div class="text-h4 font-weight-bold mb-1 text-grey-darken-3">{{ value }}</div>
      <div class="text-subtitle-2 text-grey-darken-1 mb-1">{{ title }}</div>
      <div class="text-caption text-grey">{{ caption }}</div>
    </v-card-text>
  </BaseCard>
</template>

<script setup lang="ts">
import BaseCard from '~/components/ui/BaseCard.vue'
import BaseAvatar from '~/components/ui/BaseAvatar.vue'
import BaseIcon from '~/components/ui/BaseIcon.vue'

defineProps<{
  title: string
  value: string
  icon: string
  color: string
  trend: string
  trendColor: string
  caption: string
}>()
</script>
