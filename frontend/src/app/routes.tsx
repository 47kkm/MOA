import type { RouteObject } from 'react-router'
import Placeholder from './Placeholder'

// 04 프론트 0.3 주소 표
export const routes: RouteObject[] = [
    { path: '/', element: <Placeholder title="대시보드" /> },
    { path: '/sales', element: <Placeholder title="매출" /> },
    { path: '/expenses', element: <Placeholder title="비용" /> },
    { path: '/budget', element: <Placeholder title="예산" /> },
    { path: '/reports', element: <Placeholder title="리포트" /> },
    { path: '/start', element: <Placeholder title="매장 등록" /> },
    { path: '/settings/store', element: <Placeholder title="매장 수정" /> },
    { path: '/settings/categories', element: <Placeholder title="비용 분류" /> },
]
