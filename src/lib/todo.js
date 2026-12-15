// Logic thuần: nhận dữ liệu, trả dữ liệu mới, không đụng tới giao diện.

export const MAX_TITLE_LENGTH = 100

export function createTask(title) {
  const clean = String(title ?? '').trim()
  if (clean.length === 0) {
    throw new Error('Tên công việc không được để trống')
  }
  if (clean.length > MAX_TITLE_LENGTH) {
    throw new Error(`Tên công việc tối đa ${MAX_TITLE_LENGTH} ký tự`)
  }
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: clean,
    done: false,
  }
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id)
}

// filter: 'all' | 'active' | 'done'
export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((t) => !t.done)
  if (filter === 'done') return tasks.filter((t) => t.done)
  return tasks
}

export function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length
}

// Phần 1: viết đơn giản nhất, chưa xử lý lỗi (Phần mở rộng A sẽ dùng chỗ này).
export function loadTasks() {
  return JSON.parse(localStorage.getItem('todos') ?? '[]')
}

export function saveTasks(tasks) {
  localStorage.setItem('todos', JSON.stringify(tasks))
}

export function clearCompleted(tasks) {
  return tasks.filter((t) => !t.done)
}