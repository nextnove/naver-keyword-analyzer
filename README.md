# 🚀 네이버 키워드 분석 도구 (Naver Keyword Analyzer)

> 네이버 검색광고 API 기반 키워드 리서치 및 SEO 최적화를 위한 Node.js CLI 도구

네이버 검색광고 API를 활용하여 연관 키워드 데이터를 자동으로 수집하고 분석하는 명령줄 인터페이스(CLI) 도구입니다. 복잡한 HMAC 인증 과정을 자동화하고, 실시간 터미널 시각화 및 CSV 내보내기 기능을 제공합니다.

## ✨ 주요 기능

### 🔐 자동 인증 처리
- 네이버 검색광고 API의 HMAC-SHA256 서명 인증을 자동으로 생성
- API Key, Secret Key, Customer ID 기반 보안 헤더 자동 구성

### 📊 대량 키워드 데이터 수집
- 단일 요청으로 최대 1,200개의 연관 키워드 데이터 수집
- 월간 검색량(PC/모바일), 경쟁 강도, 클릭률 등 상세 지표 제공

### 📈 실시간 터미널 시각화
- 검색량 상위 키워드를 ASCII 막대그래프로 즉시 시각화
- 연관도순 및 검색량순 두 가지 정렬 방식 동시 제공

### 💾 CSV 자동 내보내기
- 분석 결과를 `outputs/` 폴더에 타임스탬프 기반 CSV 파일로 저장
- UTF-8 BOM 적용으로 Excel에서 한글 깨짐 방지

### 🔧 확장 가능한 아키텍처
- 모듈화된 구조로 Next.js, Electron, Express 등으로 쉽게 이식 가능
- 핵심 로직과 인터페이스 계층 분리로 유지보수 용이

---

## 🛠 설치 및 설정

### 시스템 요구 사항

| 항목 | 요구 사항 |
|------|-----------|
| **Node.js** | v18.0.0 이상 (LTS 버전 권장) |
| **npm** | v9.0.0 이상 |
| **운영체제** | Windows, macOS, Linux |
| **네이버 API** | 검색광고 API 계정 (API Key, Secret Key, Customer ID) |

### 설치 단계

#### 1. 저장소 클론

```bash
git clone https://github.com/your-username/naver-keyword-analyzer.git
cd naver-keyword-analyzer
```

#### 2. 의존성 설치

```bash
npm install
```

#### 3. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 네이버 검색광고 API 인증 정보를 입력합니다.

```env
# 네이버 검색광고 API 인증 정보
API_KEY=your_naver_api_key_here
SECRET_KEY=your_naver_secret_key_here
CUSTOMER_ID=your_customer_id_here
```

> 💡 `.env.example` 파일을 복사하여 사용할 수 있습니다: `cp .env.example .env`

## 🚀 실행 방법

### 기본 실행

```bash
npm start
```

### 개발 모드 (자동 재시작)

```bash
npm run dev
```

### 사용 흐름

1. **키워드 입력**
   - 분석할 키워드를 입력합니다
   - 띄어쓰기는 자동으로 제거됩니다
   - 예: `노트북 추천` → `노트북추천`

2. **출력 개수 설정**
   - 터미널에 표시할 상위 키워드 개수를 입력합니다
   - 기본값: 10개
   - 최대: 1,200개

3. **결과 확인**
   - 연관도순 정렬 결과 (막대그래프)
   - 검색량순 정렬 결과 (막대그래프)
   - 각 키워드의 월간 검색량, 경쟁 강도 등 상세 지표

4. **CSV 저장**
   - `y` 입력 시 `outputs/` 폴더에 CSV 파일 생성
   - 파일명 형식: `keyword_YYYYMMDD_HHMMSS.csv`
   - Excel에서 바로 열 수 있도록 UTF-8 BOM 인코딩 적용

### 실행 예시

```bash
$ npm start

분석할 키워드를 입력하세요: 맥북 프로
출력할 개수를 입력하세요 (기본 10): 20

🔍 키워드 분석 중...

=== 연관도순 상위 20개 ===
맥북프로 ████████████████████ 45,000
맥북프로m1 ██████████████ 32,000
...

결과를 CSV로 저장하시겠습니까? (y/n): y
✅ 저장 완료: outputs/keyword_20260306_143022.csv
```

## 📂 프로젝트 구조

```text
naver-keyword-analyzer/
├── src/
│   ├── core/                      # 핵심 비즈니스 로직 (플랫폼 독립적)
│   │   ├── index.js               # 모듈 진입점 및 공개 API
│   │   ├── api-client.js          # 네이버 API 클라이언트 (HMAC 인증 포함)
│   │   ├── keyword-service.js     # 키워드 데이터 수집 및 가공
│   │   └── signature.js           # HMAC-SHA256 서명 생성 유틸리티
│   │
│   ├── interfaces/                # 사용자 인터페이스 계층
│   │   └── cli.js                 # CLI 인터페이스 (readline 기반)
│   │
│   └── utils/                     # 공통 유틸리티
│       ├── formatter.js           # 터미널 출력 포맷팅 및 시각화
│       └── file-saver.js          # CSV 파일 저장 (UTF-8 BOM)
│
├── outputs/                       # CSV 출력 파일 저장 디렉토리
├── .env                           # 환경 변수 (API 인증 정보)
├── .env.example                   # 환경 변수 템플릿
├── .gitignore                     # Git 제외 파일 목록
├── package.json                   # 프로젝트 메타데이터 및 의존성
├── package-lock.json              # 의존성 잠금 파일
└── README.md                      # 프로젝트 문서
```

### 아키텍처 설계 원칙

#### 계층 분리 (Layered Architecture)
- **Core Layer**: 플랫폼 독립적인 비즈니스 로직
- **Interface Layer**: 사용자 인터페이스 (CLI, Web, Desktop 등)
- **Utils Layer**: 공통 유틸리티 함수

#### 확장성 고려 사항
- 핵심 로직(`src/core`)은 Node.js 환경에만 의존
- 인터페이스 계층을 교체하여 다양한 플랫폼으로 이식 가능
  - **Web**: Next.js, Express, Fastify
  - **Desktop**: Electron, Tauri
  - **Mobile**: React Native (with Node.js bridge)

## 🔧 API 설정 가이드

### 네이버 검색광고 API 발급 방법

1. **네이버 검색광고 가입**
   - [네이버 검색광고](https://searchad.naver.com/) 접속 및 회원가입
   - 광고 계정 생성 (실제 광고 집행 불필요)

2. **API 인증 정보 발급**
   - 검색광고 관리 시스템 로그인
   - `도구 > API 관리` 메뉴 접속
   - API Key, Secret Key, Customer ID 확인

3. **환경 변수 설정**
   - 발급받은 정보를 `.env` 파일에 입력

> 💡 **API 제한**: 네이버 검색광고 API의 구체적인 사용량 제한은 [공식 문서](https://naver.github.io/searchad-apidoc/)를 참조하세요.

## 🤝 확장 가이드 (For Developers)

### 핵심 모듈 사용 예시

```javascript
import { getRelatedKeywords } from './src/core/index.js';

// 프로그래밍 방식으로 키워드 분석
const result = await getRelatedKeywords('맥북프로');
console.log(result.byRelevance); // 연관도순 정렬
console.log(result.byVolume);    // 검색량순 정렬
```

### Next.js로 이식하기

```javascript
// app/api/keywords/route.js
import { getRelatedKeywords } from '@/lib/naver-keyword-analyzer';

export async function POST(request) {
  const { keyword } = await request.json();
  const data = await getRelatedKeywords(keyword);
  return Response.json(data);
}
```

### Electron으로 이식하기

```javascript
// main.js (Electron Main Process)
import { getRelatedKeywords } from './src/core/index.js';
import { ipcMain } from 'electron';

ipcMain.handle('analyze-keyword', async (event, keyword) => {
  return await getRelatedKeywords(keyword);
});
```

### 확장 아이디어

#### 1. 고급 필터링
```javascript
// 검색량 500 이상, 경쟁 강도 '낮음'인 키워드만 추출
const filtered = result.byVolume.filter(kw => 
  kw.monthlyPcQcCnt + kw.monthlyMobileQcCnt >= 500 &&
  kw.compIdx === 'LOW'
);
```

#### 2. 키워드 스코어링
```javascript
// CTR과 검색량을 조합한 커스텀 점수 계산
const scored = result.byVolume.map(kw => ({
  ...kw,
  score: (kw.monthlyPcQcCnt + kw.monthlyMobileQcCnt) * kw.plAvgDepth
}));
```

#### 3. 배치 분석
```javascript
// 여러 키워드를 순차적으로 분석
const keywords = ['맥북', '아이패드', '아이폰'];
const results = await Promise.all(
  keywords.map(kw => getRelatedKeywords(kw))
);
```

## 🛠 기술 스택

| 카테고리 | 기술 |
|----------|------|
| **런타임** | Node.js v18+ |
| **언어** | JavaScript (ES Modules) |
| **HTTP 클라이언트** | Axios |
| **환경 변수** | dotenv |
| **인증** | HMAC-SHA256 (crypto) |
| **CLI** | readline (Node.js 내장) |

## 🐛 문제 해결

### 자주 발생하는 오류

#### 1. API 인증 실패 (401 Unauthorized)
```
원인: API Key, Secret Key, Customer ID가 잘못되었거나 만료됨
해결: .env 파일의 인증 정보를 다시 확인하고 네이버 검색광고 관리 시스템에서 재발급
```

#### 2. 한글 깨짐 (CSV 파일)
```
원인: Excel에서 UTF-8 인코딩을 제대로 인식하지 못함
해결: 이미 UTF-8 BOM이 적용되어 있으므로, Excel에서 '데이터 > 텍스트 나누기'로 열기
```

#### 3. 요청 제한 초과 (429 Too Many Requests)
```
원인: API 요청 제한 초과
해결: 요청 간 지연 시간 추가 또는 네이버 검색광고 고객센터 문의
```

#### 4. Node.js 버전 오류
```bash
# Node.js 버전 확인
node --version

# nvm으로 버전 변경 (권장)
nvm install 18
nvm use 18
```

### 디버깅 모드

환경 변수에 `DEBUG=true`를 추가하면 상세 로그를 확인할 수 있습니다.

```env
DEBUG=true
API_KEY=your_api_key
```

## 📄 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

## 🔗 관련 링크

- [네이버 검색광고 API 문서](https://naver.github.io/searchad-apidoc/)
- [Node.js 공식 문서](https://nodejs.org/docs/)
- [네이버 검색광고 관리 시스템](https://searchad.naver.com/)

---

<div align="center">

**⭐ 이 프로젝트가 도움이 되었다면 Star를 눌러주세요!**

Made with ❤️ by NextNove

</div>
