<script setup lang="ts">
import { ref } from 'vue'

const drawer = ref(true)
const items = ref([
  { title: 'Dashboard', icon: 'mdi-view-dashboard-outline', value: 'dashboard' },
  { title: 'Customers', icon: 'mdi-account-group-outline', value: 'users' },
  { title: 'Orders', icon: 'mdi-cart-outline', value: 'orders' },
  { title: 'Analytics', icon: 'mdi-chart-timeline-variant', value: 'analytics' },
  { title: 'Settings', icon: 'mdi-cog-outline', value: 'settings' },
])
</script>

<template>
  <v-app>
    <!-- Navigation Drawer -->
    <v-navigation-drawer 
      v-model="drawer" 
      color="surface"
      class="border-e"
      width="280"
      floating
    >
      <!-- Logo Area -->
      <div class="d-flex align-center pa-6">
        <v-avatar color="primary" size="40" rounded="lg" class="mr-3">
          <v-icon icon="mdi-shield-crown" color="white" size="24"></v-icon>
        </v-avatar>
        <div>
          <div class="text-h6 font-weight-bold text-primary" style="line-height: 1.2">Admin<span class="text-grey-darken-1">Panel</span></div>
          <div class="text-caption text-grey">Enterprise Edition</div>
        </div>
      </div>

      <div class="px-4 mb-4">
         <div class="text-caption font-weight-bold text-grey-lighten-1 mb-2 text-uppercase ls-1">Menu</div>
         <v-list density="comfortable" nav class="pa-0">
            <v-list-item
               v-for="(item, i) in items"
               :key="i"
               :value="item.value"
               rounded="lg"
               color="primary"
               class="mb-1"
            >
               <template v-slot:prepend>
                  <v-icon :icon="item.icon" size="small" class="mr-3"></v-icon>
               </template>
               <v-list-item-title class="font-weight-medium text-body-2">{{ item.title }}</v-list-item-title>
            </v-list-item>
         </v-list>
      </div>

      <template v-slot:append>
        <div class="pa-4">
          <v-card variant="flat" color="primary" rounded="lg" class="pa-4 mb-4">
             <div class="d-flex align-start">
                <v-icon icon="mdi-information text-white" class="mb-2"></v-icon>
                <v-spacer></v-spacer>
                <v-btn icon density="compact" variant="text" color="white" size="small">
                    <v-icon icon="mdi-close" size="small"></v-icon>
                </v-btn>
             </div>
             <div class="text-white text-body-2 font-weight-medium mb-1">New Update Available!</div>
             <div class="text-white text-caption opacity-80 mb-3">Upgrade to version 2.0 for better performance.</div>
             <v-btn block color="white" variant="flat" size="small" class="text-primary font-weight-bold">Upgrade</v-btn>
          </v-card>

          <v-btn block color="error" variant="text" prepend-icon="mdi-logout" class="justify-start px-4">
            Logout
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- App Bar -->
    <v-app-bar flat color="surface" height="72" class="border-b pl-2 pr-4">
      <v-app-bar-nav-icon @click="drawer = !drawer" color="grey-darken-1"></v-app-bar-nav-icon>
      
      <v-text-field
        density="compact"
        variant="outlined"
        label="Search..."
        prepend-inner-icon="mdi-magnify"
        hide-details
        single-line
        rounded="lg"
        color="primary"
        style="max-width: 300px"
        class="ml-2"
        bg-color="grey-lighten-4 border-none"
      ></v-text-field>

      <v-spacer></v-spacer>
      
      <v-btn icon class="mr-2" color="grey-darken-1">
         <v-badge dot color="error" offset-x="2" offset-y="2">
            <v-icon icon="mdi-bell-outline"></v-icon>
         </v-badge>
      </v-btn>

       <v-menu min-width="200px" rounded offset-y>
        <template v-slot:activator="{ props }">
          <v-btn
            icon
            v-bind="props"
            class="ml-1"
          >
            <v-avatar color="primary-lighten-5" size="40">
              <v-img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="John"></v-img>
            </v-avatar>
          </v-btn>
        </template>
        <v-card width="240" rounded="lg" elevation="10">
          <v-list>
            <v-list-item
                prepend-avatar="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                title="Qhoirul Anwar"
                subtitle="admin@vuetify.app"
            ></v-list-item>
          </v-list>
          <v-divider></v-divider>
          <v-list density="compact" nav>
            <v-list-item prepend-icon="mdi-account-outline" title="Profile" value="profile"></v-list-item>
            <v-list-item prepend-icon="mdi-cog-outline" title="Settings" value="settings"></v-list-item>
            <v-divider class="my-2"></v-divider>
            <v-list-item prepend-icon="mdi-logout" title="Logout" value="logout" color="error"></v-list-item>
          </v-list>
        </v-card>
      </v-menu>

    </v-app-bar>

    <v-main class="bg-background">
      <v-container class="pa-8" fluid>
         <!-- Breadcrumbs for context -->
        <div class="mb-6">
            <h1 class="text-h4 font-weight-bold text-grey-darken-3">Overview</h1>
            <div class="text-subtitle-2 text-grey">Welcome back, here's what's happening today.</div>
        </div>
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.v-field--variant-outlined .v-field__outline__start,
.v-field--variant-outlined .v-field__outline__end {
    border-color: transparent !important;
}
</style>
