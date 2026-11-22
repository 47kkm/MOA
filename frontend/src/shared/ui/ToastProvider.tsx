import { type ReactNode, useRef, useState } from "react";
import { ToastContext } from "./toast.ts";

type ToastKind = 'success' | 'error';

export default function ToastProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<{ id: number, kind: ToastKind, message: string }[]>([])
    const nextId = useRef(0)

    const show = (kind: ToastKind, message: string) => {
        const id = nextId.current++;

        setItems((prev) => [...prev, { id, kind, message }])

        setTimeout(() => {
            setItems((prev) => prev.filter((item) => item.id !== id))
        }, 2000)
    }

    const success = (message: string) => show('success', message);
    const error = (message: string) => show('error', message);

    return (
        <ToastContext value={{ success, error }}>
            { children }
            <div aria-live="polite" className="fixed top-4 left-1/2 z-50 -translate-x-1/2 space-y-2">
                {items.map((item) => (
                    <p key={ item.id } role={ item.kind === 'error' ? 'alert' : undefined} className={`rounded px-4 py-2 text-white ${item.kind === 'error' ? 'bg-red-600' : 'bg-green-600'}`}>
                        { item.message }
                    </p>
                ))}
            </div>
        </ToastContext>
    )
}