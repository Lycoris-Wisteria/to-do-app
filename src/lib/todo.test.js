import { describe, it, expect, beforeEach } from 'vitest'
import {
  createTask,
  toggleTask,
  removeTask,
  filterTasks,
  countRemaining,
  loadTasks,
  saveTasks,
} from './todo'

describe('createTask', () => {
  it('từ chối tên rỗng', () => {
    expect(() => createTask('')).toThrow()
  })

  it('từ chối tên chỉ có khoảng trắng', () => {
    expect(() => createTask(' ')).toThrow()
  })

  it('chấp nhận tên đúng 1 ký tự', () => {
    expect(createTask('a').title).toBe('a')
  })

  it('chấp nhận tên đúng 100 ký tự', () => {
    expect(createTask('a'.repeat(100)).title).toHaveLength(100)
  })

  it('từ chối tên 101 ký tự', () => {
    expect(() => createTask('a'.repeat(101))).toThrow()
  })

  it('bỏ khoảng trắng hai đầu và tạo việc chưa xong', () => {
    const t = createTask('  Mua sữa  ')
    expect(t.title).toBe('Mua sữa')
    expect(t.done).toBe(false)
  })
})

describe('toggleTask / removeTask', () => {
  const tasks = [
    { id: '1', title: 'A', done: false },
    { id: '2', title: 'B', done: true },
  ]

  it('đảo trạng thái đúng việc, không sửa mảng gốc', () => {
    const next = toggleTask(tasks, '1')
    expect(next[0].done).toBe(true)
    expect(next[1].done).toBe(true)
    expect(tasks[0].done).toBe(false)
  })

  it('xóa đúng việc theo id', () => {
    expect(removeTask(tasks, '1')).toEqual([tasks[1]])
  })

  it('id không tồn tại thì giữ nguyên danh sách', () => {
    expect(removeTask(tasks, 'x')).toHaveLength(2)
  })
})

describe('filterTasks / countRemaining', () => {
  const tasks = [
    { id: '1', title: 'A', done: false },
    { id: '2', title: 'B', done: true },
    { id: '3', title: 'C', done: false },
  ]

  it('lọc tất cả, chưa xong, đã xong', () => {
    expect(filterTasks(tasks, 'all')).toHaveLength(3)
    expect(filterTasks(tasks, 'active')).toHaveLength(2)
    expect(filterTasks(tasks, 'done')).toHaveLength(1)
  })

  it('đếm số việc chưa xong', () => {
    expect(countRemaining(tasks)).toBe(2)
    expect(countRemaining([])).toBe(0)
  })
})

describe('loadTasks / saveTasks', () => {
  beforeEach(() => localStorage.clear())

  it('trả về mảng rỗng khi chưa lưu gì', () => {
    expect(loadTasks()).toEqual([])
  })

  it('lưu rồi đọc lại được', () => {
    const tasks = [{ id: '1', title: 'A', done: false }]
    saveTasks(tasks)
    expect(loadTasks()).toEqual(tasks)
  })
})
