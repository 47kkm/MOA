import { useEffect, useState } from 'react'

// active가 delayMs 동안 계속 true일 때만 true. 그 전에 끝나면 끝까지 false (03 0.5)
export const useDelayed = (active: boolean, delayMs: number) => {
    const [passed, setPassed] = useState(false)

    useEffect(() => {
        if (!active) return

        const timer = setTimeout(() => setPassed(true), delayMs)
        return () => {
            clearTimeout(timer)
            setPassed(false)
        }
    }, [active, delayMs])

    return active && passed
}