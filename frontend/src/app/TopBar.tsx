import {today, formatDate} from "../shared/format/date.ts";

export default function TopBar() {
    return (
        <header>
            <h1>모아</h1>
            <span>{formatDate(today())}</span>
        </header>
    )
}