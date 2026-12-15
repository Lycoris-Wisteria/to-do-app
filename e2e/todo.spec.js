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
