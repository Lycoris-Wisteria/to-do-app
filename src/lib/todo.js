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
  const now = Date.now()
  return {
    id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
    title: clean,
    done: false,
    createdAt: now,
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

// Bỏ dấu tiếng Việt và chữ hoa để "mua sua" tìm được "Mua sữa".
function normalizeText(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
}

export function searchTasks(tasks, query) {
  const q = normalizeText(String(query ?? '').trim())
  if (q === '') return tasks
  return tasks.filter((t) => normalizeText(t.title).includes(q))
}

// order: 'newest' | 'oldest'. Việc cũ chưa có createdAt coi như tạo sớm nhất.
// Hai việc cùng mili-giây thì giữ thứ tự thêm vào (để kết quả luôn ổn định).
export function sortTasks(tasks, order = 'newest') {
  const sign = order === 'oldest' ? 1 : -1
  return tasks
    .map((task, index) => ({ task, index }))
    .sort(
      (a, b) =>
        sign * ((a.task.createdAt ?? 0) - (b.task.createdAt ?? 0)) ||
        sign * (a.index - b.index),
    )
    .map(({ task }) => task)
}

export function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length
}

export function clearCompleted(tasks) {
  return tasks.filter((t) => !t.done)
}

// Phần 1: viết đơn giản nhất, chưa xử lý lỗi (Phần mở rộng A sẽ dùng chỗ này).
export function loadTasks() {
  return JSON.parse(localStorage.getItem('todos') ?? '[]')
}

export function saveTasks(tasks) {
  localStorage.setItem('todos', JSON.stringify(tasks))
}
