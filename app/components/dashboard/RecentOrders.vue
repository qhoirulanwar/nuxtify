<template>
  <BaseCard height="100%">
    <v-card-title class="d-flex align-center py-4 px-6 border-b">
      <span class="text-h6 font-weight-bold text-grey-darken-3">Recent Orders</span>
      <v-spacer/>
      <BaseButton variant="outlined" size="small" color="primary" prepend-icon="ic:baseline-download" rounded="false">Export</BaseButton>
    </v-card-title>
    
    <BaseTable class="pa-2">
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
              <BaseAvatar size="24" color="grey-lighten-3" class="mr-2">
                <v-img :src="`https://ui-avatars.com/api/?name=${item.customer}&background=random`"/>
              </BaseAvatar>
              {{ item.customer }}
            </div>
          </td>
          <td class="text-grey-darken-1">{{ item.date }}</td>
          <td class="font-weight-bold">{{ item.amount }}</td>
          <td>
            <BaseChip :color="item.color" size="small" variant="tonal" class="font-weight-bold" label>
              {{ item.status }}
            </BaseChip>
          </td>
          <td class="text-right">
            <BaseButton variant="text" density="compact" color="grey" icon>
              <BaseIcon icon="ic:baseline-more-vert" />
            </BaseButton>
          </td>
        </tr>
      </tbody>
    </BaseTable>
  </BaseCard>
</template>

<script setup lang="ts">
import BaseCard from '~/components/ui/BaseCard.vue'
import BaseButton from '~/components/ui/BaseButton.vue'
import BaseTable from '~/components/ui/BaseTable.vue'
import BaseChip from '~/components/ui/BaseChip.vue'
import BaseAvatar from '~/components/ui/BaseAvatar.vue'
import BaseIcon from '~/components/ui/BaseIcon.vue'

const recentOrders = [
  { id: '#ORD-7741', customer: 'John Doe', amount: '$120.50', date: 'Oct 24, 2025', status: 'Completed', color: 'success' },
  { id: '#ORD-7742', customer: 'Jane Smith', amount: '$85.00', date: 'Oct 24, 2025', status: 'Processing', color: 'info' },
  { id: '#ORD-7743', customer: 'Robert Johnson', amount: '$230.00', date: 'Oct 23, 2025', status: 'Pending', color: 'warning' },
  { id: '#ORD-7744', customer: 'Emily Davis', amount: '$45.00', date: 'Oct 23, 2025', status: 'Cancelled', color: 'error' },
  { id: '#ORD-7745', customer: 'Michael Wilson', amount: '$150.00', date: 'Oct 22, 2025', status: 'Completed', color: 'success' },
]
</script>

<style scoped>
.hover-bg:hover {
    background-color: rgb(var(--v-theme-grey-lighten-5));
}
.cursor-pointer {
    cursor: pointer;
}
</style>
