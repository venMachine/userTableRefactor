<template>
  <div class="user-table-container">
    <UserTableHeader
      :total-count="sortedUsers.length"
      :is-loading="isLoading"
      :selected-users="selectedUsers"
      :show-all-users="showAllUsers"
      @update:searchQuery="filters.searchQuery = $event"
      @update:filterRole="filters.role = $event"
      @open-add-modal="showAddUserModal = true"
      @export-csv="handleExportCSV"
      @delete-selected="handleDeleteSelected"
    />
    
    <UserTableFilters
      :status-filter="filters.status"
      :date-from="filters.dateFrom"
      :date-to="filters.dateTo"
      @update:statusFilter="filters.status = $event"
      @update:dateFrom="filters.dateFrom = $event"
      @update:dateTo="filters.dateTo = $event"
      @clear-date-filter="clearDateFilter"
    />

    <!-- Состояния загрузки -->
    <div v-if="isLoading" class="loading-overlay">
      <div class="spinner"></div>
      <p>Загрузка данных...</p>
    </div>

    <!-- Ошибка -->
    <div v-else-if="error" class="error-message">
      <span>❌ {{ error }}</span>
      <button @click="retryLoad" class="btn-retry">Повторить</button>
    </div>

    <!-- Таблица -->
    <UserTableBody
      v-else
      :users="paginatedItems"
      :selected-users="selectedUsers"
      :sort-config="sortConfig"
      @update:selected-users="selectedUsers = $event"
      @sort="setSort"
      @view-user="handleViewUser"
      @delete-user="handleDeleteUser"
      @toggle-user-status="handleToggleUserStatus"
      @update-user="handleUpdateUser"
    />
    
    <!-- Пагинация -->
    <UserTablePagination
      v-if="!isLoading && !error"
      :current-page="currentPage"
      :page-size="pageSize"
      :total-items="sortedUsers.length"
      :total-pages="totalPages"
      @update:current-page="goToPage"
      @update:page-size="updatePageSize"
      @go-to-page="goToPage"
      @go-to-first-page="goToFirstPage"
      @go-to-last-page="goToLastPage"
      @go-to-prev-page="prevPage"
      @go-to-next-page="nextPage"
    />
  </div>
</template>

<script setup lang="ts">
import type { User } from '../types/user'
import { ref } from 'vue'
import { useUsers } from '../composables/useUsers'
import { useUserFilters } from '../composables/useUserFilters'
import { usePagination } from '../composables/usePagination'
import UserTableHeader from '../components/users/UserTableHeader.vue'
import UserTableBody from '../components/users/UserTableBody.vue'
import UserTableFilters from '../components/users/UserTableFilters.vue'
import UserTablePagination from '../components/users/UserTablePagination.vue'

// Composables
const { users, isLoading, error, loadUsers, addUser, updateUser, deleteUser, toggleUserStatus } = useUsers()

const {
  filters,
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
  nextPage,
  prevPage,
  goToPage,
  goToLastPage,
  goToFirstPage,
  updatePageSize 
} = usePagination(sortedUsers, 25)

// Локальные состояния
const selectedUsers = ref<number[]>([])
const showAllUsers = ref<boolean>(false)
const showAddUserModal = ref<boolean>(false)
const selectedUserDetails = ref<User | null>(null)

// Обработчики
const handleExportCSV = () => {
  console.log('Экспорт CSV')
}

const handleDeleteSelected = () => {
  if (selectedUsers.value.length > 0) {
    console.log('Удалить выбранных:', selectedUsers.value)
    selectedUsers.value = []
  }
}

const handleViewUser = (user: User) => {
  console.log('Просмотр пользователя:', user)
  selectedUserDetails.value = user
}

const handleDeleteUser = (userId: number) => {
  deleteUser(userId)
}

const handleToggleUserStatus = (userId: number) => {
  toggleUserStatus(userId)
}

const handleUpdateUser = (updatedUser: User) => {
  updateUser(updatedUser.id, updatedUser)
}

const retryLoad = () => {
  loadUsers()
}

// Загрузка данных
loadUsers()
</script>

<style scoped>
.user-table-container {
  padding: 20px;
  background: #f5f5f5;
  min-height: 100vh;
}

/* Стили для состояний */
.loading-overlay {
  background: white;
  padding: 60px 20px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #4CAF50;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-message {
  background: #ffebee;
  color: #c62828;
  padding: 20px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.btn-retry {
  padding: 8px 16px;
  background: #c62828;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-retry:hover {
  background: #b71c1c;
}
</style>