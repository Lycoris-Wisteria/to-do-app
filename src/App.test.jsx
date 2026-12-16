import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, beforeEach } from 'vitest'
import App from './App'

beforeEach(() => localStorage.clear())

async function addTask(user, name) {
  await user.type(screen.getByLabelText('Tên công việc'), name)
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
}

it('thêm việc mới và cập nhật bộ đếm', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Mua sữa')
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})

it('hiện thông báo lỗi khi tên rỗng và không thêm việc', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
  expect(screen.getByRole('alert')).toBeInTheDocument()
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('hiện thông báo lỗi khi tên dài hơn 100 ký tự', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'a'.repeat(101))
  expect(screen.getByRole('alert')).toHaveTextContent('100')
  expect(screen.queryAllByRole('checkbox')).toHaveLength(0)
})

it('đánh dấu hoàn thành thì bộ đếm giảm và lọc hoạt động', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Việc A')
  await addTask(user, 'Việc B')
  await user.click(screen.getByRole('checkbox', { name: 'Việc A' }))
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Đã xong' }))
  expect(screen.getByText('Việc A')).toBeInTheDocument()
  expect(screen.queryByText('Việc B')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
  expect(screen.getByText('Việc B')).toBeInTheDocument()
  expect(screen.queryByText('Việc A')).not.toBeInTheDocument()
})

it('xóa việc khỏi danh sách', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Việc cần xóa')
  await user.click(screen.getByRole('button', { name: 'Xóa' }))
  expect(screen.queryByText('Việc cần xóa')).not.toBeInTheDocument()
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('dọn việc hoàn thành: chỉ xóa việc đã xong, nút biến mất sau khi dọn', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Việc A')
  await addTask(user, 'Việc B')
  expect(
    screen.queryByRole('button', { name: 'Dọn việc hoàn thành' }),
  ).not.toBeInTheDocument()

  await user.click(screen.getByRole('checkbox', { name: 'Việc A' }))
  await user.click(screen.getByRole('button', { name: 'Dọn việc hoàn thành' }))

  expect(screen.queryByText('Việc A')).not.toBeInTheDocument()
  expect(screen.getByText('Việc B')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
  expect(
    screen.queryByRole('button', { name: 'Dọn việc hoàn thành' }),
  ).not.toBeInTheDocument()
})

it('sắp xếp: mặc định mới nhất trước, đổi sang cũ nhất thì đảo lại', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Việc A')
  await addTask(user, 'Việc B')
  const names = () =>
    screen.getAllByRole('checkbox').map((c) => c.closest('label').textContent)

  expect(names()).toEqual(['Việc B', 'Việc A'])
  await user.selectOptions(screen.getByLabelText('Sắp xếp'), 'oldest')
  expect(names()).toEqual(['Việc A', 'Việc B'])
})

it('tìm công việc: lọc theo từ khóa không dấu và báo khi không có kết quả', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Mua sữa')
  await addTask(user, 'Nộp báo cáo')

  await user.type(screen.getByLabelText('Tìm công việc'), 'mua sua')
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.queryByText('Nộp báo cáo')).not.toBeInTheDocument()

  await user.clear(screen.getByLabelText('Tìm công việc'))
  await user.type(screen.getByLabelText('Tìm công việc'), 'xyz')
  expect(screen.getByText('Không tìm thấy công việc nào')).toBeInTheDocument()

  await user.clear(screen.getByLabelText('Tìm công việc'))
  expect(screen.getByText('Nộp báo cáo')).toBeInTheDocument()
  // Bộ đếm vẫn tính trên toàn bộ danh sách, không phụ thuộc ô tìm kiếm
  expect(screen.getByText('Còn 2 việc')).toBeInTheDocument()
})
