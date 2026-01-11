<template>
  <BaseCard class="mb-6">
    <v-card-title class="py-4 border-b">
      <span class="text-h6 font-weight-bold text-grey-darken-3">Traffic Source</span>
    </v-card-title>
    <v-card-text class="pt-4">
      <div class="d-flex align-center mb-6">
        <BaseIcon icon="ic:baseline-search" color="error" class="mr-3" size="large" />
        <div class="flex-grow-1">
          <div class="d-flex justify-space-between mb-1">
            <div class="text-body-2 font-weight-bold">Organic Search</div>
            <div class="text-body-2 font-weight-bold">65%</div>
          </div>
          <v-progress-linear model-value="65" color="error" height="6" rounded/>
        </div>
      </div>
      <div class="d-flex align-center mb-6">
        <BaseIcon icon="ic:baseline-people" color="info" class="mr-3" size="large" />
        <div class="flex-grow-1">
          <div class="d-flex justify-space-between mb-1">
            <div class="text-body-2 font-weight-bold">Social Media</div>
            <div class="text-body-2 font-weight-bold">20%</div>
          </div>
          <v-progress-linear model-value="20" color="info" height="6" rounded/>
        </div>
      </div>
      <div class="d-flex align-center">
        <BaseIcon icon="ic:baseline-link" color="warning" class="mr-3" size="large" />
        <div class="flex-grow-1">
          <div class="d-flex justify-space-between mb-1">
            <div class="text-body-2 font-weight-bold">Referral</div>
            <div class="text-body-2 font-weight-bold">15%</div>
          </div>
          <v-progress-linear model-value="15" color="warning" height="6" rounded/>
        </div>
      </div>
    </v-card-text>
  </BaseCard>
</template>

<script setup lang="ts">
import BaseCard from '~/components/ui/BaseCard.vue'
import BaseIcon from '~/components/ui/BaseIcon.vue'
</script>
