import { useState } from 'react'

const CATEGORIES = [
  { id: 'work', label: '仕事', color: '#3498db' },
  { id: 'personal', label: 'プライベート', color: '#e74c3c' },
  { id: 'shopping', label: '買い物', color: '#f39c12' },
  { id: 'health', label: '健康', color: '#2ecc71' },
  { id: 'other', label: 'その他', color: '#95a5a6' },
]

export function TodoForm({ onAddTodo }) {
  const [input, setInput] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [category, setCategory] = useState('work')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAddTodo({
        text: input,
        dueDate: dueDate || null,
        category,
      })
      setInput('')
      setDueDate('')
      setCategory('work')
      setShowAdvanced(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="form-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="新しいタスクを入力..."
          className="todo-input"
        />
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="toggle-advanced-btn"
          title="詳細設定"
        >
          ⚙️
        </button>
        <button type="submit" className="add-button">
          追加
        </button>
      </div>

      {showAdvanced && (
        <div className="advanced-options">
          <div className="form-group">
            <label htmlFor="category">カテゴリ:</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="category-select"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="dueDate">期限:</label>
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="date-input"
            />
          </div>
        </div>
      )}
    </form>
  )
}
