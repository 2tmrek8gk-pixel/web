export function TodoStats({ todos }) {
  const total = todos.length
  const completed = todos.filter((todo) => todo.completed).length
  const incomplete = total - completed

  return (
    <div className="todo-stats">
      <span>合計: {total}</span>
      <span>完了: {completed}</span>
      <span>未完了: {incomplete}</span>
    </div>
  )
}
