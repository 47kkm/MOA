import { afterEach, describe, expect, it, vi } from 'vitest'
import { formatDate, today } from './date'

describe('날짜 표기', () => {
    afterEach(() => {
        vi.useRealTimers()
    })

    it.each([
        ['2026-10-18', '2026-10-18 (일)'],
        ['2026-10-19', '2026-10-19 (월)'],
    ])('formatDate %s → %s', (input, expected) => {
        expect(formatDate(input)).toBe(expected)
    })

    it('today - 한국 아침 8시 → 그날 날짜', () => {
        vi.useFakeTimers({ toFake: ['Date'] })
        vi.setSystemTime(new Date(2026, 9, 19, 8, 0)) // 2026-10-19 08:00

        expect(today()).toBe('2026-10-19')
    })
})