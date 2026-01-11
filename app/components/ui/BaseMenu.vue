<template>
  <v-menu
    v-bind="$attrs"
    transition="scale-transition"
  >
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
  </v-menu>
</template>

<script setup lang="ts">
// Wrapper for Vuetify v-menu with project-specific defaults
</script>
