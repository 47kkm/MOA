import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../test/renderRoute'

describe('주소', () => {
    it.each([
        ['/', '대시보드'],
        ['/sales', '매출'],
        ['/expenses', '비용'],
        ['/budget', '예산'],
        ['/reports', '리포트'],
        ['/start', '매장 등록'],
        ['/settings/store', '매장 수정'],
        ['/settings/categories', '비용 분류'],
    ])('%s → %s 화면', async (path, title) => {
        renderRoute(path)

        expect(await screen.findByRole('heading', { name: title })).toBeInTheDocument()
    })
})