<script setup lang="ts">
const stats = [
  { 
    title: 'Total Users', 
    value: '12,345', 
    icon: 'mdi-account-group', 
    color: 'primary',
    trend: '+12%',
    trendColor: 'success'
  },
  { 
    title: 'Total Revenue', 
    value: '$432,654', 
    icon: 'mdi-currency-usd', 
    color: 'success',
    trend: '+8%',
    trendColor: 'success'
  },
  { 
    title: 'New Orders', 
    value: '452', 
    icon: 'mdi-cart-plus', 
    color: 'info',
    trend: '-3%',
    trendColor: 'error'
  },
  { 
    title: 'Pending Issues', 
    value: '12', 
    icon: 'mdi-alert-circle', 
    color: 'warning',
    trend: '-1%',
    trendColor: 'success'
  },
]

const recentOrders = [
  { id: 'ORD-001', customer: 'John Doe', amount: '$120.50', status: 'Completed', color: 'success' },
  { id: 'ORD-002', customer: 'Jane Smith', amount: '$85.00', status: 'Processing', color: 'info' },
  { id: 'ORD-003', customer: 'Robert Johnson', amount: '$230.00', status: 'Pending', color: 'warning' },
  { id: 'ORD-004', customer: 'Emily Davis', amount: '$45.00', status: 'Cancelled', color: 'error' },
  { id: 'ORD-005', customer: 'Michael Wilson', amount: '$150.00', status: 'Completed', color: 'success' },
]
</script>

<template>
  <div>
    <div class="mb-6">
       <h1 class="text-h4 font-weight-bold text-grey-darken-3">Dashboard</h1>
       <p class="text-subtitle-1 text-grey-darken-1">Welcome back, Qhoirul Anwar</p>
    </div>

    <!-- Stats Row -->
    <v-row>
      <v-col v-for="stat in stats" :key="stat.title" cols="12" sm="6" lg="3">
         <v-card elevation="2" rounded="lg" class="h-100">
            <v-card-text>
               <div class="d-flex justify-space-between align-start">
                  <div>
                    <div class="text-overline text-grey mb-1">{{ stat.title }}</div>
                    <div class="text-h4 font-weight-bold mb-2">{{ stat.value }}</div>
                    <div class="d-flex align-center">
                        <v-icon :icon="stat.trendColor === 'success' ? 'mdi-arrow-up' : 'mdi-arrow-down'" :color="stat.trendColor" size="small" class="mr-1"></v-icon>
                        <span :class="`text-${stat.trendColor} text-caption font-weight-bold`">{{ stat.trend }}</span>
                        <span class="text-caption text-grey ml-1">vs last month</span>
                    </div>
                  </div>
                  <v-avatar :color="stat.color" variant="tonal" rounded="lg">
                     <v-icon :icon="stat.icon" color="inherit"></v-icon>
                  </v-avatar>
               </div>
            </v-card-text>
         </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <!-- Recent Orders Table -->
      <v-col cols="12" md="8">
        <v-card elevation="2" rounded="lg">
          <v-card-title class="d-flex align-center py-4 px-6">
            Recent Orders
            <v-spacer></v-spacer>
            <v-btn variant="text" size="small" color="primary">View All</v-btn>
          </v-card-title>
          
          <v-table>
            <thead>
              <tr>
                <th class="text-left">Order ID</th>
                <th class="text-left">Customer</th>
                <th class="text-left">Amount</th>
                <th class="text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in recentOrders" :key="item.id">
                <td class="font-weight-medium">{{ item.id }}</td>
                <td>{{ item.customer }}</td>
                <td>{{ item.amount }}</td>
                <td>
                  <v-chip :color="item.color" size="small" variant="flat" label>
                    {{ item.status }}
                  </v-chip>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>

      <!-- Quick Actions / Mini Widget -->
      <v-col cols="12" md="4">
         <v-card elevation="2" rounded="lg" class="mb-6">
            <v-card-title class="py-4">Traffic Source</v-card-title>
            <v-card-text>
               <div class="d-flex align-center mb-4">
                  <div class="flex-grow-1">
                     <div class="text-body-2 font-weight-medium mb-1">Direct</div>
                     <v-progress-linear model-value="65" color="primary" height="6" rounded></v-progress-linear>
                  </div>
                  <div class="ml-4 text-h6 font-weight-bold">65%</div>
               </div>
               <div class="d-flex align-center mb-4">
                  <div class="flex-grow-1">
                     <div class="text-body-2 font-weight-medium mb-1">Social</div>
                     <v-progress-linear model-value="20" color="info" height="6" rounded></v-progress-linear>
                  </div>
                  <div class="ml-4 text-h6 font-weight-bold">20%</div>
               </div>
               <div class="d-flex align-center">
                  <div class="flex-grow-1">
                     <div class="text-body-2 font-weight-medium mb-1">Referral</div>
                     <v-progress-linear model-value="15" color="warning" height="6" rounded></v-progress-linear>
                  </div>
                  <div class="ml-4 text-h6 font-weight-bold">15%</div>
               </div>
            </v-card-text>
         </v-card>

         <v-card elevation="2" rounded="lg" color="primary">
            <v-card-text class="d-flex flex-column align-center text-center pa-6">
               <v-icon icon="mdi-rocket-launch" size="48" class="mb-4"></v-icon>
               <h3 class="text-h5 font-weight-bold mb-2">Upgrade to Pro</h3>
               <p class="text-body-2 text-white-darken-1 mb-4">Unlock all features giving you more capabilities.</p>
               <v-btn color="white" variant="flat" block class="text-primary font-weight-bold">Upgrade Now</v-btn>
            </v-card-text>
         </v-card>
      </v-col>
    </v-row>
  </div>
</template>
