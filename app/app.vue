<template>
  <div>
    <div>Колличесство пользователей: {{sortedUsers.length}} </div>
    <input 
        v-model="searchQuery"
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
        <select v-model="filterRole">
          <option value="">Все роли</option>
          <option value="admin">Администратор</option>
          <option value="user">Пользователь</option>
          <option value="moderator">Модератор</option>
        </select>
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
    <div v-else-if="sortedUsers.length > 0">
   
      <div v-for="user in sortedUsers" :key="user.id">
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
   
  </div>
</template>

<script setup lang="ts">
import { useUsers } from '../composables/useUsers'
import { useUserFilters } from '../composables/useUserFilters'

const { users, isLoading, error, loadUsers } = useUsers()
const {searchQuery, 
filterRole, 
filteredUsers, 
clearFilters ,
searchedUsers, 
clearSearch,
sortConfig,
setSort,
sortedUsers} = useUserFilters(users)

loadUsers()
</script>