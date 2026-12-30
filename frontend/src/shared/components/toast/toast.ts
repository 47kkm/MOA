import { createContext, useContext } from "react";

interface Toast {
    success: (message: string) => void,
    error: (message: string) => void,
}

export const ToastContext = createContext<Toast | null>(null);

export const useToast = () => {
    const toast = useContext(ToastContext);

    if (toast === null) {
        throw new Error('useToast는 ToastProvider 안에서만 쓴다');
    }

    return toast;
}