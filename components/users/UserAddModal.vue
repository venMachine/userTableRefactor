<template>
  <div v-if="visible" class="modal-overlay" @click.self="close">
    <div class="modal">
      <div class="modal-header">
        <h3>Добавить нового пользователя</h3>
        <button @click="close" class="btn-close">✕</button>
      </div>
      
      <div class="modal-body">
        <div class="form-group">
          <label>Имя*</label>
          <input 
            v-model="form.name"
            type="text"
            :class="{ error: errors.name }"
            @input="validateName"
            placeholder="Введите имя пользователя"
          />
          <span v-if="errors.name" class="error-text">
            {{ errors.name }}
          </span>
        </div>
        
        <div class="form-group">
          <label>Email*</label>
          <input 
            v-model="form.email"
            type="email"
            :class="{ error: errors.email }"
            @input="validateEmail"
            placeholder="Введите email"
          />
          <span v-if="errors.email" class="error-text">
            {{ errors.email }}
          </span>
        </div>
        
        <div class="form-group">
          <label>Роль*</label>
          <select v-model="form.role">
            <option value="user">Пользователь</option>
            <option value="moderator">Модератор</option>
            <option value="admin">Администратор</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>
            <input 
              v-model="form.sendWelcomeEmail"
              type="checkbox"
            />
            Отправить приветственное письмо
          </label>
        </div>
      </div>
      
      <div class="modal-footer">
        <button 
          @click="close"
          class="btn btn-secondary"
        >
          Отмена
        </button>
        <button 
          @click="submit"
          class="btn btn-primary"
          :disabled="!isValid || isSaving"
        >
          {{ isSaving ? 'Сохранение...' : 'Добавить' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { UserRole } from '../../types/user'
import { ref, computed, watch } from 'vue'

interface Props {
  visible: boolean
}

interface Emits {
  (e: 'close'): void
  (e: 'add-user', userData: { name: string; email: string; role: UserRole; sendWelcomeEmail: boolean }): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()


const form = ref({
  name: '',
  email: '',
  role: 'user' as UserRole,
  sendWelcomeEmail: true
})

const errors = ref({
  name: '',
  email: ''
})

const isSaving = ref(false)


const isValid = computed(() => {
  return form.value.name.trim().length > 0 &&
         form.value.email.trim().length > 0 &&
         validateEmailFormat(form.value.email) &&
         !errors.value.name &&
         !errors.value.email
})


const validateName = () => {
  if (form.value.name.trim().length === 0) {
    errors.value.name = 'Имя обязательно для заполнения'
  } else if (form.value.name.trim().length < 3) {
    errors.value.name = 'Имя должно содержать минимум 3 символа'
  } else {
    errors.value.name = ''
  }
}

const validateEmail = () => {
  if (form.value.email.trim().length === 0) {
    errors.value.email = 'Email обязателен для заполнения'
  } else if (!validateEmailFormat(form.value.email)) {
    errors.value.email = 'Некорректный формат email'
  } else {
    errors.value.email = ''
  }
}

const validateEmailFormat = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

const submit = async () => {
  if (!isValid.value) return
  
  isSaving.value = true
  
  try {

    await new Promise(resolve => setTimeout(resolve, 1000))
    
    emit('add-user', { ...form.value })
    close()
    resetForm()
  } catch (error) {
    console.error('Ошибка при добавлении пользователя:', error)
  } finally {
    isSaving.value = false
  }
}

const close = () => {
  emit('close')
}

const resetForm = () => {
  form.value = {
    name: '',
    email: '',
    role: 'user',
    sendWelcomeEmail: true
  }
  errors.value = {
    name: '',
    email: ''
  }
}

watch(() => props.visible, (newVal) => {
  if (newVal) {
    resetForm()
  }
})
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow: auto;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;
}

.modal-header h3 {
  margin: 0;
  font-size: 20px;
  color: #333;
}

.btn-close {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
}

.btn-close:hover {
  background: #f0f0f0;
  color: #333;
}

.modal-body {
  padding: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
}

.form-group input[type="text"],
.form-group input[type="email"],
.form-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.form-group input.error {
  border-color: #f44336;
}

.error-text {
  color: #f44336;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}

.form-group input[type="checkbox"] {
  margin-right: 8px;
}

.modal-footer {
  padding: 20px;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: #4CAF50;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #45a049;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background: #5a6268;
}
</style>