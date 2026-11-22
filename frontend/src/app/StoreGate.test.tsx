import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../test/renderRoute'
import { server } from '../test/server'
import { useStoreId } from '../shared/store-id'
import StoreGate from './StoreGate'

// 테스트 전용 화면: useStoreId()로 받은 값을 그대로 보여 준다
function StoreIdProbe() {
    return <p>매장 id {useStoreId()}</p>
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
})