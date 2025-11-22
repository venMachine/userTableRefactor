import { ref, computed, type Ref } from 'vue'
import type { User } from '../types/user'


export function useUserFilters(users: Ref<User[]>) {

  const searchQuery = ref('')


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

  return {
    searchQuery,
    searchedUsers,
    clearSearch
  }
}