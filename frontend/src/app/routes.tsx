import type {RouteObject} from "react-router";
import Placeholder from "./Placeholder.tsx";
import AppLayout from "./AppLayout.tsx";
import StoreGate from './StoreGate.tsx';

//  StoreGate가 매장을 확인하고 (0.3), 그 안에 AppLayout (0.4)
export const routes: RouteObject[] = [
    {
        element: <StoreGate />,
        children: [
            {
                element: <AppLayout />,
                children: [
                    { path: '/', element: <Placeholder title="대시보드" /> },
                    { path: '/sales', element: <Placeholder title="매출" /> },
                    { path: '/expenses', element: <Placeholder title="비용" /> },
                    { path: '/budget', element: <Placeholder title="예산" /> },
                    { path: '/reports', element: <Placeholder title="리포트" /> },
                    { path: '/start', element: <Placeholder title="매장 등록" /> },
                    { path: '/settings/store', element: <Placeholder title="매장 수정" /> },
                    { path: '/settings/categories', element: <Placeholder title="비용 분류" /> },
                ],
            }
        ]
    },
]