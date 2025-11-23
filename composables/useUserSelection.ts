import { ref, computed } from 'vue'

export function useUserSelection() {
  const selectedUsers = ref<number[]>([])
  const showAllUsers = ref(false)


  const selectedCount = computed(() => selectedUsers.value.length)


  const toggleSelectUser = (userId: number) => {
    const index = selectedUsers.value.indexOf(userId)
    if (index > -1) {
      selectedUsers.value.splice(index, 1)
    } else {
      selectedUsers.value.push(userId)
    }
  }

  const toggleSelectAll = (paginatedUsers: any[]) => {
    if (paginatedUsers.length > 0 && 
        paginatedUsers.every(user => selectedUsers.value.includes(user.id))) {
   
      selectedUsers.value = selectedUsers.value.filter(
        id => !paginatedUsers.some(user => user.id === id)
      )
    } else {
 
      const newSelected = [...selectedUsers.value]
      paginatedUsers.forEach(user => {
        if (!newSelected.includes(user.id)) {
          newSelected.push(user.id)
        }
      })
      selectedUsers.value = newSelected
    }
  }


  const deleteSelectedUsers = () => {
    const selectedIds = [...selectedUsers.value]
    selectedUsers.value = []
    return selectedIds
  }


  const clearSelection = () => {
    selectedUsers.value = []
  }

  return {
  
    selectedUsers,
    showAllUsers,
    
  
    selectedCount,
    toggleSelectUser,
    toggleSelectAll,
    deleteSelectedUsers,
    clearSelection
  }
}