import { useQuery } from '@tanstack/react-query'
import { renderRoute } from '../../test/renderRoute'
import LoadingArea from './LoadingArea'
import { act, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

// 테스트 전용 화면: 받은 load 함수로 목록을 불러와 LoadingArea 안에 보여 준다
function ListProbe({ load }: { load: () => Promise<string[]> }) {
    const query = useQuery({ queryKey: ['probe'], queryFn: load })
    return (
        <LoadingArea query={query}>
            {(items) => <p>{items.join(', ')}</p>}
        </LoadingArea>
    )
}

describe('로딩 영역', () => {
    afterEach(() => {
        vi.useRealTimers()
    })

    it('불러오기 성공 → 내용 표시', async () => {
        renderRoute('/', [
            { path: '/', element: <ListProbe load={async () => ['커피', '우유']} /> },
        ])

        expect(await screen.findByText('커피, 우유')).toBeInTheDocument()
    })

    it('0.3초 넘게 걸림 → 0.3초부터 스피너, 끝나면 내용', async () => {
        vi.useFakeTimers()
        const slowLoad = () => new Promise<string[]>((resolve) => setTimeout(() => resolve(['커피']), 1000))
        renderRoute('/', [{ path: '/', element: <ListProbe load={slowLoad} /> }])

        await act(() => vi.advanceTimersByTimeAsync(200))
        expect(screen.queryByRole('status', { name: '불러오는 중' })).not.toBeInTheDocument()

        await act(() => vi.advanceTimersByTimeAsync(200))
        expect(screen.getByRole('status', { name: '불러오는 중' })).toBeInTheDocument()

        await act(() => vi.advanceTimersByTimeAsync(1000))
        expect(screen.queryByRole('status', { name: '불러오는 중' })).not.toBeInTheDocument()
        expect(screen.getByText('커피')).toBeInTheDocument()
    })
})