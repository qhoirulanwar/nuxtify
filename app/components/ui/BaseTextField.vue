<template>
  <v-text-field
    v-bind="$attrs"
    variant="outlined"
    density="compact"
    hide-details="auto"
    color="primary"
    class="rounded-lg"
    rounded="lg"
  >
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
  </v-text-field>
</template>

<script setup lang="ts">
// Wrapper for Vuetify v-text-field with project-specific defaults
</script>
