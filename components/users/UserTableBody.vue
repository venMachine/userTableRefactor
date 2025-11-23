<template>
  <div class="table-wrapper">
    <table class="user-table">
      <thead>
        <tr>
          <th>
            <input 
              type="checkbox" 
              :checked="isAllSelected"
              @change="toggleSelectAll"
            />
          </th>
          <th 
            @click="sortBy('id')"
            :class="{ sortable: true, active: sortConfig.column === 'id' }"
          >
            ID
            <span v-if="sortConfig.column === 'id'">
              {{ sortConfig.direction === 'asc' ? '↑' : '↓' }}
            </span>
          </th>
          <th 
            @click="sortBy('name')"
            :class="{ sortable: true, active: sortConfig.column === 'name' }"
          >
            Имя
            <span v-if="sortConfig.column === 'name'">
              {{ sortConfig.direction === 'asc' ? '↑' : '↓' }}
            </span>
          </th>
          <th 
            @click="sortBy('email')"
            :class="{ sortable: true, active: sortConfig.column === 'email' }"
          >
            Email
            <span v-if="sortConfig.column === 'email'">
              {{ sortConfig.direction === 'asc' ? '↑' : '↓' }}
            </span>
          </th>
          <th>Роль</th>
          <th>Статус</th>
          <th 
            @click="sortBy('registrationDate')"
            :class="{ sortable: true, active: sortConfig.column === 'registrationDate' }"
          >
            Дата регистрации
            <span v-if="sortConfig.column === 'registrationDate'">
              {{ sortConfig.direction === 'asc' ? '↑' : '↓' }}
            </span>
          </th>
          <th>Последняя активность</th>
          <th>Действия</th>
        </tr>
      </thead>



      <tbody>


        <tr 
          v-for="user in users" 
          :key="user.id"
          :class="{ 
            selected: selectedUsers.includes(user.id),
            editing: editingUserId === user.id,
            inactive: user.status === 'inactive'
          }"
        >
          <td>
            <input 
              type="checkbox" 
              :checked="selectedUsers.includes(user.id)"
              @change="toggleSelectUser(user.id)"
            />
          </td>
          <td>{{ user.id }}</td>
          <td>
            <div v-if="editingUserId === user.id">
              <input 
                v-model="editForm.name"
                type="text"
                class="edit-input"
              />
            </div>
            <div v-else class="user-name-cell">
              <img 
                :src="getDefaultAvatar(user.name)" 
                :alt="user.name"
                class="avatar"
              />
              <span>{{ user.name }}</span>
            </div>
          </td>
          <td>
            <div v-if="editingUserId === user.id">
              <input 
                v-model="editForm.email"
                type="email"
                class="edit-input"
              />
            </div>
            <div v-else>{{ user.email }}</div>
          </td>
          <td>

            <div v-if="editingUserId === user.id">
              <select v-model="editForm.role" class="edit-select">
                <option value="admin">Администратор</option>
                <option value="user">Пользователь</option>
                <option value="moderator">Модератор</option>
              </select>
            </div>
            <div v-else>
              <span :class="['role-badge', 'role-' + user.role]">
                {{ getRoleLabel(user.role) }}
              </span>
            </div>
          </td>
          <td>



            <span 
              :class="['status-badge', user.status === 'active' ? 'status-active' : 'status-inactive']"
              @click="toggleUserStatus(user.id)"
              :style="{ cursor: 'pointer' }"
            >
              {{ user.status === 'active' ? '✓ Активен' : '✗ Неактивен' }}
            </span>
          </td>
          <td>{{ formatDate(user.registrationDate) }}</td>
          <td>
            <span :class="getActivityClass(user.lastActivity)">
              {{ formatRelativeTime(user.lastActivity) }}
            </span>
          </td>
          <td>
            <div class="action-buttons">
              <button 
                v-if="editingUserId !== user.id"
                @click="startEdit(user)"
                class="btn-icon"
                title="Редактировать"
              >
                ✏️
              </button>
              <button 
                v-if="editingUserId === user.id"
                @click="saveEdit(user.id)"
                class="btn-icon btn-success"
                title="Сохранить"
              >
                ✓
              </button>
              <button 
                v-if="editingUserId === user.id"
                @click="cancelEdit"
                class="btn-icon btn-cancel"
                title="Отмена"
              >
                ✗
              </button>
              <button 
                v-if="editingUserId !== user.id"
                @click="viewUserDetails(user)"
                class="btn-icon"
                title="Подробнее"
              >
                👁️
              </button>
              <button 
                v-if="editingUserId !== user.id"
                @click="deleteUser(user.id)"
                class="btn-icon btn-danger"
                title="Удалить"
              >
                🗑️
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>


    <div v-if="users.length === 0" class="no-data">
      <p>😔 Нет данных для отображения</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { User, UserRole, SortConfig } from '../../types/user'

import  {ref, computed } from 'vue'

interface Props {
  users: User[]
  selectedUsers: number[]
  sortConfig: SortConfig
}


interface Emits {
   (e: 'update:selected-users', users: number[]): void
   (e: 'sort', column: string): void
   (e: 'view-user', user: User): void
  (e: 'delete-user', userId: number): void
   (e: 'toggle-user-status', userId: number): void
  (e: 'update-user', user: User): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()


const editingUserId = ref<number | null>(null)
const editForm = ref({
  name: '',
  email: '',
  role: '' as UserRole
})


const isAllSelected = computed(() => {
  return props.users.length > 0 && 
         props.users.every(user => props.selectedUsers.includes(user.id))
})


const toggleSelectUser = (userId: number) => {
  const newSelectedUsers = [...props.selectedUsers]
  const index = newSelectedUsers.indexOf(userId)
  
  if (index > -1) {
    newSelectedUsers.splice(index, 1)
  } else {
    newSelectedUsers.push(userId)
  }
  
  emit('update:selected-users', newSelectedUsers)
}


const toggleSelectAll = () => {
  if (isAllSelected.value) {

    emit('update:selected-users', [])
  } else {
  
    const allUserIds = props.users.map(user => user.id)
    emit('update:selected-users', allUserIds)
  }
}


const sortBy = (column: string) => {
  emit('sort', column)
}


const startEdit = (user: User) => {
  editingUserId.value = user.id
  editForm.value = {
    name: user.name,
    email: user.email,
    role: user.role
  }
}

const cancelEdit = () => {
  editingUserId.value = null
  editForm.value = {
    name: '',
    email: '',
    role: '' as UserRole
  }
}

const saveEdit = (userId: number) => {
  const user = props.users.find(u => u.id === userId)
  if (user) {
    const updatedUser = {
      ...user,
      ...editForm.value
    }
    emit('update-user', updatedUser)
    editingUserId.value = null
    editForm.value = {
      name: '',
      email: '',
      role: '' as UserRole
    }
  }
}

const viewUserDetails = (user: User) => {
  emit('view-user', user)
}

const deleteUser = (userId: number) => {
  if (confirm('Вы уверены, что хотите удалить этого пользователя?')) {
    emit('delete-user', userId)
  }
}

const toggleUserStatus = (userId: number) => {
  emit('toggle-user-status', userId)
}


const getRoleLabel = (role: UserRole): string => {
  const labels: Record<UserRole, string> = {
    admin: 'Администратор',
    user: 'Пользователь',
    moderator: 'Модератор'
  }
  return labels[role] || role
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}



const formatRelativeTime = (dateString: string): string => {
  const date  = new Date(dateString) 
  const now  = new Date()  
  const diffMs = now.getTime()  - date.getTime() 
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  
  if (diffMins < 1) return 'только что'
  if (diffMins < 60) return `${diffMins} мин. назад`
  if (diffHours < 24) return `${diffHours} ч. назад`
  if (diffDays < 30) return `${diffDays} дн. назад`
  return formatDate(dateString)
}

const getActivityClass = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffDays = Math.floor((now.getTime()  - date.getTime() ) / 86400000)
  
  if (diffDays < 1) return 'activity-recent'
  if (diffDays < 7) return 'activity-week'
  if (diffDays < 30) return 'activity-month'
  return 'activity-old'
}

const getDefaultAvatar = (name: string): string => {
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8']
  const initial = name.charAt(0).toUpperCase()
  const colorIndex = name.charCodeAt(0) % colors.length
  const color = colors[colorIndex]
  
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='${encodeURIComponent(color)}'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='white'%3E${initial}%3C/text%3E%3C/svg%3E`
}
</script>

<style scoped>
.table-wrapper {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
}

.user-table thead {
  background: #f5f5f5;
  border-bottom: 2px solid #ddd;
}

.user-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #555;
  font-size: 14px;
}

.user-table th.sortable {
  cursor: pointer;
  user-select: none;
}

.user-table th.sortable:hover {
  background: #eeeeee;
}

.user-table th.active {
  color: #4CAF50;
}

.user-table td {
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 14px;
}

.user-table tbody tr {
  transition: background 0.2s;
}

.user-table tbody tr:hover {
  background: #fafafa;
}

.user-table tbody tr.selected {
  background: #e8f5e9;
}

.user-table tbody tr.editing {
  background: #fff9c4;
}

.user-table tbody tr.inactive {
  opacity: 0.6;
}

.user-name-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.role-badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.role-admin {
  background: #ffebee;
  color: #c62828;
}

.role-user {
  background: #e3f2fd;
  color: #1565c0;
}

.role-moderator {
  background: #fff3e0;
  color: #e65100;
}

.status-badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.status-badge:hover {
  transform: scale(1.05);
}

.status-active {
  background: #e8f5e9;
  color: #2e7d32;
}

.status-inactive {
  background: #ffebee;
  color: #c62828;
}

.activity-recent {
  color: #2e7d32;
  font-weight: 500;
}

.activity-week {
  color: #1565c0;
}

.activity-month {
  color: #e65100;
}

.activity-old {
  color: #757575;
}

.action-buttons {
  display: flex;
  gap: 5px;
}

.btn-icon {
  padding: 6px 10px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn-icon:hover {
  background: #f0f0f0;
  transform: scale(1.1);
}

.btn-icon.btn-success {
  background: #4CAF50;
  color: white;
  border-color: #4CAF50;
}

.btn-icon.btn-success:hover {
  background: #45a049;
}

.btn-icon.btn-cancel {
  background: #ff9800;
  color: white;
  border-color: #ff9800;
}

.btn-icon.btn-cancel:hover {
  background: #e68900;
}

.btn-icon.btn-danger {
  border-color: #f44336;
}

.btn-icon.btn-danger:hover {
  background: #f44336;
  color: white;
}

.edit-input,
.edit-select {
  padding: 6px 10px;
  border: 1px solid #4CAF50;
  border-radius: 4px;
  width: 100%;
  font-size: 14px;
}

.edit-input:focus,
.edit-select:focus {
  outline: none;
  border-color: #45a049;
}

.no-data {
  padding: 60px 20px;
  text-align: center;
  color: #999;
}

.no-data p {
  font-size: 18px;
  margin-bottom: 20px;
}
</style>