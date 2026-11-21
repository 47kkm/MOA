import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../test/renderRoute'

describe('메뉴', () => {
    it('매출을 누름 → 매출 화면', async () => {
        const user = userEvent.setup()
        renderRoute('/')

        await user.click(await screen.findByRole('link', { name: '매출' }))

        expect(await screen.findByRole('heading', { name: '매출' })).toBeInTheDocument()
    })

    it('/expenses → 비용 메뉴만 강조', async () => {
        renderRoute('/expenses')

        expect(await screen.findByRole('link', { name: '비용' })).toHaveAttribute('aria-current', 'page')
        expect(screen.getByRole('link', { name: '대시보드' })).not.toHaveAttribute('aria-current')
    })
})