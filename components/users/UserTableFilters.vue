<template>
  <div class="filters-section">
    <div class="filter-group">

      <label>Статус:</label>
      <button 
        :class="['filter-btn', { active: localStatusFilter === '' }]"
        @click="updateStatus('')"
      >
        Все
      </button>
      <button 
        :class="['filter-btn', { active: localStatusFilter === 'active' }]"
        @click="updateStatus('active')"
      >
        Активные
      </button>

      <button 
        :class="['filter-btn', { active: localStatusFilter === 'inactive' }]"
        @click="updateStatus('inactive')"
      >
        Неактивные
      </button>
    </div>

    
    <div class="filter-group">
      <label>Дата регистрации:</label>
      <input 
        v-model="localDateFrom" 
        type="date" 
        class="date-input"
        @change="updateDateFilter"

      />
      <span>-</span>
      <input 
        v-model="localDateTo" 
        type="date" 
        class="date-input"
        @change="updateDateFilter"
      />
      <button 
        @click="clearDateFilter"
        class="btn-clear"
      >
        Очистить
      </button>


    </div>
  </div>
</template>

<script setup lang="ts">
import type { UserStatus } from '../../types/user'
import { ref, watch } from 'vue'

interface Props {
  statusFilter: UserStatus | ''
  dateFrom: string
  dateTo: string
}

interface Emits {
  (e: 'update:statusFilter', value: UserStatus | ''): void
  (e: 'update:dateFrom', value: string): void
  (e: 'update:dateTo', value: string): void
  (e: 'clear-date-filter'): void
}



const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const localStatusFilter = ref<UserStatus | ''>(props.statusFilter)
const localDateFrom = ref(props.dateFrom)
const localDateTo = ref(props.dateTo)

const updateStatus = (status: UserStatus | '') => {
  localStatusFilter.value = status
  emit('update:statusFilter', status)
}

const updateDateFilter = () => {



  emit('update:dateFrom', localDateFrom.value)
  
  emit('update:dateTo', localDateTo.value)
}

const clearDateFilter = () => {
  localDateFrom.value = ''
  localDateTo.value = ''
  emit('update:dateFrom', '')
  emit('update:dateTo', '')
  emit('clear-date-filter')


}

watch(() => props.statusFilter, (newVal) => {
  localStatusFilter.value = newVal
})

watch(() => props.dateFrom, (newVal) => {
  localDateFrom.value = newVal
})

watch(() => props.dateTo, (newVal) => {
  localDateTo.value = newVal
})
</script>

<style scoped>
.filters-section {
  background: white;
  padding: 15px 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.filter-group:last-child {
  margin-bottom: 0;
}

.filter-group label {
  font-weight: 500;
  color: #555;
  min-width: 150px;
}

.filter-btn {
  padding: 6px 12px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-btn:hover {
  background: #f0f0f0;
}

.filter-btn.active {
  background: #4CAF50;
  color: white;
  border-color: #4CAF50;
}

.date-input {
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.date-input:focus {
  outline: none;
  border-color: #4CAF50;
}

.btn-clear {
  padding: 6px 12px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
}

.btn-clear:hover {
  background: #f0f0f0;
}
</style>