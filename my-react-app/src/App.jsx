import { useState, useEffect } from 'react'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'
import { TodoStats } from './components/TodoStats'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])

  // マウント時にlocalStorageから読み込み
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos))
      } catch (error) {
        console.error('Failed to parse todos from localStorage:', error)
      }
    }
  }, [])

  // 更新時にlocalStorageに保存
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // タスク追加
  const handleAddTodo = (todoData) => {
    const newTodo = {
      id: Date.now(),
      text: todoData.text,
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate: todoData.dueDate,
      category: todoData.category,
    }
    setTodos([...todos, newTodo])
  }

  // 完了状態の切り替え
  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // タスク削除
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📝 TODO アプリケーション</h1>
      </header>
      <main className="app-main">
        <TodoForm onAddTodo={handleAddTodo} />
        <TodoList
          todos={todos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
        <TodoStats todos={todos} />
      </main>
    </div>
  )
}

export default App
