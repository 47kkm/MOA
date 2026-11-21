import { setupServer } from 'msw/node'
import { handlers } from './handlers'

// 테스트용 가짜 서버. 기본 응답(handlers) 위에 테스트마다 server.use(...)로 덮어쓴다
export const server = setupServer(...handlers)