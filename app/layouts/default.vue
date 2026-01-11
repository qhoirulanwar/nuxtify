<script setup lang="ts">
import { ref } from 'vue'

const drawer = ref(true)
const items = ref([
  { title: 'Dashboard', icon: 'mdi-view-dashboard', value: 'dashboard' },
  { title: 'Users', icon: 'mdi-account-group', value: 'users' },
  { title: 'Settings', icon: 'mdi-cog', value: 'settings' },
])
</script>

<template>
  <v-app>
    <v-navigation-drawer 
      v-model="drawer" 
      color="grey-darken-4"
    >
        <div class="d-flex align-center justify-center pa-6">
            <v-icon icon="mdi-shield-crown" size="large" class="mr-2" color="primary"></v-icon>
            <span class="text-h6 font-weight-bold">Admin Panel</span>
        </div>

        <v-divider></v-divider>

      <v-list density="compact" nav>
        <v-list-item
          v-for="(item, i) in items"
          :key="i"
          :value="item.value"
          :prepend-icon="item.icon"
          rounded="lg"
        >
          <v-list-item-title class="font-weight-medium">{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
        
        <template v-slot:append>
            <div class="pa-4">
                <v-btn block color="error" variant="tonal" prepend-icon="mdi-logout">
                    Logout
                </v-btn>
            </div>
        </template>
    </v-navigation-drawer>

    <v-app-bar flat border="b">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-app-bar-title class="text-subtitle-1 text-grey-darken-1">Home / Dashboard</v-app-bar-title>
      <v-spacer></v-spacer>
      
      <v-btn icon class="mr-2">
         <v-badge dot color="error">
            <v-icon icon="mdi-bell-outline"></v-icon>
         </v-badge>
      </v-btn>

       <v-menu min-width="200px" rounded>
        <template v-slot:activator="{ props }">
          <v-btn
            icon
            v-bind="props"
          >
            <v-avatar color="primary" variant="tonal">
              <span class="text-h6">QA</span>
            </v-avatar>
          </v-btn>
        </template>
        <v-card>
          <v-card-text>
            <div class="mx-auto text-center">
              <v-avatar color="primary" variant="tonal">
                <span class="text-h5">QA</span>
              </v-avatar>
              <h3 class="mt-2 text-h6 font-weight-medium">Qhoirul Anwar</h3>
              <p class="text-caption mt-1">
                admin@vuetify.app
              </p>
              <v-divider class="my-3"></v-divider>
              <v-btn rounded variant="text">
                Edit Account
              </v-btn>
              <v-divider class="my-3"></v-divider>
              <v-btn rounded variant="text">
                Disconnect
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-menu>

    </v-app-bar>

    <v-main class="bg-grey-lighten-5">
      <v-container fluid class="pa-6">
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.v-list-item--active {
    color: rgb(var(--v-theme-primary));
}
</style>
