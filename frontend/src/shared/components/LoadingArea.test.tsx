import { useQuery } from '@tanstack/react-query'
import { renderRoute } from '../../test/renderRoute'
import LoadingArea from './LoadingArea'
import { act, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'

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

    it('불러오기 실패 → 불러오지 못했어요, 다시 시도를 누르면 내용', async () => {
        const user = userEvent.setup()
        let calls = 0
        const failOnce = async () => {
            calls += 1
            if (calls === 1) throw new Error('첫 번째는 실패')
            return ['커피']
        }
        renderRoute('/', [{ path: '/', element: <ListProbe load={failOnce} /> }])

        expect(await screen.findByText('불러오지 못했어요')).toBeInTheDocument()

        await user.click(screen.getByRole('button', { name: '다시 시도' }))
        expect(await screen.findByText('커피')).toBeInTheDocument()
    })
})