import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../test/renderRoute'
import { server } from '../test/server'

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
})