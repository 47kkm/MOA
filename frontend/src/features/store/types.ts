type StoreType = 'CAFE' | 'RESTAURANT' | 'RETAIL' | 'OTHER'

export interface Store {
    id: number,
    name: string,
    type: StoreType,
    registeredAt: string,
}