import { describe, it, expect, beforeEach } from 'vitest'
import {
  createTask,
  toggleTask,
  removeTask,
  filterTasks,
  countRemaining,
  clearCompleted,
  sortTasks,
  searchTasks,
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

describe('clearCompleted', () => {
  const tasks = [
    { id: '1', title: 'A', done: false },
    { id: '2', title: 'B', done: true },
    { id: '3', title: 'C', done: true },
  ]

  it('chỉ giữ lại các việc chưa xong', () => {
    expect(clearCompleted(tasks)).toEqual([tasks[0]])
  })

  it('không có việc nào xong thì giữ nguyên', () => {
    expect(clearCompleted([tasks[0]])).toEqual([tasks[0]])
  })

  it('danh sách rỗng trả về rỗng và không sửa mảng gốc', () => {
    expect(clearCompleted([])).toEqual([])
    clearCompleted(tasks)
    expect(tasks).toHaveLength(3)
  })
})

describe('sortTasks', () => {
  const tasks = [
    { id: '1', title: 'A', done: false, createdAt: 100 },
    { id: '2', title: 'B', done: false, createdAt: 300 },
    { id: '3', title: 'C', done: false, createdAt: 200 },
  ]
  const ids = (list) => list.map((t) => t.id)

  it('mới nhất xếp trước (mặc định)', () => {
    expect(ids(sortTasks(tasks))).toEqual(['2', '3', '1'])
  })

  it('cũ nhất xếp trước', () => {
    expect(ids(sortTasks(tasks, 'oldest'))).toEqual(['1', '3', '2'])
  })

  it('không sửa mảng gốc', () => {
    sortTasks(tasks)
    expect(ids(tasks)).toEqual(['1', '2', '3'])
  })

  it('việc cũ chưa có createdAt coi như cũ nhất', () => {
    const old = { id: '0', title: 'Cũ', done: false }
    expect(ids(sortTasks([old, ...tasks], 'oldest'))[0]).toBe('0')
    expect(ids(sortTasks([old, ...tasks]))[3]).toBe('0')
  })

  it('cùng thời điểm thì việc thêm sau xếp trước khi chọn mới nhất', () => {
    const same = [
      { id: 'x', title: 'X', done: false, createdAt: 5 },
      { id: 'y', title: 'Y', done: false, createdAt: 5 },
    ]
    expect(ids(sortTasks(same, 'newest'))).toEqual(['y', 'x'])
    expect(ids(sortTasks(same, 'oldest'))).toEqual(['x', 'y'])
  })

  it('createTask ghi lại createdAt', () => {
    expect(typeof createTask('Việc mới').createdAt).toBe('number')
  })
})

describe('searchTasks', () => {
  const tasks = [
    { id: '1', title: 'Mua sữa', done: false },
    { id: '2', title: 'Nộp báo cáo', done: false },
    { id: '3', title: 'Đi học', done: true },
  ]
  const ids = (list) => list.map((t) => t.id)

  it('từ khóa rỗng hoặc chỉ khoảng trắng thì trả về tất cả', () => {
    expect(searchTasks(tasks, '')).toHaveLength(3)
    expect(searchTasks(tasks, '   ')).toHaveLength(3)
    expect(searchTasks(tasks, undefined)).toHaveLength(3)
  })

  it('tìm theo một phần của tên, không phân biệt hoa thường', () => {
    expect(ids(searchTasks(tasks, 'MUA'))).toEqual(['1'])
  })

  it('gõ không dấu vẫn tìm được tên có dấu', () => {
    expect(ids(searchTasks(tasks, 'mua sua'))).toEqual(['1'])
    expect(ids(searchTasks(tasks, 'bao cao'))).toEqual(['2'])
  })

  it('xử lý chữ đ', () => {
    expect(ids(searchTasks(tasks, 'di hoc'))).toEqual(['3'])
  })

  it('không có kết quả thì trả về mảng rỗng và không sửa mảng gốc', () => {
    expect(searchTasks(tasks, 'xyz')).toEqual([])
    expect(tasks).toHaveLength(3)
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
