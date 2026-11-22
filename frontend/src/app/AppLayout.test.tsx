import { screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderRoute } from '../test/renderRoute'
import userEvent from '@testing-library/user-event'

describe('레이아웃', () => {
    afterEach(() => {
        vi.useRealTimers()
    })

    it('상단 바 → 서비스명 "모아"', async () => {
        renderRoute('/sales')

        const banner = await screen.findByRole('banner')
        expect(banner).toHaveTextContent('모아')
    })

    it('상단 바 → 오늘 날짜', async () => {
        vi.useFakeTimers({ toFake: ['Date'] })
        vi.setSystemTime(new Date(2026, 9, 19))
        renderRoute('/')

        expect(await screen.findByRole('banner')).toHaveTextContent('2026-10-19 (월)')
    })

    it('상단 바 매장 이름을 누름 → 매장 수정 화면', async () => {
        const user = userEvent.setup()
        renderRoute('/')

        await user.click(await screen.findByRole('link', { name: 'MOA 카페' }))

        expect(await screen.findByRole('heading', { name: '매장 수정' })).toBeInTheDocument()
    })
})