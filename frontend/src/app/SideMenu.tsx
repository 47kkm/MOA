import {NavLink} from "react-router";
import {useStores} from "../features/store";

interface MenuItem {
    to: string;
    label: string;
}

const MAIN_MENU: MenuItem[] = [
    { to: '/', label: '대시보드' },
    { to: '/sales', label: '매출' },
    { to: '/expenses', label: '비용' },
    { to: '/budget', label: '예산' },
    { to: '/reports', label: '리포트' },
]

const SETTING_MENU: MenuItem[] = [
    { to: '/settings/store', label: '매장' },
    { to: '/settings/categories', label: '비용 분류' },
]

const makeMenuStructure = (target: MenuItem[], hasStore: boolean) => {
    return target.map((item) => {
        return (
            <li key={ item.to }>
                {
                    hasStore ? <NavLink to={ item.to }>{ item.label }</NavLink>
                    : <span aria-disabled="true">{ item.label }</span>
                }
            </li>
        )
    })
}

export default function SideMenu() {
    const { data } = useStores();
    const hasStore = (data?.length ?? 0) > 0;
    return (
        <nav>
            <ul>
                {makeMenuStructure(MAIN_MENU, hasStore)}
                <li>
                    설정
                    <ul>
                        {makeMenuStructure(SETTING_MENU, hasStore)}
                    </ul>
                </li>
            </ul>
        </nav>
    )
}