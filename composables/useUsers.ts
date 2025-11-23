import { ref, type Ref } from 'vue'
import type { User, UserRole, UserStatus } from '../types/user'


export function useUsers() {
  const users: Ref<User[]> = ref([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
   const isSaving = ref<boolean>(false)

  function generateMockUsers(count: number): User[] {
  const roles: UserRole[] = ['admin', 'user', 'moderator']
  const statuses: UserStatus[] = ['active', 'inactive']
  const names = ['Иван Петров', 'Мария Сидорова', 'Алексей Иванов', 'Елена Кузнецова', 
                     'Дмитрий Смирнов', 'Ольга Попова', 'Сергей Васильев', 'Анна Соколова',
                     'Николай Михайлов', 'Татьяна Новикова']
  
  const users: User[] = [] 

  for (let i = 1; i <= count; i++) {
    const name = names[Math.floor(Math.random() * names.length)] + ' ' + i;

    const registrationDate = new Date(2020, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28))
    const lastActivity = new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000))
    
    const user: User = {
      id: i, 
      name: name,
      email: `user${i}@example.com`,
      role: roles[Math.floor(Math.random() * roles.length)]  as UserRole,
      status: statuses[Math.floor(Math.random() * statuses.length)]  as UserStatus,
      registrationDate: registrationDate.toISOString(),
      lastActivity: lastActivity.toISOString(),
      avatar: null,
      loginCount: Math.floor(Math.random() * 500),
      postsCount: Math.floor(Math.random() * 100),
      commentsCount: Math.floor(Math.random() * 300)
    }
    
    
    users.push(user)
  }

  return users 
}





async function loadUsers(): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    const mockUsers = generateMockUsers(100) 
    users.value = mockUsers
    
  } catch (err: any) {
    error.value = 'Ошибка загрузки данных: ' + err.message;
  } finally {
    isLoading.value = false
  }
}

function addUser(userData: { name: string; email: string; role: UserRole; sendWelcomeEmail?: boolean }): void {
    const newId = users.value.length > 0 ? Math.max(...users.value.map(u => u.id)) + 1 : 1
    
    const newUser: User = {
      id: newId,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      status: 'active',
      registrationDate: new Date().toISOString(),
      lastActivity: new Date().toISOString(),
      avatar: null,
      loginCount: 0,
      postsCount: 0,
      commentsCount: 0
    }

    users.value.unshift(newUser)


    if (userData.sendWelcomeEmail) {
      console.log('📧 Отправляем приветственное письмо на:', userData.email)
    }
  }


function updateUser(userId: number, updates: Partial<User>): void {
  users.value = users.value.map(user => 
    user.id === userId ? { ...user, ...updates } : user
  )
}
 
  function deleteUser(userId: number): void {
    users.value = users.value.filter(u => u.id !== userId)
  }

 
  function deleteUsers(userIds: number[]): void {
    users.value = users.value.filter(u => !userIds.includes(u.id))
  }


  function toggleUserStatus(userId: number): void {
    const user = users.value.find(u => u.id === userId)
    if (user) {
      user.status = user.status === 'active' ? 'inactive' : 'active'
    }
  }


  function validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  return {
    users,
    isLoading, 
    error,
    loadUsers,
    isSaving,
    addUser,
    
    updateUser,
    deleteUser,
    deleteUsers,
    toggleUserStatus,
    validateEmail

  }
}