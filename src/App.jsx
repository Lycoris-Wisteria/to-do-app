import { useEffect, useState } from 'react'
import {
  createTask,
  toggleTask,
  removeTask,
  filterTasks,
  sortTasks,
  searchTasks,
  countRemaining,
  clearCompleted,
  loadTasks,
  saveTasks,
} from './lib/todo'
import Winter from './Winter'

const FILTERS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'active', label: 'Chưa xong' },
  { key: 'done', label: 'Đã xong' },
]

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks())
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [order, setOrder] = useState('newest')
  const [query, setQuery] = useState('')

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  function handleSubmit(e) {
    e.preventDefault()
    try {
      const task = createTask(title)
      setTasks((prev) => [...prev, task])
      setTitle('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  const visible = sortTasks(
    searchTasks(filterTasks(tasks, filter), query),
    order,
  )

  return (
    <>
      <Winter />
      <main className="app">
        <h1>Việc cần làm</h1>

        <form onSubmit={handleSubmit} className="add-form">
          <label htmlFor="task-title">Tên công việc</label>
          <input
            id="task-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Thêm</button>
        </form>
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}

        <div className="search">
          <label htmlFor="search-query">Tìm công việc</label>
          <input
            id="search-query"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="filters">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
          <span className="sort">
            <label htmlFor="sort-order">Sắp xếp</label>
            <select
              id="sort-order"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
            >
              <option value="newest">Mới nhất</option>
              <option value="oldest">Cũ nhất</option>
            </select>
          </span>
        </div>

        <ul className="list">
          {visible.map((t) => (
            <li key={t.id}>
              <label>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => setTasks((prev) => toggleTask(prev, t.id))}
                />
                <span className={t.done ? 'done' : ''}>{t.title}</span>
              </label>
              <button
                type="button"
                onClick={() => setTasks((prev) => removeTask(prev, t.id))}
              >
                Xóa
              </button>
            </li>
          ))}
        </ul>
        {query.trim() !== '' && visible.length === 0 && (
          <p className="empty">Không tìm thấy công việc nào</p>
        )}

        <p className="count">Còn {countRemaining(tasks)} việc</p>

        {tasks.some((t) => t.done) && (
          <button
            type="button"
            onClick={() => setTasks((prev) => clearCompleted(prev))}
          >
            Dọn việc hoàn thành
          </button>
        )}
      </main>
    </>
  )
}
