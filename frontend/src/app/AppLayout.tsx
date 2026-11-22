import TopBar from "./TopBar.tsx";
import {Outlet} from "react-router";
import SideMenu from "./SideMenu.tsx";
import BlockingSpinner from "../shared/ui/BlockingSpinner.tsx";
import ToastProvider from "../shared/ui/ToastProvider.tsx";

export default function AppLayout() {
    return (
        <ToastProvider>
            <TopBar />
            <div>
                <SideMenu />
                <main>
                    <Outlet />
                </main>
            </div>
            <BlockingSpinner />
        </ToastProvider>
    )
}