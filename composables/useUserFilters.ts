import { ref, computed, type Ref } from 'vue'
import type { User, UserRole, SortConfig, Column, UserFilters  } from '../types/user'


export function useUserFilters(users: Ref<User[]>) {

  const filters = ref<UserFilters>({
    searchQuery: '',
    role: '',
    status: '', 
    dateFrom: '',
    dateTo: ''
  })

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






// Фильтрация по роли по статусу  по дате регистрации

  const filteredUsers = computed(() => {
    let result = [...searchedUsers.value]
    if (filters.value.role) {
      result = result.filter(user => user.role ===filters.value.role)
    }
    if (filters.value.status) {
      result = result.filter(user => user.status === filters.value.status)
    }

    if (filters.value.dateFrom) {
      const fromDate = new Date(filters.value.dateFrom)
      result = result.filter(user => new Date(user.registrationDate) >= fromDate)
    }
    if (filters.value.dateTo) {
      const toDate = new Date(filters.value.dateTo)
      toDate.setHours(23, 59, 59, 999) // Конец дня
      result = result.filter(user => new Date(user.registrationDate) <= toDate)
    }

   
    return result
  })


// Поиск
  const searchedUsers = computed(() => {
    if (!filters.value.searchQuery.trim()) {
      return users.value
    }

    const query = filters.value.searchQuery.toLowerCase().trim()
    return users.value.filter(user => 
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) || 
      user.id.toString().includes(query)
    )
  })

  const clearSearch = () => {
    filters.value.searchQuery = ''
  }
 const clearDateFilter = () => {
    filters.value.dateFrom = ''
    filters.value.dateTo = ''
  }
  const clearFilters = () => {
     filters.value = {
      searchQuery: '',
      role: '',
      status: '',
      dateFrom: '', 
      dateTo: ''
    }
  }

  return {
   filters,
   filteredUsers,
    
   clearSearch,
   clearFilters,
   clearDateFilter, 

   setSort,
   sortedUsers,
   sortConfig



  }
}