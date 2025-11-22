import { ref, computed, type Ref } from 'vue'
import type { User, UserRole, SortConfig, Column  } from '../types/user'


export function useUserFilters(users: Ref<User[]>) {

  const searchQuery = ref('')

  const filterRole = ref<UserRole | ''>('')

  const sortConfig = ref<SortConfig>({
    column: 'id',
    direction: 'asc'
  })
// Сортировка
 const sortedUsers = computed(() => {
    const usersToSort = [...filteredUsers.value]
    
    return usersToSort.sort((a, b) => {
      let aVal = a[sortConfig.value.column]
      let bVal = b[sortConfig.value.column]


      if (sortConfig.value.column === 'registrationDate' || 
          sortConfig.value.column === 'lastActivity') {
        aVal = new Date(aVal).getTime()
        bVal = new Date(bVal).getTime()
      } 

      else if (typeof aVal === 'string'  && typeof bVal === 'string' ) {
        aVal = aVal.toLowerCase()
        bVal = bVal.toLowerCase()
      }


      if (aVal < bVal) {
        return sortConfig.value.direction === 'asc' ? -1 : 1
      }
      if (aVal > bVal) {
        return sortConfig.value.direction === 'asc' ? 1 : -1
      }
      return 0
    })
  })

   const setSort = (column: Column) => {
    if (sortConfig.value.column === column) {
      sortConfig.value.direction = sortConfig.value.direction === 'asc' ? 'desc' : 'asc'
    } else {
      sortConfig.value.column = column
      sortConfig.value.direction = 'asc'
    }
  }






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
    filterRole,

    setSort,
    sortedUsers,
    sortConfig



  }
}