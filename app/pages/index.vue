<script setup lang="ts">
import StatCard from '~/components/dashboard/StatCard.vue'
import RecentOrders from '~/components/dashboard/RecentOrders.vue'
import TrafficSource from '~/components/dashboard/TrafficSource.vue'
import PromoCard from '~/components/dashboard/PromoCard.vue'

const stats = [
  { 
    title: 'Total Revenue', 
    value: '$432,654', 
    icon: 'ic:baseline-attach-money', 
    color: 'primary',
    trend: '+8%',
    trendColor: 'success',
    caption: 'Increase from last week'
  },
  { 
    title: 'Users', 
    value: '12,345', 
    icon: 'ic:baseline-people', 
    color: 'info',
    trend: '+12%',
    trendColor: 'success',
    caption: 'New users registered'
  },
  { 
    title: 'New Orders', 
    value: '452', 
    icon: 'ic:baseline-shopping-cart', 
    color: 'warning',
    trend: '-3%',
    trendColor: 'error',
    caption: 'Decrease in daily orders'
  },
  { 
    title: 'Support Tickets', 
    value: '12', 
    icon: 'ic:baseline-confirmation-number', 
    color: 'secondary',
    trend: '-1%',
    trendColor: 'success',
    caption: 'Pending resolution'
  },
]
</script>

<template>
  <div>
    <!-- Stats Row -->
    <v-row class="mb-6">
      <v-col v-for="stat in stats" :key="stat.title" cols="12" sm="6" lg="3">
         <StatCard v-bind="stat" />
      </v-col>
    </v-row>

    <v-row>
      <!-- Recent Orders Table -->
      <v-col cols="12" md="8">
        <RecentOrders />
      </v-col>

      <!-- Analytics / Mini Widget -->
      <v-col cols="12" md="4">
         <TrafficSource />
         <PromoCard />
      </v-col>
    </v-row>
  </div>
</template>
