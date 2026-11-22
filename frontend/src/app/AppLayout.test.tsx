import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderRoute } from '../test/renderRoute'
import userEvent from '@testing-library/user-event'
import { useMutation } from '@tanstack/react-query'
import { screen, waitForElementToBeRemoved } from '@testing-library/react'
import AppLayout from './AppLayout'

// 테스트 전용 화면: 누르면 0.1초 걸리는 저장을 한다
function SaveProbe() {
    const { mutate } = useMutation({
        mutationFn: () => new Promise((resolve) => setTimeout(resolve, 100)),
    })
    return <button onClick={() => mutate()}>저장</button>
}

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

    it('저장 중 → 화면 전체 스피너, 끝나면 사라짐', async () => {
        const user = userEvent.setup()
        renderRoute('/', [
            { element: <AppLayout />, children: [{ path: '/', element: <SaveProbe /> }] },
        ])

        await user.click(await screen.findByRole('button', { name: '저장' }))

        expect(await screen.findByRole('status', { name: '저장 중' })).toBeInTheDocument()
        await waitForElementToBeRemoved(() => screen.queryByRole('status', { name: '저장 중' }))
    })
})