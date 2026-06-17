# My Car Type

인스타그램 스토리 공유를 목표로 만든 자동차 취향 테스트 MVP입니다.

## 로컬 실행

```bash
npm.cmd install
npm.cmd run dev
```

PowerShell에서 `npm` 실행 정책 오류가 나면 `npm.cmd`를 사용하세요.

## 배포

Next.js 기본 빌드로 Railway 배포를 준비합니다. 현재 MVP는 결과 계산과 진행 상태 저장을 브라우저 안에서 처리하므로 별도 DB가 필요하지 않습니다.

배포 전 확인:

```bash
npm.cmd run build
npm.cmd run typecheck
npm.cmd run start
```

Railway에서는 `railway.json`의 `npm run build` / `npm run start` 설정을 사용합니다.

GitHub에 푸시하면 Railway가 연결된 저장소를 기준으로 자동 배포합니다.

## 푸시 전 체크리스트

- 디자인 규칙: `docs/design-rules.md`
- 핵심 화면: 시작, 질문, 결과, 스토리 카드
- 검증 명령: `npm.cmd run build`, `npm.cmd run typecheck`
- DB: 현재 버전에서는 필요 없음

추천 커밋 메시지:

```bash
git status
git add README.md docs package.json src
git commit -m "Polish My Car Type mobile experience"
git push origin main
```

푸시 후 Railway에서 새 배포가 시작되면 배포 로그의 build/start 명령과 공개 URL 접속을 확인합니다.
