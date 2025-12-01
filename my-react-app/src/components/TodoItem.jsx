const CATEGORIES = {
  work: { label: '仕事', color: '#3498db' },
  personal: { label: 'プライベート', color: '#e74c3c' },
  shopping: { label: '買い物', color: '#f39c12' },
  health: { label: '健康', color: '#2ecc71' },
  other: { label: 'その他', color: '#95a5a6' },
}

const formatDate = (dateString) => {
  if (!dateString) return null
  const date = new Date(dateString)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dateString)
  due.setHours(0, 0, 0, 0)
  
  const diffTime = due - today
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return '今日'
  if (diffDays === 1) return '明日'
  if (diffDays > 0 && diffDays <= 7) return `${diffDays}日後`
  if (diffDays < 0) return '期限切れ'
  
  return date.toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' })
}

const getDueDateClass = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dateString)
  due.setHours(0, 0, 0, 0)
  
  const diffTime = due - today
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays < 0) return 'overdue'
  if (diffDays === 0) return 'today'
  if (diffDays <= 3) return 'soon'
  return ''
}

export function TodoItem({ todo, onToggle, onDelete }) {
  const categoryInfo = CATEGORIES[todo.category] || CATEGORIES.other
  const dueDateDisplay = formatDate(todo.dueDate)
  const dueDateClass = getDueDateClass(todo.dueDate)

  return (
    <li className="todo-item">
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        <div className="todo-info">
          <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
            {todo.text}
          </span>
          <div className="todo-meta">
            <span
              className="category-badge"
              style={{ backgroundColor: categoryInfo.color }}
            >
              {categoryInfo.label}
            </span>
            {dueDateDisplay && (
              <span className={`due-date ${dueDateClass}`}>
                📅 {dueDateDisplay}
              </span>
            )}
          </div>
        </div>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="delete-button"
        aria-label="削除"
      >
        ✕
      </button>
    </li>
  )
}
