import { type ReactNode, useRef, useState } from "react";
import { ToastContext } from "./toast.ts";

export default function ToastProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<{ id: number, message: string }[]>([])
    const nextId = useRef(0)

    const success = (message: string) => {
        const id = nextId.current++;
        setItems((prev) => [...prev, { id, message }])

        setTimeout(() => {
            setItems((prev) => prev.filter((item) => item.id !== id))
        }, 2000)
    }

    return (
        <ToastContext value={{ success }}>
            { children }
            <div aria-live="polite" className="fixed top-4 left-1/2 z-50 -translate-x-1/2 space-y-2">
                {items.map((item) => (
                    <p key={item.id} className="rounded bg-green-600 px-4 py-2 text-white">
                        {item.message}
                    </p>
                ))}
            </div>
        </ToastContext>
    )
}