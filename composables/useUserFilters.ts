import { ref, computed, type Ref } from 'vue'
import type { User, UserRole } from '../types/user'


export function useUserFilters(users: Ref<User[]>) {

  const searchQuery = ref('')
  const filterRole = ref<UserRole | ''>('')

// Фильтрация по роли

  const filteredUsers = computed(() => {
    let result = [...searchedUsers.value]
    if (filterRole.value) {
      result = result.filter(user => user.role === filterRole.value)
    }

    return result
  })


// Поиск
  const searchedUsers = computed(() => {
    if (!searchQuery.value.trim()) {
      return users.value
    }

    const query = searchQuery.value.toLowerCase().trim()
    return users.value.filter(user => 
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) || 
      user.id.toString().includes(query)
    )
  })

  const clearSearch = () => {
    searchQuery.value = ''
  }

  const clearFilters = () => {
    searchQuery.value = ''
    filterRole.value = ''
  }

  return {
    searchQuery,
    searchedUsers,
    clearSearch,
    filteredUsers,
    clearFilters,
    filterRole


  }
}