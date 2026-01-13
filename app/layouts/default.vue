<script setup lang="ts">
import { ref } from 'vue'
import { useDisplay } from 'vuetify'
import BaseIcon from '~/components/ui/BaseIcon.vue'
import BaseTextField from '~/components/ui/BaseTextField.vue';

const { mobile } = useDisplay()

const drawer = ref(true)
const rail = ref(false)
const items = ref([
  { title: 'Dashboard', icon: 'mdi-view-dashboard', value: 'dashboard' },
  { title: 'Analytics', icon: 'mdi-chart-bar', value: 'analytics' },
  { 
    title: 'Management', 
    icon: 'mdi-account-group', 
    value: 'management',
    children: [
      { title: 'Users', value: 'users' },
      { title: 'Orders', value: 'orders' },
    ]
  },
  { title: 'Settings', icon: 'mdi-cog', value: 'settings' },
  { title: 'Login', icon: 'mdi-login', value: 'login', to: '/login' },
])
</script>

<template>
  <v-app>
    <!-- Navigation Drawer -->
    <v-navigation-drawer 
      v-model="drawer" 
      :rail="rail"
      rail-width="68"
      expand-on-hover
      color="surface"
      class="border-e"
      width="280"
      floating
    >
      <!-- Logo Area -->
      <div class="d-flex align-center py-6 px-4">
        <v-avatar color="primary" size="40" rounded="lg" class="mr-3">
          <BaseIcon icon="mdi-check-decagram" color="white" size="24"/>
        </v-avatar>
        <div>
          <div class="text-h6 font-weight-bold text-primary" style="line-height: 1.2">Admin<span class="text-grey-darken-1">Panel</span></div>
          <div class="text-caption text-grey">Enterprise Edition</div>
        </div>
      </div>

      <div class="px-4 mb-4">
         <div class="text-caption font-weight-bold text-grey-lighten-1 mb-2 text-uppercase ls-1">Menu</div>
         <v-list density="compact" nav class="pa-0">
            <template v-for="(item, i) in items" :key="i">
              <!-- Menu with children -->
              <v-list-group v-if="item.children" :value="item.value">
                <template #activator="{ props }">
                  <v-list-item
                    v-bind="props"
                    rounded="lg"
                    color="primary"
                    class="mb-1"
                  >
                    <template #prepend>
                      <BaseIcon :icon="item.icon" size="large" class="mr-3"/>
                    </template>
                    <v-list-item-title class="font-weight-medium text-body-2">{{ item.title }}</v-list-item-title>
                  </v-list-item>
                </template>

                <v-list-item
                  v-for="(child, j) in item.children"
                  :key="j"
                  :value="child.value"
                  :title="child.title"
                  rounded="lg"
                  color="primary"
                  class="mb-1 ml-n6 pa-1"
                />
              </v-list-group>

              <!-- Regular menu item -->
              <v-list-item
                v-else
                :value="item.value"
                :to="item.to"
                rounded="lg"
                color="primary"
                class="mb-1"
              >
                <template #prepend>
                  <BaseIcon :icon="item.icon" size="large" class="mr-3"/>
                </template>
                <v-list-item-title class="font-weight-medium text-body-2">{{ item.title }}</v-list-item-title>
              </v-list-item>
            </template>
         </v-list>
      </div>

      <template #append>
        <div class="pa-4">
          <v-card v-if="!rail" variant="flat" color="primary" rounded="lg" class="pa-4 mb-4">
             <div class="d-flex align-start">
                <BaseIcon icon="mdi-information" color="white" class="mb-2"/>
                <v-spacer/>
                <v-btn icon density="compact" variant="text" color="white" size="small">
                    <BaseIcon icon="mdi-close" size="small"/>
                </v-btn>
             </div>
             <div class="text-white text-body-2 font-weight-medium mb-1">New Update Available!</div>
             <div class="text-white text-caption opacity-80 mb-3">Upgrade to version 2.0 for better performance.</div>
             <v-btn block color="white" variant="flat" size="small" class="text-primary font-weight-bold">Upgrade</v-btn>
          </v-card>

           <v-btn block color="error" variant="text" class="justify-start px-4">
            <template #prepend>
              <BaseIcon icon="mdi-logout" />
            </template>
            Logout
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- App Bar -->
    <v-app-bar flat color="surface" height="72" class="border-b pl-2 pr-4">
      <v-app-bar-nav-icon color="grey-darken-1" @click="mobile ? (drawer = !drawer) : (rail = !rail)"/>
      
       <BaseTextField
        density="compact"
        variant="outlined"
        label="Search..."
        hide-details
        single-line
        rounded="lg"
        color="primary"
        style="max-width: 300px"
        class="ml-2"
        bg-color="grey-lighten-4 border-none"
      >
        <template #prepend-inner>
          <BaseIcon icon="mdi-magnify" class="mr-2" color="grey" />
        </template>
      </BaseTextField>

      <v-spacer/>
      
       <v-btn icon class="mr-2" color="grey-darken-1">
         <v-badge dot color="error" offset-x="2" offset-y="2">
            <BaseIcon icon="mdi-bell" size="x-large" />
         </v-badge>
      </v-btn>

       <v-menu min-width="200px" rounded offset-y>
        <template #activator="{ props }">
          <v-btn
            icon
            v-bind="props"
            class="ml-1"
          >
            <v-avatar color="primary-lighten-5" size="40">
              <v-img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="John"/>
            </v-avatar>
          </v-btn>
        </template>
        <v-card width="240" rounded="lg" elevation="10">
          <v-list>
            <v-list-item
                prepend-avatar="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                title="Qhoirul Anwar"
                subtitle="admin@vuetify.app"
            />
          </v-list>
          <v-divider/>
           <v-list density="compact" nav>
            <v-list-item title="Profile" value="profile">
              <template #prepend>
                <BaseIcon icon="mdi-account-outline" class="mr-3" />
              </template>
            </v-list-item>
            <v-list-item title="Settings" value="settings">
              <template #prepend>
                <BaseIcon icon="mdi-cog" class="mr-3" />
              </template>
            </v-list-item>
            <v-divider class="my-2"/>
            <v-list-item title="Logout" value="logout" color="error">
              <template #prepend>
                <BaseIcon icon="mdi-logout" class="mr-3" />
              </template>
            </v-list-item>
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
