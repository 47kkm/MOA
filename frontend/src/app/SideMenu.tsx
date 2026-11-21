import {NavLink} from "react-router";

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

const makeMenuStructure = (target: MenuItem[]) => {
    return target.map((item) => {
        return <li key={item.to}><NavLink to={item.to}>{item.label}</NavLink></li>
    })
}

export default function SideMenu() {
    return (
        <nav>
            <ul>
                {makeMenuStructure(MAIN_MENU)}
                <li>
                    설정
                    <ul>
                        {makeMenuStructure(SETTING_MENU)}
                    </ul>
                </li>
            </ul>
        </nav>
    )
}