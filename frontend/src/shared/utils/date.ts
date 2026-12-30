const DAY_STRING = ['일', '월', '화', '수', '목', '금', '토']

export const formatDate = (date: string): string => {
    const [y, m, d] = date.split('-').map((item:string): number => {
        return Number(item);
    })

    const currDayIndex: number = new Date(y, m - 1, d).getDay();

    return `${date} (${DAY_STRING[currDayIndex]})`
}

export const today = (): string => {
    const rawToday = new Date();
    const year = rawToday.getFullYear()
    const month = rawToday.getMonth() + 1
    const date = rawToday.getDate()

    return `${year}-${String(month).padStart(2, '0')}-${String(date).padStart(2, '0')}`
}