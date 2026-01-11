<template>
  <BaseCard color="indigo-lighten-5" class="border-dashed border-primary">
    <v-card-text class="pa-6">
      <div class="d-flex align-center mb-3">
        <BaseAvatar color="primary" class="mr-3">
          <BaseIcon icon="ic:baseline-star" color="white" />
        </BaseAvatar>
        <div>
          <div class="text-h6 font-weight-bold text-primary">Pro Plan</div>
          <div class="text-caption text-indigo-darken-1">Unlock advanced analytics</div>
        </div>
      </div>
      <p class="text-body-2 text-indigo-darken-2 mb-4">
        Get 50% off for the first 3 months when you upgrade today.
      </p>
      <BaseButton color="primary" block variant="flat">Upgrade Now</BaseButton>
    </v-card-text>
  </BaseCard>
</template>

<script setup lang="ts">
import BaseCard from '~/components/ui/BaseCard.vue'
import BaseButton from '~/components/ui/BaseButton.vue'
import BaseAvatar from '~/components/ui/BaseAvatar.vue'
import BaseIcon from '~/components/ui/BaseIcon.vue'
</script>
