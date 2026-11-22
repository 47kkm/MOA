import { useQuery } from '@tanstack/react-query'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../../test/renderRoute'
import LoadingArea from './LoadingArea'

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
    it('불러오기 성공 → 내용 표시', async () => {
        renderRoute('/', [
            { path: '/', element: <ListProbe load={async () => ['커피', '우유']} /> },
        ])

        expect(await screen.findByText('커피, 우유')).toBeInTheDocument()
    })
})