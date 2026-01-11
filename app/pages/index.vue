<script setup lang="ts">
const stats = [
  { 
    title: 'Total Revenue', 
    value: '$432,654', 
    icon: 'mdi-currency-usd', 
    color: 'primary',
    trend: '+8%',
    trendColor: 'success',
    caption: 'Increase from last week'
  },
  { 
    title: 'Users', 
    value: '12,345', 
    icon: 'mdi-account-group-outline', 
    color: 'info',
    trend: '+12%',
    trendColor: 'success',
    caption: 'New users registered'
  },
  { 
    title: 'New Orders', 
    value: '452', 
    icon: 'mdi-cart-outline', 
    color: 'warning',
    trend: '-3%',
    trendColor: 'error',
    caption: 'Decrease in daily orders'
  },
  { 
    title: 'Support Tickets', 
    value: '12', 
    icon: 'mdi-ticket-confirmation-outline', 
    color: 'secondary',
    trend: '-1%',
    trendColor: 'success',
    caption: 'Pending resolution'
  },
]

const recentOrders = [
  { id: '#ORD-7741', customer: 'John Doe', amount: '$120.50', date: 'Oct 24, 2025', status: 'Completed', color: 'success' },
  { id: '#ORD-7742', customer: 'Jane Smith', amount: '$85.00', date: 'Oct 24, 2025', status: 'Processing', color: 'info' },
  { id: '#ORD-7743', customer: 'Robert Johnson', amount: '$230.00', date: 'Oct 23, 2025', status: 'Pending', color: 'warning' },
  { id: '#ORD-7744', customer: 'Emily Davis', amount: '$45.00', date: 'Oct 23, 2025', status: 'Cancelled', color: 'error' },
  { id: '#ORD-7745', customer: 'Michael Wilson', amount: '$150.00', date: 'Oct 22, 2025', status: 'Completed', color: 'success' },
]
</script>

<template>
  <div>
    <!-- Stats Row -->
    <v-row class="mb-6">
      <v-col v-for="stat in stats" :key="stat.title" cols="12" sm="6" lg="3">
         <v-card variant="flat" class="border rounded-lg h-100 pa-2" hover>
            <v-card-text>
               <div class="d-flex justify-space-between align-start mb-4">
                   <v-avatar :color="stat.color" variant="tonal" rounded="lg" size="48">
                     <v-icon :icon="stat.icon" size="24"></v-icon>
                  </v-avatar>
                  <div class="d-flex align-center bg-green-lighten-5 px-2 py-1 rounded" v-if="stat.trendColor === 'success'">
                        <v-icon icon="mdi-arrow-up" color="success" size="x-small" class="mr-1"></v-icon>
                        <span class="text-success text-caption font-weight-bold">{{ stat.trend }}</span>
                  </div>
                   <div class="d-flex align-center bg-red-lighten-5 px-2 py-1 rounded" v-else>
                        <v-icon icon="mdi-arrow-down" color="error" size="x-small" class="mr-1"></v-icon>
                        <span class="text-error text-caption font-weight-bold">{{ stat.trend }}</span>
                  </div>
               </div>
               
                <div class="text-h4 font-weight-bold mb-1 text-grey-darken-3">{{ stat.value }}</div>
                <div class="text-subtitle-2 text-grey-darken-1 mb-1">{{ stat.title }}</div>
                <div class="text-caption text-grey">{{ stat.caption }}</div>
            </v-card-text>
         </v-card>
      </v-col>
    </v-row>

    <v-row>
      <!-- Recent Orders Table -->
      <v-col cols="12" md="8">
        <v-card variant="flat" class="border rounded-lg" height="100%">
          <v-card-title class="d-flex align-center py-4 px-6 border-b">
            <span class="text-h6 font-weight-bold text-grey-darken-3">Recent Orders</span>
            <v-spacer></v-spacer>
            <v-btn variant="outlined" size="small" color="primary" class="text-capitalize" prepend-icon="mdi-download">Export</v-btn>
          </v-card-title>
          
          <v-table class="pa-2">
            <thead>
              <tr>
                <th class="text-left text-grey text-caption font-weight-bold text-uppercase">Order ID</th>
                <th class="text-left text-grey text-caption font-weight-bold text-uppercase">Customer</th>
                <th class="text-left text-grey text-caption font-weight-bold text-uppercase">Date</th>
                <th class="text-left text-grey text-caption font-weight-bold text-uppercase">Amount</th>
                <th class="text-left text-grey text-caption font-weight-bold text-uppercase">Status</th>
                <th class="text-right text-grey text-caption font-weight-bold text-uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in recentOrders" :key="item.id" class="hover-bg">
                <td class="font-weight-medium text-primary cursor-pointer">{{ item.id }}</td>
                <td>
                    <div class="d-flex align-center">
                         <v-avatar size="24" color="grey-lighten-3" class="mr-2">
                            <v-img :src="`https://ui-avatars.com/api/?name=${item.customer}&background=random`"></v-img>
                        </v-avatar>
                        {{ item.customer }}
                    </div>
                </td>
                <td class="text-grey-darken-1">{{ item.date }}</td>
                <td class="font-weight-bold">{{ item.amount }}</td>
                <td>
                  <v-chip :color="item.color" size="small" variant="tonal" class="font-weight-bold" label>
                    {{ item.status }}
                  </v-chip>
                </td>
                <td class="text-right">
                    <v-btn icon="mdi-dots-vertical" variant="text" density="compact" color="grey"></v-btn>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>

      <!-- Analytics / Mini Widget -->
      <v-col cols="12" md="4">
        <v-card variant="flat" class="border rounded-lg mb-6">
            <v-card-title class="py-4 border-b">
                <span class="text-h6 font-weight-bold text-grey-darken-3">Traffic Source</span>
            </v-card-title>
            <v-card-text class="pt-4">
               <div class="d-flex align-center mb-6">
                  <v-icon icon="mdi-google" color="error" class="mr-3" size="large"></v-icon>
                  <div class="flex-grow-1">
                     <div class="d-flex justify-space-between mb-1">
                        <div class="text-body-2 font-weight-bold">Organic Search</div>
                        <div class="text-body-2 font-weight-bold">65%</div>
                     </div>
                     <v-progress-linear model-value="65" color="error" height="6" rounded></v-progress-linear>
                  </div>
               </div>
               <div class="d-flex align-center mb-6">
                  <v-icon icon="mdi-facebook" color="info" class="mr-3" size="large"></v-icon>
                  <div class="flex-grow-1">
                     <div class="d-flex justify-space-between mb-1">
                        <div class="text-body-2 font-weight-bold">Social Media</div>
                        <div class="text-body-2 font-weight-bold">20%</div>
                     </div>
                     <v-progress-linear model-value="20" color="info" height="6" rounded></v-progress-linear>
                  </div>
               </div>
               <div class="d-flex align-center">
                  <v-icon icon="mdi-link" color="warning" class="mr-3" size="large"></v-icon>
                  <div class="flex-grow-1">
                     <div class="d-flex justify-space-between mb-1">
                         <div class="text-body-2 font-weight-bold">Referral</div>
                        <div class="text-body-2 font-weight-bold">15%</div>
                     </div>
                     <v-progress-linear model-value="15" color="warning" height="6" rounded></v-progress-linear>
                  </div>
               </div>
            </v-card-text>
         </v-card>

         <!-- Promo/Ad Card -->
         <v-card variant="flat" color="indigo-lighten-5" class="rounded-lg border-dashed border-primary">
            <v-card-text class="pa-6">
               <div class="d-flex align-center mb-3">
                   <v-avatar color="primary" class="mr-3">
                       <v-icon icon="mdi-star" color="white"></v-icon>
                   </v-avatar>
                   <div>
                       <div class="text-h6 font-weight-bold text-primary">Pro Plan</div>
                       <div class="text-caption text-indigo-darken-1">Unlock advanced analytics</div>
                   </div>
               </div>
               <p class="text-body-2 text-indigo-darken-2 mb-4">
                   Get 50% off for the first 3 months when you upgrade today.
               </p>
               <v-btn color="primary" block variant="flat" class="text-capitalize">Upgrade Now</v-btn>
            </v-card-text>
         </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<style scoped>
.hover-bg:hover {
    background-color: rgb(var(--v-theme-grey-lighten-5));
}
.cursor-pointer {
    cursor: pointer;
}
</style>
