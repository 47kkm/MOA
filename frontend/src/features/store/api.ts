import {request} from "../../shared/api/client.ts";
import type {Store} from "./types.ts";

export const getStores = (): Promise<Store[]> => {
    return request<Store[]>('GET', '/api/stores');
}