import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Vitest không bật globals nên phải tự dọn giao diện sau mỗi test.
afterEach(() => cleanup())
