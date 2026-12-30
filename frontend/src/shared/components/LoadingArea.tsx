import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useDelayed } from "../utils/useDelayed.ts";

interface LoadingAreaProps<T> {
    query: UseQueryResult<T>
    children: (data: T) => ReactNode
}

// 조회 영역 공통: 불러온 데이터를 children 함수에 넘겨 그린다 (04 프론트 0.6)
export default function LoadingArea<T>({ query, children }: LoadingAreaProps<T>) {
    const { data, isFetching, isLoadingError, isRefetching, refetch } = query;
    const showSpinner = useDelayed(isFetching, 300);

    if (isLoadingError && !isRefetching) {
        return (
            <div className="relative min-h-24">
                <p>불러오지 못했어요</p>
                <button type="button" onClick={() => refetch()}>다시 시도</button>
            </div>
        )
    }

    return (
        <div className="relative min-h-24">
            {data !== undefined && children(data)}
            {showSpinner && (
                <div role="status" aria-label="불러오는 중" className="absolute inset-0 flex items-center justify-center bg-white/60">
                    <div className="size-10 animate-spin rounded-full border-4 border-gray-400 border-t-transparent" />
                </div>
            )}
        </div>
    )
}