import { useIsMutating } from "@tanstack/react-query";
import { useDelayed } from "../utils/useDelayed.ts";

export default function BlockingSpinner() {
    const saving = useIsMutating() > 0;
    const showSpinner = useDelayed(saving, 300);

    if (!saving) return null;

    return (
        <div className="fixed inset-0 z-50">
            {showSpinner && (
                <div role="status" aria-label="저장 중" className="flex size-full items-center justify-center bg-black/30">
                    <div className="size-10 animate-spin rounded-full border-4 border-white border-t-transparent" />
                </div>
            )}
        </div>
    )
}