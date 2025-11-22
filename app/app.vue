<template>
  <div>
    
    <div v-if="isLoading">
      <p>Загрузка пользователей</p>
    </div>
      <div v-else-if="error">
      <p>Ошибка: {{ error }}</p>
    </div>
    <div v-else-if="users.length > 0">
   
      <div v-for="user in users" :key="user.id">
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

const { users, isLoading, error, loadUsers } = useUsers()

loadUsers()
</script>
