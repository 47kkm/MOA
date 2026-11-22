import {useIsMutating} from "@tanstack/react-query";

export default function BlockingSpinner() {
    const mutatingCount = useIsMutating();

    if (mutatingCount === 0) return null;

    return (
        <div role="status" aria-label="저장 중" className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
            <div className="size-10 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
        </div>
    )
}