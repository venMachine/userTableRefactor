<template>
  <div>
    <div>Колличесство пользователей: {{searchedUsers.length}} </div>
    <input 
        v-model="searchQuery"
        placeholder="Введите имя, email..."
      />
    <button 
        @click="clearSearch"
      >
        Очистить поиск
    </button> 
    <div v-if="isLoading">
      <p>Загрузка пользователей</p>
    </div>
      <div v-else-if="error">
      <p>Ошибка: {{ error }}</p>
    </div>
    <div v-else-if="searchedUsers.length > 0">
   
      <div v-for="user in searchedUsers" :key="user.id">
        Name: {{ user.name }}
        Email: {{ user.email }}
        Роль: {{ user.role }}  
        Статус: {{ user.status }}
       </div>   

    </div>  
   
  </div>
</template>

<script setup lang="ts">
import { useUsers } from '../composables/useUsers'
import { useUserFilters } from '../composables/useUserFilters'

const { users, isLoading, error, loadUsers } = useUsers()
const {searchQuery, searchedUsers, clearSearch} = useUserFilters(users)

loadUsers()
</script>
