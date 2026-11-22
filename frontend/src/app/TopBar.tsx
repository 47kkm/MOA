import {today, formatDate} from "../shared/format/date.ts";
import {useStores} from "../features/store";
import {Link} from "react-router";

export default function TopBar() {
    const { data } = useStores();
    const store = data?.[0];

    return (
        <header>
            <h1>모아</h1>
            { store && <Link to='/settings/store'>{ store.name }</Link> }
            <span>{formatDate(today())}</span>
        </header>
    )
}