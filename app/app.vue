<template>
  <div class="user-table-container">
  <UserTableHeader
    :total-count="sortedUsers.length"
    :is-loading="isLoading"
    :selected-users="selection.selectedUsers"
    :show-all-users="selection.showAllUsers"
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

    <div v-if="isLoading" class="loading-overlay">
      <div class="spinner"></div>
      <p>Загрузка данных...</p>
    </div>

    <div v-else-if="error" class="error-message">
      <span>❌ {{ error }}</span>
      <button @click="retryLoad" class="btn-retry">Повторить</button>
    </div>



    <UserTableBody
      v-else
      :users="paginatedItems"
      :selected-users="selection.selectedUsers"
      :sort-config="sortConfig"
       @update:selected-users="selection.selectedUsers = $event"
      @sort="setSort"
      @toggle-select-user="selection.toggleSelectUser"
      @toggle-select-all="selection.toggleSelectAll(paginatedItems)"
       @view-user="handleViewUser"
      @delete-user="handleDeleteUser"
      @toggle-user-status="handleToggleUserStatus"
      @update-user="handleUpdateUser"
    />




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

   <UserAddModal
      :visible="showAddUserModal"
      @close="showAddUserModal = false"
      @add-user="handleAddUser"
    />
  </div>
  <UserAddModal
      :visible="showAddUserModal"
      @close="showAddUserModal = false"
      @add-user="handleAddUser"
    />
    
    
    <UserDetailsModal
      :visible="!!selectedUserDetails"
      :user="selectedUserDetails"
      @close="selectedUserDetails = null"
    />

  


</template>
<script setup lang="ts">




import type { User,UserRole } from '../types/user'
import { ref,reactive } from 'vue'
import { useUsers } from '../composables/useUsers'
import { useUserFilters } from '../composables/useUserFilters'
import { usePagination } from '../composables/usePagination'
import { useUserSelection } from '../composables/useUserSelection'
import UserTableHeader from '../components/users/UserTableHeader.vue'
import UserTableBody from '../components/users/UserTableBody.vue'
import UserTableFilters from '../components/users/UserTableFilters.vue'
import UserTablePagination from '../components/users/UserTablePagination.vue'
import UserAddModal from '../components/users/UserAddModal.vue'
import UserDetailsModal from '../components/users/UserDetailsModal.vue'
import { useExport } from '../composables/useExport'

const exportManager = useExport()

const { users, 
isLoading,
 error,
  loadUsers,
   addUser,
   updateUser,
 deleteUser,
 toggleUserStatus } = useUsers()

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




const selectionRaw = useUserSelection()

const selection = reactive({
  selectedUsers: selectionRaw.selectedUsers,
  showAllUsers: selectionRaw.showAllUsers,

  selectedCount: selectionRaw.selectedCount,
  toggleSelectUser: selectionRaw.toggleSelectUser,
  toggleSelectAll: selectionRaw.toggleSelectAll,
  deleteSelectedUsers: selectionRaw.deleteSelectedUsers,
  clearSelection: selectionRaw.clearSelection
})
const showAddUserModal = ref<boolean>(false)
const selectedUserDetails = ref<User | null>(null)


const handleExportCSV = () => {
 exportManager.exportToCSV(users.value, selection.selectedUsers)
}

const handleDeleteSelected = () => {
  if (selection.selectedUsers.length > 0) {
    if (confirm(`Вы уверены, что хотите удалить ${selection.selectedUsers.length} пользователей?`)) {
      const userIdsToDelete = selection.deleteSelectedUsers()
      console.log(userIdsToDelete)
      
    }
  }
}

const handleViewUser = (user: User) => {
  console.log('Просмотр пользователя:', user)
  selectedUserDetails.value = user
}

const handleDeleteUser = (userId: number) => {
  deleteUser(userId)
  if (selection.selectedUsers.includes(userId)) {
    selection.toggleSelectUser(userId)
  }
}


const handleAddUser = (userData: { name: string; email: string; role: UserRole; sendWelcomeEmail: boolean }) => {
  addUser(userData)
  showAddUserModal.value = false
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

loadUsers()
</script>

<style scoped>
.user-table-container {
  padding: 20px;
  background: #f5f5f5;
  min-height: 100vh;
}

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