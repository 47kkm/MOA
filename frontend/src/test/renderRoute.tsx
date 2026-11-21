import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from '../app/routes'

// 주소 하나를 열어 앱을 그린다 (브라우저 주소창 대신 메모리 안의 주소)
export function renderRoute(path: string) {
    // 테스트마다 새로 → 앞 테스트에서 불러온 데이터가 남지 않는다
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
    })
    const router = createMemoryRouter(routes, { initialEntries: [path] })

    render(
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
        </QueryClientProvider>,
    )
    return { router }
}