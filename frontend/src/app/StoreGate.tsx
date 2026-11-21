import {Navigate, Outlet, useLocation} from "react-router";
import {useStores} from "../features/store";

export default function StoreGate() {
    const { data, isPending, isError } = useStores();
    const { pathname } = useLocation()

    if (isPending || isError) return null

    if (data.length <= 0 && pathname !== '/start') {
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
        <Outlet />
    )
}