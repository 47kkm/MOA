import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'

interface LoadingAreaProps<T> {
    query: UseQueryResult<T>
    children: (data: T) => ReactNode
}

// 조회 영역 공통: 불러온 데이터를 children 함수에 넘겨 그린다 (04 프론트 0.6)
export default function LoadingArea<T>({ query, children }: LoadingAreaProps<T>) {
    return (
        <div>
            {query.data !== undefined && children(query.data)}
        </div>
    )
}