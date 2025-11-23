import { ref, computed, type Ref,watch } from 'vue'

export function usePagination(items: Ref<any>, torefPageSize: number = 25) {
  const currentPage = ref(1)
    const pageSize = ref(torefPageSize) 

 const totalPages = computed(() => 
    Math.ceil(items.value.length / pageSize.value))
  
  
  const paginatedItems = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return items.value.slice(start, end)
  })

  const paginationInfo = computed(() => ({
    start: (currentPage.value - 1) * pageSize.value + 1,
    end: Math.min(currentPage.value * pageSize.value, items.value.length),
    total: items.value.length
  }))

  
  const nextPage = () => {
    if (currentPage.value < totalPages.value) {
      currentPage.value++
    }
  }
  
  const prevPage = () => {
    if (currentPage.value > 1) {
      currentPage.value--
    }
  }
  
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
    }
  }
   const goToFirstPage = () => {
    currentPage.value = 1
  }
  
  const goToLastPage = () => {
    currentPage.value = totalPages.value
  }
 
  // Сбрасываем 
  watch( items.value.length, () => {
    currentPage.value = 1
  })
  
  const updatePageSize = (newSize:number) => {
    pageSize.value = newSize
    currentPage.value = 1
  }
  
  return {
    currentPage,
    pageSize,

    totalPages,
    paginatedItems,
    paginationInfo,
    nextPage,
    prevPage,
    goToPage,
    goToLastPage,
    goToFirstPage,
    updatePageSize


  }
}