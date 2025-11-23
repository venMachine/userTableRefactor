import type { User } from '../types/user'

export function useExport() {
  
  const exportToCSV = (users: User[], selectedUserIds: number[] = []) => {


    const usersToExport = selectedUserIds.length > 0
      ? users.filter(u => selectedUserIds.includes(u.id))
      : users
    
    if (usersToExport.length === 0) {
      alert('Нет данных для экспорта')
      return
    }



    const headers = ['ID', 'Имя', 'Email', 'Роль', 'Статус', 'Дата регистрации']
    


    const rows = usersToExport.map(user => [
      user.id.toString(),
   
      `"${user.name}"`,
   
      `"${user.email}"`,
      `"${getRoleLabel(user.role)}"`,
      `"${user.status === 'active' ? 'Активен' : 'Неактивен'}"`,
      `"${formatDate(user.registrationDate)}"`
    ])


    let csv = headers.join(',') + '\n'
    rows.forEach(row => {
      csv += row.join(',') + '\n'
    })

    
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `users_export_${new Date().getTime()}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(link.href)
  }


  const getRoleLabel = (role: string): string => {
    const labels: Record<string, string> = {
      admin: 'Администратор',
      user: 'Пользователь',
      moderator: 'Модератор'
    }
    return labels[role] || role
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
  

  return {
    exportToCSV
  }
}