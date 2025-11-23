<template>
  <div>
    <div>Количество пользователей: {{ sortedUsers.length }}</div>
    <input 
        v-model="filters.searchQuery"
        placeholder="Введите имя, email..."
      />
    <button 
        @click="clearSearch"
      >
        Очистить поиск
    </button> 
    <button @click="clearFilters">
          Сбросить все
    </button>
       <div>
        <select v-model="filters.role">
          <option value="">Все роли</option>
          <option value="admin">Администратор</option>
          <option value="user">Пользователь</option>
          <option value="moderator">Модератор</option>
        </select>
      </div>
    <hr>
      <div>
        <label>Статус:</label>
        <button @click="filters.status = ''">Все</button>
        <button @click="filters.status = 'active'">Активные</button>
        <button @click="filters.status = 'inactive'">Неактивные</button>
      </div>
    <hr>
    <div>
        <label>Дата регистрации:</label>
        <div>
          <input v-model="filters.dateFrom" type="date" />
          <span>-</span>
          <input v-model="filters.dateTo" type="date" />
          <button @click="clearDateFilter">Очистить даты</button>
        </div>
      </div>

    <hr>

    <div>
      <span>Сортировка: </span>
      <button @click="setSort('id')">
         ID {{ sortConfig.column === 'id' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '' }}
      </button>
      <button @click="setSort('name')">
        Имя {{ sortConfig.column === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '' }}
      </button>
      <button @click="setSort('email')">
        Email {{ sortConfig.column === 'email' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '' }}
      </button>
      <button @click="setSort('registrationDate')">
        Дата регистрации {{ sortConfig.column === 'registrationDate' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '' }}
      </button>
    </div>

    <hr>
    <div v-if="isLoading">
      <p>Загрузка пользователей</p>
    </div>

      <div v-else-if="error">
      <p>Ошибка: {{ error }}</p>
    </div>

    <div v-else-if="paginatedItems.length > 0">
      <div v-for="user in paginatedItems" :key="user.id">
        Name: {{ user.name }}
        Email: {{ user.email }}
        Роль: {{ user.role }}  
        Статус: {{ user.status }}
       </div>   
    </div> 

    <div v-else>
        <p>😔 Нет данных для отображения</p>
        <button @click="clearFilters">Сбросить фильтры</button>
    </div> 
  

    <div>Страница: {{ currentPage }} из {{ totalPages }}</div>


    <div>
        <button @click="goToFirstPage" :disabled="currentPage === 1">⏮️</button>
        <button @click="prevPage" :disabled="currentPage === 1">◀️</button>
        
        <span> Страница {{ currentPage }} из {{ totalPages }} </span>
        
        <button @click="nextPage" :disabled="currentPage === totalPages">▶️</button>
        <button @click="goToLastPage" :disabled="currentPage === totalPages">⏭️</button>
    </div>
      



    <div>
        <label>На странице:</label>
        <select v-model="pageSizeValue" @change="handlePageSizeChange">
          <option value="10">10</option>
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useUsers } from '../composables/useUsers'
import { useUserFilters } from '../composables/useUserFilters'

import { usePagination } from '../composables/usePagination'

const { users, isLoading, error, loadUsers } = useUsers()

const {
  filters,
  clearSearch,
  clearFilters,
  clearDateFilter,
  setSort,
  sortedUsers,
  sortConfig
} = useUserFilters(users)

const { 
  currentPage,
  pageSize,
  totalPages,
  paginatedItems,

  paginationInfo,
  nextPage,
  prevPage,
  goToPage,
  goToLastPage,
  goToFirstPage,
  updatePageSize 
} = usePagination(sortedUsers, 25)


const pageSizeValue = ref(pageSize.value)


const handlePageSizeChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  const newSize = +target.value as number
  updatePageSize(newSize)
  pageSizeValue.value = newSize 
}
loadUsers()
</script>