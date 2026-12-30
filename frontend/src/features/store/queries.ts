import { useQuery } from '@tanstack/react-query'
import { getStores } from './api'

export const useStores = () => useQuery({ queryKey: ['stores'], queryFn: getStores })