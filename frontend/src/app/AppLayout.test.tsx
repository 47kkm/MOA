import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderRoute } from '../test/renderRoute'
import userEvent from '@testing-library/user-event'
import { useMutation } from '@tanstack/react-query'
import AppLayout from './AppLayout'
import { act, fireEvent, screen } from '@testing-library/react'
import { useToast } from '../shared/components/toast/toast'

// 테스트 전용 화면: 누르면 1초 걸리는 저장을 한다
function SaveProbe() {
    const { mutate } = useMutation({
        mutationFn: () => new Promise((resolve) => setTimeout(resolve, 1000)),
    })
    return <button type="button" onClick={() => mutate()}>저장</button>
}

// 테스트 전용 화면: 누르면 성공 토스트를 띄운다
// 테스트 전용 화면: 누르면 성공 · 실패 토스트를 띄운다
function ToastProbe() {
    const toast = useToast()
    return (
        <>
            <button type="button" onClick={() => toast.success('저장되었습니다')}>알림</button>
            <button type="button" onClick={() => toast.error('저장하지 못했어요')}>실패 알림</button>
        </>
    )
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

    it('저장이 0.3초 넘게 걸림 → 0.3초부터 스피너, 끝나면 사라짐', async () => {
        renderRoute('/', [
            { element: <AppLayout />, children: [{ path: '/', element: <SaveProbe /> }] },
        ])
        const button = await screen.findByRole('button', { name: '저장' })
        vi.useFakeTimers()

        fireEvent.click(button)
        await act(() => vi.advanceTimersByTimeAsync(200))
        expect(screen.queryByRole('status', { name: '저장 중' })).not.toBeInTheDocument()

        await act(() => vi.advanceTimersByTimeAsync(200))
        expect(screen.getByRole('status', { name: '저장 중' })).toBeInTheDocument()

        await act(() => vi.advanceTimersByTimeAsync(1000))
        expect(screen.queryByRole('status', { name: '저장 중' })).not.toBeInTheDocument()
    })

    it('성공 토스트를 띄움 → 보였다가 2초 뒤 사라짐', async () => {
        renderRoute('/', [
            { element: <AppLayout />, children: [{ path: '/', element: <ToastProbe /> }] },
        ])
        const button = await screen.findByRole('button', { name: '알림' })
        vi.useFakeTimers()

        fireEvent.click(button)
        expect(screen.getByText('저장되었습니다')).toBeInTheDocument()

        act(() => vi.advanceTimersByTime(2000))
        expect(screen.queryByText('저장되었습니다')).not.toBeInTheDocument()
    })

    it('실패 토스트를 띄움 → 빨간 알림, 2초 뒤 사라짐', async () => {
        renderRoute('/', [
            { element: <AppLayout />, children: [{ path: '/', element: <ToastProbe /> }] },
        ])
        const button = await screen.findByRole('button', { name: '실패 알림' })
        vi.useFakeTimers()

        fireEvent.click(button)
        expect(screen.getByRole('alert')).toHaveTextContent('저장하지 못했어요')

        act(() => vi.advanceTimersByTime(2000))
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })
})