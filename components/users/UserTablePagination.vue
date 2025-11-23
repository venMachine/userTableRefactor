<template>
  <div class="pagination">
    <div class="pagination-info">
      Показано {{ paginationStart }} - {{ paginationEnd }} из {{ totalItems }}
    </div>
    
    <div class="pagination-controls">
      <button 
        @click="goToFirstPage"
        :disabled="currentPage === 1"
        class="btn-page"
        title="Первая страница"
      >
        ⏮️
      </button>
      <button 
        @click="goToPrevPage"
        :disabled="currentPage === 1"
        class="btn-page"
        title="Предыдущая страница"
      >
        ◀️
      </button>
      
      <button 
        v-for="page in visiblePages"
        :key="page"
        @click="handlePageClick(page)"
        :class="['btn-page', { active: currentPage === page }]"
        :disabled="page === '...'"
      >
        {{ page }}
      </button>
      
      <button 
        @click="goToNextPage"
        :disabled="currentPage === totalPages"
        class="btn-page"
        title="Следующая страница"
      >
        ▶️
      </button>
      <button 
        @click="goToLastPage"
        :disabled="currentPage === totalPages"
        class="btn-page"
        title="Последняя страница"
      >
        ⏭️
      </button>
    </div>
    
    <div class="page-size-selector">
      <label>На странице:</label>
      <select v-model="localPageSize" @change="handlePageSizeChange">
        <option :value="10">10</option>
        <option :value="25">25</option>
        <option :value="50">50</option>
        <option :value="100">100</option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
  currentPage: number
  pageSize: number
  totalItems: number
  totalPages: number
}

interface Emits {
  (e: 'update:currentPage', page: number): void
  (e: 'update:pageSize', size: number): void
  (e: 'go-to-page', page: number): void
  (e: 'go-to-first-page'): void
  (e: 'go-to-last-page'): void
  (e: 'go-to-prev-page'): void
  (e: 'go-to-next-page'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const localPageSize = ref(props.pageSize)

const paginationStart = computed(() => {
  return (props.currentPage - 1) * props.pageSize + 1
})

const paginationEnd = computed(() => {
  const end = props.currentPage * props.pageSize
  return end > props.totalItems ? props.totalItems : end
})

const visiblePages = computed(() => {
  const pages = []
  const total = props.totalPages
  const current = props.currentPage
  
  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(total)
    } else if (current >= total - 3) {
      pages.push(1)
      pages.push('...')
      for (let i = total - 4; i <= total; i++) {
        pages.push(i)
      }
    } else {
      pages.push(1)
      pages.push('...')
      for (let i = current - 1; i <= current + 1; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(total)
    }
  }
  
  return pages
})


const handlePageClick = (page: number | string) => {
  if (typeof page === 'number') {
    emit('go-to-page', page)
  }
}

const goToFirstPage = () => {
  emit('go-to-first-page')
}

const goToLastPage = () => {
  emit('go-to-last-page')
}

const goToPrevPage = () => {
  emit('go-to-prev-page')
}

const goToNextPage = () => {
  emit('go-to-next-page')
}

const handlePageSizeChange = () => {
  emit('update:pageSize', localPageSize.value)
}


watch(() => props.pageSize, (newSize) => {
  localPageSize.value = newSize
})
</script>

<style scoped>
.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding: 15px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.pagination-info {
  color: #666;
  font-size: 14px;
}

.pagination-controls {
  display: flex;
  gap: 5px;
}

.btn-page {
  padding: 6px 12px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  min-width: 36px;
  transition: all 0.2s;
}

.btn-page:hover:not(:disabled) {
  background: #f0f0f0;
}

.btn-page:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-page.active {
  background: #4CAF50;
  color: white;
  border-color: #4CAF50;
}

.page-size-selector {
  display: flex;
  align-items: center;
  gap: 10px;
}

.page-size-selector label {
  color: #666;
  font-size: 14px;
}

.page-size-selector select {
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
</style>