import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../test/renderRoute'

describe('레이아웃', () => {
    it('상단 바 → 서비스명 "모아"', async () => {
        renderRoute('/sales')

        const banner = await screen.findByRole('banner')
        expect(banner).toHaveTextContent('모아')
    })
})