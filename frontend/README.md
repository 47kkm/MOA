# MOA 프론트엔드

React + Vite + TypeScript + Tailwind. 설계는 `docs/04_design_frontend.md`.

## 실행

```bash
npm install
npm run dev      # http://localhost:5173. /api는 백엔드(localhost:8080)로 넘김
```

## 확인

```bash
npx vitest run   # 테스트 (npm test는 감시 모드)
npm run lint     # ESLint (모듈 경계 규칙 포함)
npx tsc -b       # 타입 검사
```