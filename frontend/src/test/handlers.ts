import { http, HttpResponse } from 'msw'
import type { Store } from '../features/store'

// 테스트 기본 응답: 매장 1개. 다른 상황은 테스트 안에서 server.use(...)로 덮어쓴다
export const STORE: Store = { id: 1, name: 'MOA 카페', type: 'CAFE', registeredAt: '2026-10-19' }

export const handlers = [
    http.get('/api/stores', () => HttpResponse.json([STORE])),
]