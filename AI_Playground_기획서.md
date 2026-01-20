# AI Playground 서비스 기획서

> **문서 버전**: v1.0  
> **작성일**: 2026-01-19  
> **상태**: MVP 기획 완료

---

## 목차

1. [서비스 개요](#1-서비스-개요)
2. [핵심 기능 정의](#2-핵심-기능-정의)
3. [사용자 플로우](#3-사용자-플로우)
4. [화면 구성 (IA)](#4-화면-구성-ia)
5. [기술 스택](#5-기술-스택)
6. [수익 모델](#6-수익-모델)
7. [MVP 범위 & 로드맵](#7-mvp-범위--로드맵)
8. [테스트 계획](#8-테스트-계획)

---

## 1. 서비스 개요

### 1.1 비전
AI Playground는 개발자와 크리에이터가 **자연어로 AI 작업을 요청하고, 즉시 실행 가능한 결과물을 얻는** 올인원 AI 워크스페이스입니다.

### 1.2 핵심 가치 제안
- **신뢰성**: 오래 걸려도 오류 없이 완성도 높은 결과물 제공 (Fire-and-forget)
- **연결성**: GitHub, Notion, Google Drive 등 기존 도구와 원클릭 연동
- **활용성**: 결과물을 바로 배포/내보내기

### 1.3 타겟 사용자
| 세그먼트 | 특성 | 주요 니즈 |
|----------|------|----------|
| 개인 개발자 | 사이드 프로젝트, 학습 | 빠른 프로토타이핑, 코드 생성 |
| 스타트업 팀 | 리소스 제한, 속도 중시 | 자동화, 반복 작업 제거 |
| 콘텐츠 크리에이터 | 비개발자, 도구 활용 | 쉬운 인터페이스, 템플릿 |

### 1.4 경쟁 포지셔닝
```
                    복잡도 높음
                        ▲
                        │
        [Zapier]        │        [n8n]
                        │
   ◄────────────────────┼────────────────────►
   범용                 │               개발자 특화
                        │
        [AI Playground] │        [Replit Agent]
              ★         │
                        │
                    복잡도 낮음
```

**차별점**: 개발자 특화 + 낮은 진입장벽 + 데이터 소스 연결

---

## 2. 핵심 기능 정의

### 2.1 기능 매트릭스

| 기능 | 설명 | MVP | 우선순위 |
|------|------|:---:|:--------:|
| **자연어 작업 요청** | 프롬프트로 AI 작업 실행 | ✅ | P0 |
| **실시간 로그 스트림** | 작업 진행 상황 실시간 확인 | ✅ | P1 |
| **데이터 소스 연결** | OAuth로 외부 서비스 연동 | ✅ | P0 |
| **결과 내보내기** | 다운로드, GitHub Push | ✅ | P0 |
| **템플릿 갤러리** | 사전 정의된 작업 템플릿 | ✅ | P1 |
| **작업 히스토리** | 과거 작업 조회/재실행 | ✅ | P1 |
| **팀 협업** | 공유, 권한 관리 | ❌ | P2 |
| **스케줄링** | 반복 작업 예약 | ❌ | P2 |
| **커스텀 에이전트** | 사용자 정의 워크플로우 | ❌ | P3 |

### 2.2 핵심 기능 상세

#### 2.2.1 자연어 작업 요청
- 채팅형 인터페이스
- 컨텍스트 유지 (멀티턴 대화)
- `@mention`으로 데이터 소스 참조

#### 2.2.2 데이터 소스 연결
| 소스 | MVP | 연동 방식 |
|------|:---:|----------|
| GitHub | ✅ | OAuth 2.0 |
| Google Drive | ✅ | OAuth 2.0 |
| Notion | ✅ | OAuth 2.0 |
| Slack | ✅ | OAuth 2.0 |

#### 2.2.3 결과 내보내기
- 클립보드 복사
- ZIP 다운로드
- GitHub Repository Push
- (Post-MVP) Vercel/Netlify 배포

---

## 3. 사용자 플로우

### 3.1 Flow 1: 첫 방문 사용자 (First-time User)

**목표:** 신규 방문자가 가입 후 5분 이내에 첫 번째 작업을 성공적으로 실행하여 서비스의 가치를 경험하게 함 (Aha Moment).

#### 단계별 흐름

1. **랜딩 페이지 진입**
   - 화면/액션: 영웅(Hero) 섹션과 "무료로 시작하기" 버튼
   - 사용자 행동: "무료로 시작하기" 클릭

2. **간편 회원가입**
   - 화면/액션: 이메일 또는 소셜 로그인(Google, GitHub)
   - 사용자 행동: Google 계정으로 계속하기

3. **온보딩 튜토리얼**
   - 화면/액션: 3단계 퀵 투어 (데이터 연결 → 작업 요청 → 결과 확인)
   - 사용자 행동: 튜토리얼 시작 또는 건너뛰기

4. **첫 작업 템플릿 선택**
   - 화면/액션: 즉시 실행 가능한 템플릿 카드 제시
   - 사용자 행동: "뉴스 요약하기" 템플릿 클릭

5. **작업 실행 및 결과 확인 (Aha Moment)**
   - 화면/액션: 미리 채워진 프롬프트 → "실행" → 실시간 로그
   - 사용자 행동: 결과물 생성 과정 확인

```
[랜딩 페이지] → [소셜 로그인] → [온보딩 모달] → [추천 템플릿 선택] → [결과 확인 (Aha!)]
```

#### 예외 처리
- 가입 실패: 명확한 에러 메시지 + 로그인 화면 리다이렉트
- 이탈 감지: 1분 이상 대기 시 "도움이 필요하신가요?" 챗봇 활성화

#### 성공 기준
- 가입 → 첫 작업 완료: 5분 미만
- 첫 결과물에 "좋아요" 또는 "복사하기" 액션 수행

---

### 3.2 Flow 2: 데이터 소스 연결

**목표:** 사용자가 외부 서비스를 안전하게 연결하여 AI가 접근할 수 있는 권한 부여

#### 단계별 흐름

1. **통합 설정 메뉴 진입**
   - 사이드바 "데이터 소스" 클릭 → 연결 가능 서비스 목록

2. **권한 안내 및 OAuth 인증**
   - 수집 정보 설명 → "GitHub로 인증하기" 클릭

3. **권한 승인 완료**
   - GitHub에서 `Authorize App` → 원래 화면 복귀

4. **연결 확인 및 인덱싱**
   - 상태 "연결됨" 변경 → 초기 데이터 동기화

5. **작업 내 활용**
   - 데이터 소스 드롭다운에 "GitHub" 활성화

```
[설정/연결 메뉴] → [서비스 선택] → [OAuth 팝업] → [권한 승인] → [동기화/인덱싱] → [연결 완료]
```

#### 예외 처리
- 토큰 만료/거부: "인증이 취소되었습니다" 메시지
- 연결 시간 초과: "응답 지연" 안내

#### 성공 기준
- OAuth 완료 후 유효한 토큰 획득
- 샘플 데이터 1건 이상 인덱싱 성공

---

### 3.3 Flow 3: 작업 등록 및 실행

**목표:** 자연어로 요구사항을 입력하고, 필요한 자원을 설정하여 AI 작업 요청

#### 단계별 흐름

1. **새 작업 생성**
   - "새 작업" 버튼 → 채팅형 입력 인터페이스
   - 입력: "지난달 마케팅 보고서를 기반으로 이번 달 전략 요약해줘"

2. **데이터 소스 및 옵션 선택**
   - `@` 키로 데이터 소스 선택
   - 품질 수준, 알림 설정 토글

3. **작업 제출**
   - "작업 실행" 클릭 → 작업 카드 '진행 중' 전환

4. **진행 상황 모니터링**
   - 로그 스트림: "문서 분석 중...", "요약 생성 중..."

5. **완료 및 검토**
   - 알림 수신 → 결과물 확인 → 별점 평가

```
[프롬프트 입력] + [소스/옵션 선택] → [제출] → [처리 중 (로그)] → [완료 알림] → [결과 뷰어]
```

#### 예외 처리
- 불명확한 요청: "어떤 기간의 데이터를 참고할까요?" 되묻기
- 소스 접근 불가: "데이터 소스 재연결 필요" 경고

#### 성공 기준
- 입력 → 실행 시작: 클릭 3회 이하
- 결과물 긍정적 피드백

---

### 3.4 Flow 4: 병렬 작업 관리

**목표:** 여러 작업을 동시에 실행하고 효율적으로 관리

#### 단계별 흐름

1. **다중 작업 등록**: Flow 3 반복 또는 CSV 일괄 등록
2. **대시보드 모니터링**: 칸반 보드(대기/진행/완료/실패)
3. **개별 상태 확인**: 작업 클릭 → 상세 로그 패널
4. **완료 작업 처리**: '완료' 탭 이동, 아카이브
5. **재실행 및 수정**: "설정 복사하여 재실행"

```
[작업 A] --(진행 중)--> [       ]
[작업 B] --(대기 중)--> [대시보드] → [상세 로그 확인] → [재실행/삭제]
[작업 C] --(완료)-----> [       ]
```

#### 예외 처리
- 리소스 한도 초과: "대기열에 등록됨" 안내
- 일괄 실패: "일괄 재시도" 버튼 제공

#### 성공 기준
- 3개+ 동시 관리 시 UI 혼란 없음
- 실패 작업 2클릭 이내 재시도

---

### 3.5 Flow 5: 결과물 활용

**목표:** AI 산출물을 실제 업무 환경으로 내보내거나 배포

#### 단계별 흐름

1. **결과물 뷰어 진입**: 코드 블록, 마크다운 뷰어, 이미지 프리뷰
2. **내보내기 옵션 선택**: Download ZIP, Push to GitHub, Deploy to Vercel
3. **저장소 설정 및 커밋**: 저장소 선택, 브랜치, 커밋 메시지
4. **배포/전송 완료 확인**: 성공 토스트 + 커밋 링크
5. **팀 공유**: 공유 링크 생성, 팀원 초대

```
[결과물 확인] → [Export 버튼] → [대상 선택] → [설정 입력] → [전송 완료] → [외부 링크 이동]
```

#### 예외 처리
- 충돌 발생: "강제 푸시" 또는 "새 브랜치 생성" 옵션
- 배포 실패: 빌드 로그 표시 + "로그 분석" 버튼

#### 성공 기준
- 에러 없이 외부 플랫폼에 자산 생성
- 다운로드 파일 즉시 사용 가능한 구조

---

## 4. 화면 구성 (IA)

### 4.1 Information Architecture

```
AI Playground
├── 🏠 Landing Page (비로그인)
│   ├── Hero Section
│   ├── Features
│   ├── Pricing
│   └── CTA → Sign Up
│
├── 📊 Dashboard (로그인 후 메인)
│   ├── Quick Actions
│   ├── Recent Tasks
│   └── Usage Stats
│
├── ➕ New Task
│   ├── Prompt Input
│   ├── Data Source Selector (@mention)
│   ├── Options (Quality, Notifications)
│   └── Submit Button
│
├── 📋 My Tasks
│   ├── Filter/Sort Controls
│   ├── Task List (Kanban/List View)
│   └── Task Detail Panel
│       ├── Log Stream
│       ├── Result Viewer
│       └── Export Actions
│
├── 🔗 Integrations
│   ├── Connected Services
│   ├── Available Services
│   └── Connection Settings
│
├── 📚 Templates
│   ├── Category Filter
│   ├── Template Cards
│   └── Template Detail → Use Template
│
├── ⚙️ Settings
│   ├── Profile
│   ├── Notifications
│   ├── API Keys
│   └── Billing
│
└── 💬 Help / Support
    ├── Documentation
    ├── FAQ
    └── Contact
```

### 4.2 주요 화면 와이어프레임

#### Dashboard
```
┌─────────────────────────────────────────────────────────┐
│ [Logo]                              [?] [🔔] [Avatar ▼] │
├──────────┬──────────────────────────────────────────────┤
│          │  Welcome back, User!                         │
│ Dashboard│  ┌─────────────┐ ┌─────────────┐            │
│ New Task │  │ + New Task  │ │ 📊 3 Running│            │
│ My Tasks │  └─────────────┘ └─────────────┘            │
│ Templates│                                              │
│ ──────── │  Recent Tasks                               │
│ Settings │  ┌────────────────────────────────────┐     │
│ Integrat │  │ Task 1 ████████░░ 80%    [View]   │     │
│          │  │ Task 2 ██████████ Done   [View]   │     │
│          │  │ Task 3 ░░░░░░░░░░ Queue  [Cancel] │     │
│          │  └────────────────────────────────────┘     │
└──────────┴──────────────────────────────────────────────┘
```

#### New Task
```
┌─────────────────────────────────────────────────────────┐
│ New Task                                                │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ What would you like me to do?                   │   │
│  │                                                 │   │
│  │ Type your request... Use @mention for sources  │   │
│  │                                                 │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  Data Sources: [@GitHub ▼] [+ Add]                     │
│                                                         │
│  Options:                                               │
│  Quality: [Fast ○] [Balanced ●] [Precise ○]            │
│  Notify:  [✓ Email] [□ Slack]                          │
│                                                         │
│                              [Cancel] [▶ Run Task]     │
└─────────────────────────────────────────────────────────┘
```

---

## 5. 기술 스택

### 5.1 Frontend

| 레이어 | 기술 | 선택 이유 |
|--------|------|----------|
| Framework | Next.js 14 (App Router) | SSR, 파일 기반 라우팅, 서버 컴포넌트 |
| Language | TypeScript | 타입 안정성 |
| Styling | Tailwind CSS + shadcn/ui | 빠른 개발, 일관된 디자인 |
| State | Zustand + TanStack Query | 심플한 전역 상태 + 서버 상태 |
| Forms | React Hook Form + Zod | 폼 관리 + 스키마 검증 |

### 5.2 Backend

| 레이어 | 기술 | 선택 이유 |
|--------|------|----------|
| Runtime | Node.js 20 LTS | 생태계, 프론트엔드 통합 |
| Framework | Hono | 경량, 빠른 라우팅 |
| Database | PostgreSQL + Drizzle ORM | 관계형, 타입 안정성 |
| Cache | Redis | 세션, 작업 큐 |
| Queue | BullMQ | Redis 기반 작업 큐 |

### 5.3 AI & External

| 용도 | 기술 |
|------|------|
| LLM | OpenAI GPT-4 / Claude |
| Embedding | OpenAI Ada |
| Vector DB | Pinecone / Supabase pgvector |
| OAuth | GitHub, Google, Notion, Slack |

### 5.4 Infrastructure

| 용도 | 기술 |
|------|------|
| Hosting | Vercel (Frontend), Railway/Fly.io (Backend) |
| Database | Supabase / Neon |
| Storage | Cloudflare R2 |
| CDN | Cloudflare |
| Monitoring | Sentry, Datadog |

### 5.5 개발 도구

| 용도 | 기술 |
|------|------|
| Monorepo | Turborepo |
| Package Manager | pnpm |
| Linting | ESLint + Prettier |
| Testing | Vitest, Playwright |
| CI/CD | GitHub Actions |

---

## 6. 수익 모델

### 6.1 Pricing Tiers

| Tier | 가격 | 타겟 | 주요 기능 |
|------|------|------|----------|
| **Free** | $0/월 | 개인 체험 | 월 50 작업, 2 데이터 소스, 커뮤니티 지원 |
| **Pro** | $19/월 | 개인 개발자 | 월 500 작업, 무제한 데이터 소스, 이메일 지원 |
| **Team** | $49/월/seat | 스타트업 | 무제한 작업, 무제한 소스, 팀 협업, 우선 지원 |
| **Enterprise** | Custom | 대기업 | SLA, SSO, 감사 로그, 전담 매니저 |

### 6.2 수익 구조

```
Revenue Mix (Target Year 1)
├── Subscription Revenue (80%)
│   ├── Pro: 60%
│   └── Team: 40%
│
├── Usage-based Add-ons (15%)
│   ├── 추가 작업 패키지
│   └── 프리미엄 모델 접근
│
└── Enterprise Contracts (5%)
```

### 6.3 핵심 지표

| 지표 | 목표 (Y1) |
|------|----------|
| MRR | $50K |
| Free → Paid 전환율 | 5% |
| Monthly Churn | < 5% |
| LTV:CAC | > 3:1 |

---

## 7. MVP 범위 & 로드맵

### 7.1 MVP 정의 원칙

MVP는 **"사용자가 AI 작업을 요청하고 결과를 받아 활용한다"**는 핵심 가치를 검증하기 위한 최소 기능 집합입니다.

#### MVP 포함 기준
- ✅ 핵심 Aha Moment 달성에 필수적
- ✅ 사용자 유지(Retention)에 직접적 영향
- ✅ 수익화 검증에 필요

#### MVP 제외 기준
- ❌ Nice-to-have 기능
- ❌ 운영 효율화 (관리자 도구)
- ❌ 확장성 기능 (Enterprise)

### 7.2 MVP 기능 범위

#### Core (Must-Have)

| 기능 | 설명 | 우선순위 |
|------|------|----------|
| **사용자 인증** | 소셜 로그인 (Google, GitHub) | P0 |
| **작업 요청** | 자연어 프롬프트 입력 + 실행 | P0 |
| **결과 뷰어** | 코드/텍스트 결과 렌더링 | P0 |
| **데이터 소스 연결** | GitHub, Google Drive, Notion, Slack OAuth | P0 |
| **결과 내보내기** | 클립보드 복사 + ZIP 다운로드 | P0 |

#### Important (Should-Have)

| 기능 | 설명 | 우선순위 |
|------|------|----------|
| **작업 히스토리** | 최근 10개 작업 목록 | P1 |
| **템플릿 제공** | 5개 프리셋 템플릿 | P1 |
| **진행 상태 표시** | 실시간 로그 스트림 | P1 |
| **이메일 알림** | 작업 완료 시 알림 | P1 |

#### Deferred (Post-MVP)

| 기능 | 이유 |
|------|------|
| Vercel/Netlify 배포 | 복잡도 높음 |
| 팀 협업 기능 | Enterprise 단계 |
| 스케줄링 (Cron) | 고급 사용자 기능 |
| 커스텀 에이전트 | 플랫폼 안정화 후 |
| 추가 데이터 소스 (Jira, Linear) | MVP 안정화 후 확장 |

### 7.3 로드맵

#### Phase 1: Foundation (4주)
**목표**: 기술 기반 구축 + 핵심 인프라

| Week | 마일스톤 | 산출물 |
|------|----------|--------|
| 1-2 | 프로젝트 셋업 | 모노레포, CI/CD, 인증 시스템 |
| 3-4 | 작업 엔진 코어 | 작업 큐, AI 연동, 기본 실행 |

**Exit Criteria**: 로컬 환경에서 프롬프트 → 결과 흐름 동작

#### Phase 2: MVP (6주)
**목표**: 핵심 사용자 플로우 완성

| Week | 마일스톤 | 산출물 |
|------|----------|--------|
| 5-6 | 사용자 플로우 | 가입 → 온보딩 → 첫 작업 |
| 7-8 | 데이터 소스 | GitHub, Google Drive, Notion, Slack 연결 + 인덱싱 |
| 9-10 | 결과 활용 | 뷰어 + 다운로드 + 복사 |

**Exit Criteria**: 10명 베타 테스터 대상 핵심 플로우 완주

#### Phase 3: Beta (4주)
**목표**: 안정화 + 피드백 반영

| Week | 마일스톤 | 산출물 |
|------|----------|--------|
| 11-12 | 버그 수정 & 최적화 | 성능 튜닝, 에러 핸들링 |
| 13-14 | 피드백 반영 | UX 개선, 템플릿 추가 |

**Exit Criteria**: NPS 30+ 달성, Critical 버그 0

#### Phase 4: Launch (2주)
**목표**: 퍼블릭 런칭 준비

| Week | 마일스톤 | 산출물 |
|------|----------|--------|
| 15 | 런칭 준비 | 랜딩 페이지, 문서, 마케팅 |
| 16 | GA 출시 | 프로덕션 배포, 모니터링 |

**Exit Criteria**: Product Hunt 런칭, DAU 100+

#### Phase 5: Growth (지속)
**목표**: 기능 확장 + 수익화

| Quarter | 주요 목표 |
|---------|----------|
| Q1 Post-Launch | 추가 데이터 소스 (Jira, Linear, Confluence) |
| Q2 | 팀 플랜 + 협업 기능 |
| Q3 | 커스텀 에이전트 마켓플레이스 |
| Q4 | Enterprise (SSO, 감사 로그) |

### 7.4 리스크 & 완화 전략

| 리스크 | 영향 | 완화 전략 |
|--------|------|----------|
| AI API 비용 초과 | 높음 | 사용량 제한 + 캐싱 레이어 |
| OAuth 복잡도 | 높음 | 4개 서비스 순차 구현, 공통 OAuth 추상화 레이어 |
| 작업 실패율 | 높음 | Fallback 모델 + 재시도 로직 |
| 베타 유저 모집 실패 | 중간 | 개발자 커뮤니티 타겟 마케팅 |

### 7.5 성공 지표 (MVP)

| 지표 | 목표 | 측정 방법 |
|------|------|----------|
| 가입 → 첫 작업 전환율 | 60%+ | Mixpanel 퍼널 |
| 첫 주 리텐션 (D7) | 30%+ | 코호트 분석 |
| 작업 성공률 | 95%+ | 서버 로그 |
| 결과물 품질 만족도 | 4.0/5.0+ | 인앱 피드백 |
| NPS | 30+ | 인앱 서베이 |

---

## 8. 테스트 계획

### 8.1 테스트 전략 개요

#### 테스트 피라미드

```
         ▲
        /E2E\         (10%) - Critical User Journeys
       /─────\
      /Integration\   (20%) - API + Service 연동
     /─────────────\
    /   Unit Tests   \ (70%) - 비즈니스 로직
   ─────────────────────
```

#### 테스트 환경

| 환경 | 용도 | 데이터 |
|------|------|--------|
| Local | 개발 중 단위 테스트 | Mock/Fixture |
| Staging | 통합 테스트, QA | 시드 데이터 |
| Production | Smoke 테스트, 모니터링 | 실 데이터 (읽기 전용) |

### 8.2 테스트 유형별 계획

#### 8.2.1 Unit Tests

**범위**: 개별 함수, 컴포넌트, 유틸리티

| 대상 | 도구 | 커버리지 목표 |
|------|------|--------------|
| Frontend (React) | Vitest + Testing Library | 80% |
| Backend (Node) | Vitest | 85% |
| 공용 라이브러리 | Vitest | 90% |

**작성 원칙**:
- AAA 패턴 (Arrange-Act-Assert)
- 테스트당 1개 assertion 권장
- 외부 의존성 Mock 처리

**예시 테스트 케이스**:
```typescript
// 작업 상태 변환 로직
describe('TaskStatusMachine', () => {
  it('PENDING → RUNNING 전환 시 startedAt 기록', () => {})
  it('RUNNING → COMPLETED 전환 시 duration 계산', () => {})
  it('잘못된 상태 전환 시 에러 throw', () => {})
})
```

#### 8.2.2 Integration Tests

**범위**: API 엔드포인트, 서비스 간 연동, DB 쿼리

| 대상 | 도구 | 주요 시나리오 |
|------|------|-------------|
| REST API | Supertest | CRUD 작업, 인증, 에러 응답 |
| DB 연동 | Testcontainers | 복잡한 쿼리, 트랜잭션 |
| 외부 API | MSW (Mock Service Worker) | OAuth, AI API |

**주요 테스트 시나리오**:

| API | 테스트 케이스 |
|-----|-------------|
| `POST /tasks` | 유효한 요청 → 201 + taskId 반환 |
| `POST /tasks` | 인증 없음 → 401 |
| `POST /tasks` | 잘못된 형식 → 400 + 상세 에러 |
| `GET /tasks/:id` | 존재하지 않는 ID → 404 |
| `POST /auth/github` | 유효한 code → JWT 발급 |
| `POST /auth/github` | 만료된 code → 401 |

#### 8.2.3 E2E Tests

**범위**: 전체 사용자 여정 (브라우저 기반)

| 도구 | 브라우저 | 실행 환경 |
|------|----------|----------|
| Playwright | Chrome, Firefox, Safari | CI (GitHub Actions) |

**Critical Path 테스트**:

| Flow | 테스트 시나리오 | 우선순위 |
|------|----------------|----------|
| 가입 | 소셜 로그인 → 온보딩 완료 | P0 |
| 작업 실행 | 프롬프트 입력 → 결과 확인 | P0 |
| 데이터 연결 | GitHub OAuth → 연결 성공 | P0 |
| 결과 내보내기 | 결과 → ZIP 다운로드 | P1 |
| 에러 복구 | 작업 실패 → 재시도 → 성공 | P1 |

**E2E 테스트 작성 원칙**:
- 사용자 관점 시나리오
- data-testid 속성 활용
- 네트워크 실패 등 엣지 케이스 포함

#### 8.2.4 Performance Tests

**목표**: 응답 시간 및 처리량 기준 충족

| 지표 | 목표 | 도구 |
|------|------|------|
| API P95 응답 시간 | < 200ms | k6 |
| 동시 작업 처리 | 100 concurrent | k6 |
| 페이지 로드 (LCP) | < 2.5s | Lighthouse |
| FID (First Input Delay) | < 100ms | Web Vitals |

**부하 테스트 시나리오**:
```javascript
// k6 시나리오
export const options = {
  stages: [
    { duration: '2m', target: 50 },  // Ramp up
    { duration: '5m', target: 100 }, // Sustained load
    { duration: '2m', target: 0 },   // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<200'],
    http_req_failed: ['rate<0.01'],
  },
}
```

#### 8.2.5 Security Tests

**범위**: 인증, 권한, 데이터 보호

| 항목 | 테스트 방법 | 도구 |
|------|-----------|------|
| 인증 우회 | 토큰 없이 API 호출 | 수동 + 자동 |
| 권한 상승 | 타 사용자 리소스 접근 시도 | 수동 |
| SQL Injection | 악의적 입력 테스트 | OWASP ZAP |
| XSS | 스크립트 삽입 시도 | OWASP ZAP |
| Dependency 취약점 | 패키지 스캔 | npm audit, Snyk |

**보안 체크리스트**:
- [ ] 모든 API 인증 필수
- [ ] Rate limiting 적용
- [ ] 민감 정보 로깅 금지
- [ ] HTTPS 강제
- [ ] CORS 화이트리스트

### 8.3 테스트 자동화 & CI/CD

#### CI Pipeline

```yaml
# .github/workflows/test.yml
name: Test Suite
on: [push, pull_request]

jobs:
  unit:
    runs-on: ubuntu-latest
    steps:
      - run: pnpm test:unit --coverage

  integration:
    runs-on: ubuntu-latest
    services:
      postgres: ...
    steps:
      - run: pnpm test:integration

  e2e:
    runs-on: ubuntu-latest
    steps:
      - run: pnpm test:e2e
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
```

#### 품질 게이트

| 체크 | 기준 | 실패 시 |
|------|------|--------|
| Unit 커버리지 | ≥ 80% | PR 블록 |
| Integration 통과 | 100% | PR 블록 |
| E2E Critical Path | 100% | PR 블록 |
| Lint/Type Check | 에러 0 | PR 블록 |

### 8.4 QA 프로세스

#### 릴리즈 전 체크리스트

| 단계 | 담당 | 체크 항목 |
|------|------|----------|
| 1. 자동화 테스트 | CI | 모든 테스트 통과 |
| 2. 수동 탐색 테스트 | QA | 주요 플로우 수동 검증 |
| 3. 회귀 테스트 | QA | 이전 버그 재발 확인 |
| 4. 크로스 브라우저 | QA | Chrome, Safari, Firefox |
| 5. 모바일 반응형 | QA | iOS Safari, Android Chrome |
| 6. Staging 검증 | PM | 비즈니스 요구사항 충족 |

#### 버그 분류 및 우선순위

| 심각도 | 정의 | SLA |
|--------|------|-----|
| Critical | 서비스 전체 불가 | 4시간 내 핫픽스 |
| High | 핵심 기능 장애 | 24시간 내 수정 |
| Medium | 대안 존재하는 버그 | 다음 스프린트 |
| Low | UI/UX 개선 사항 | 백로그 |

### 8.5 모니터링 & 알림

#### Production 모니터링

| 도구 | 용도 |
|------|------|
| Sentry | 에러 트래킹 |
| Datadog/Grafana | APM, 메트릭 |
| PagerDuty | 알림 에스컬레이션 |

#### 알림 임계값

| 메트릭 | Warning | Critical |
|--------|---------|----------|
| Error Rate | > 1% | > 5% |
| P95 Latency | > 500ms | > 1s |
| CPU Usage | > 70% | > 90% |
| Memory Usage | > 75% | > 90% |

---

## 부록

### A. 용어 정의

| 용어 | 정의 |
|------|------|
| Task | 사용자가 요청한 단위 AI 작업 |
| Data Source | 연결된 외부 서비스 (GitHub, Notion 등) |
| Template | 사전 정의된 작업 프리셋 |
| Aha Moment | 사용자가 서비스의 핵심 가치를 인식하는 순간 |

### B. 참고 문서

- [Product Requirements Document]
- [Technical Architecture Document]
- [API Specification]

---

*문서 끝*
