<template>
  <div>
    <div>Колличесство пользователей: {{filteredUsers.length}} </div>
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
    <div v-if="isLoading">
      <p>Загрузка пользователей</p>
    </div>
      <div v-else-if="error">
      <p>Ошибка: {{ error }}</p>
    </div>
    <div v-else-if="filteredUsers.length > 0">
   
      <div v-for="user in filteredUsers" :key="user.id">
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
const {searchQuery, filterRole, filteredUsers, clearFilters  ,searchedUsers, clearSearch} = useUserFilters(users)

loadUsers()
</script>
