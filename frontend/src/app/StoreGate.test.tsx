import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../test/renderRoute'
import { server } from '../test/server'
import { useStoreId } from '../shared/store-id'
import StoreGate from './StoreGate'
import userEvent from '@testing-library/user-event'
import { useStores } from '../features/store'

// 테스트 전용 화면: useStoreId()로 받은 값을 그대로 보여 준다
function StoreIdProbe() {
    return <p>매장 id {useStoreId()}</p>
}

// 테스트 전용 화면: 매장 목록을 다시 불러오는 버튼과 그 결과를 보여 준다
function RefetchProbe() {
    const { isError, refetch } = useStores()
    return (
        <>
            <button type="button" onClick={() => refetch()}>다시 불러오기</button>
            {isError && <p>다시 불러오기 실패</p>}
        </>
    )
}

describe('매장 확인', () => {
    it('매장 0개 → 어느 주소든 /start', async () => {
        server.use(http.get('/api/stores', () => HttpResponse.json([])))
        const { router } = renderRoute('/sales')

        expect(await screen.findByRole('heading', { name: '매장 등록' })).toBeInTheDocument()
        expect(router.state.location.pathname).toBe('/start')
    })

    it('매장 있음 → /start로 오면 /settings/store', async () => {
        const { router } = renderRoute('/start')

        expect(await screen.findByRole('heading', { name: '매장 수정' })).toBeInTheDocument()
        expect(router.state.location.pathname).toBe('/settings/store')
    })

    it('매장 있음 → 화면이 useStoreId()로 매장 id를 받음', async () => {
        renderRoute('/', [
            { element: <StoreGate />, children: [{ path: '/', element: <StoreIdProbe /> }] },
        ])

        expect(await screen.findByText('매장 id 1')).toBeInTheDocument()
    })

    it('매장 불러오기 실패 → 불러오지 못했어요 표시', async () => {
        server.use(http.get('/api/stores', () => new HttpResponse(null, { status: 500 })))
        renderRoute('/')

        expect(await screen.findByText('불러오지 못했어요')).toBeInTheDocument()
    })

    it('매장 있음 → 다시 불러오기에 실패해도 화면 유지', async () => {
        const user = userEvent.setup()
        renderRoute('/', [
            { element: <StoreGate />, children: [{ path: '/', element: <RefetchProbe /> }] },
        ])
        const button = await screen.findByRole('button', { name: '다시 불러오기' })

        server.use(http.get('/api/stores', () => new HttpResponse(null, { status: 500 })))
        await user.click(button)

        expect(await screen.findByText('다시 불러오기 실패')).toBeInTheDocument()
    })

    it('매장 불러오기 실패 → 다시 시도를 누르면 화면', async () => {
        const user = userEvent.setup()
        server.use(http.get('/api/stores', () => new HttpResponse(null, { status: 500 }), { once: true }))
        renderRoute('/', [
            { element: <StoreGate />, children: [{ path: '/', element: <StoreIdProbe /> }] },
        ])

        await user.click(await screen.findByRole('button', { name: '다시 시도' }))

        expect(await screen.findByText('매장 id 1')).toBeInTheDocument()
    })
})