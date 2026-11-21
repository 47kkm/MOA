const DAY_STRING = ['일', '월', '화', '수', '목', '금', '토']

export const formatDate = (date: string): string => {
    const [y, m, d] = date.split('-').map((item:string): number => {
        return Number(item);
    })

    const currDayIndex: number = new Date(y, m - 1, d).getDay();

    return `${date} (${DAY_STRING[currDayIndex]})`
}