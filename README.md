# All-in-One Daily Diary

건강 정보, 불릿 저널, 지출 관리를 단일 페이지에서 관리하는 반응형 다이어리.

## 기술 스택

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS, shadcn/ui
- **State:** Zustand (클라이언트), Tanstack Query (서버 상태)
- **Backend:** Next.js Server Actions, Supabase, Prisma
- **Deploy:** Vercel

## 폴더 구조

```
src/
├── app/                 # App Router (layout, page, 라우트)
├── components/
│   ├── ui/               # shadcn/ui 컴포넌트
│   ├── calendar/         # 주간 캘린더 헤더
│   ├── journal/          # 불릿 저널
│   ├── health/           # 식단·운동 기록
│   └── finance/          # 지출 내역
├── lib/                  # 유틸, DB 클라이언트 등
├── store/                # Zustand 스토어
├── types/                # 공통 타입
└── hooks/                # 공통 훅
```

## 실행

```bash
npm install
npm run dev
```
