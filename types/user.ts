export interface User {
  id: number,  
  name: string,
  email: string,
  role: UserRole,
  status: UserStatus,
  registrationDate: string,
  lastActivity: string,
  avatar?: string | null,
  loginCount?: number | null,
  postsCount?: number | null,
  commentsCount?: number | null,
}

export type UserRole = 'admin' | 'user' | 'moderator'

export type UserStatus = 'active' | 'inactive'

export interface SortConfig {
  column: 'id' | 'name' | 'email' | 'registrationDate'  | 'lastActivity',      
  direction: 'asc' | 'desc'    
}

export type Column = 'id' | 'name' | 'email' | 'registrationDate'  | 'lastActivity'


export interface UserFilters {
  searchQuery: string
  role: UserRole | ''
  status: UserStatus | ''
  dateFrom: string
  dateTo: string
}

