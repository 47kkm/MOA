import {Navigate, Outlet, useLocation} from "react-router";
import {useStores} from "../features/store";
import {StoreIdContext} from "../shared/store-id";

export default function StoreGate() {
    const { data, isPending, isLoadingError } = useStores();
    const { pathname } = useLocation()

    if (isPending) return null;

    if (isLoadingError) {
        return (
            <p>불러오지 못했어요</p>
        )
    }

    if (data.length === 0 && pathname !== '/start') {
        return (
            <Navigate to='/start' replace />
        )
    }

    if (data.length > 0 && pathname === '/start') {
        return (
            <Navigate to='/settings/store' replace />
        )
    }

    return (
        <StoreIdContext value={data[0]?.id ?? null}>
            <Outlet />
        </StoreIdContext>
    )
}