import { test, expect } from '@playwright/test'

test('thêm, hoàn thành rồi lọc một việc', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()

  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()

  await page.getByRole('button', { name: 'Chưa xong' }).click()
  await expect(page.getByText('Nộp báo cáo')).toHaveCount(0)

  await page.getByRole('button', { name: 'Đã xong' }).click()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
})

test('tải lại trang vẫn còn danh sách', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Học CI/CD')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.reload()
  await expect(page.getByText('Học CI/CD')).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})

test('tên rỗng hiện thông báo lỗi', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await expect(page.getByRole('alert')).toBeVisible()
})

test('dọn việc hoàn thành', async ({ page }) => {
  await page.goto('/')
  for (const name of ['Việc A', 'Việc B']) {
    await page.getByLabel('Tên công việc').fill(name)
    await page.getByRole('button', { name: 'Thêm' }).click()
  }
  await page.getByRole('checkbox', { name: 'Việc A' }).check()
  await page.getByRole('button', { name: 'Dọn việc hoàn thành' }).click()
  await expect(page.getByText('Việc A')).toHaveCount(0)
  await expect(page.getByText('Việc B')).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})

test('sắp xếp mới nhất / cũ nhất', async ({ page }) => {
  await page.goto('/')
  for (const name of ['Việc A', 'Việc B']) {
    await page.getByLabel('Tên công việc').fill(name)
    await page.getByRole('button', { name: 'Thêm' }).click()
  }
  const first = page.getByRole('checkbox').first()
  await expect(first).toHaveAccessibleName('Việc B')

  await page.getByLabel('Sắp xếp').selectOption('oldest')
  await expect(first).toHaveAccessibleName('Việc A')
})

test('tìm công việc theo tên không dấu', async ({ page }) => {
  await page.goto('/')
  for (const name of ['Mua sữa', 'Nộp báo cáo']) {
    await page.getByLabel('Tên công việc').fill(name)
    await page.getByRole('button', { name: 'Thêm' }).click()
  }
  await page.getByLabel('Tìm công việc').fill('bao cao')
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
  await expect(page.getByText('Mua sữa')).toHaveCount(0)

  await page.getByLabel('Tìm công việc').fill('xyz')
  await expect(page.getByText('Không tìm thấy công việc nào')).toBeVisible()
})
