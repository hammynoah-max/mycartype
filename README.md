# My Car Type

인스타그램 스토리 공유를 목표로 만든 자동차 취향 테스트 MVP입니다.

## 로컬 실행

```bash
npm.cmd install
npm.cmd run dev
```

PowerShell에서 `npm` 실행 정책 오류가 나면 `npm.cmd`를 사용하세요.

## 배포

Next.js 기본 빌드로 Railway 배포를 준비합니다. Railway에서는 GitHub 저장소를 연결한 뒤 기본 Nixpacks 설정으로 배포하면 됩니다.

```bash
npm.cmd run build
npm.cmd run start
```

Railway에서는 `railway.json`의 `npm run build` / `npm run start` 설정을 사용합니다.
