import TopBar from "./TopBar.tsx";
import {Outlet} from "react-router";

export default function AppLayout() {
    return (
        <>
            <TopBar />
            <main>
                <Outlet />
            </main>
        </>
    )
}