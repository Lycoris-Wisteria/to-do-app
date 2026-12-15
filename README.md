# Todo App – Bài thực hành CI/CD

Ứng dụng Todo viết bằng Vite + React, lưu dữ liệu trong `localStorage` (khóa `todos`).

## Chạy trên máy

```bash
npm ci
npm run dev            # chạy thử
npm test               # unit + giao diện (Vitest)
npx playwright install chromium   # lần đầu
npm run test:e2e       # E2E (Playwright)
```

## Test hiện có

| Mức | Vị trí | Số test |
|---|---|---|
| Unit | `src/lib/todo.test.js` | 13 |
| Giao diện | `src/App.test.jsx` | 5 |
| E2E | `e2e/todo.spec.js` | 3 |

## Quy trình làm việc

Không push thẳng lên `main`. Mỗi thay đổi: tạo nhánh → push → mở pull request → CI xanh → merge → Vercel tự deploy.


Test hoạt động RULESET 