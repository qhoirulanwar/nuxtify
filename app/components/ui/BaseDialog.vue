<template>
  <v-dialog
    v-bind="$attrs"
    transition="dialog-bottom-transition"
    scrollable
  >
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
  </v-dialog>
</template>

<script setup lang="ts">
// Wrapper for Vuetify v-dialog with project-specific defaults
</script>
