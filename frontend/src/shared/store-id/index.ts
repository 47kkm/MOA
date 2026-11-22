import {createContext, useContext} from "react";

// 지금 매장 id. StoreGate가 넣고 화면은 꺼내기만 한다 (04 프론트 F0-8)
export const StoreIdContext = createContext<number | null>(null);

export const useStoreId = () => {
    const storeId = useContext(StoreIdContext);

    if (storeId === null) {
        throw new Error('useStoreId는 매장이 있을 때 StoreGate 안에서만 쓴다');
    }

    return storeId;
}