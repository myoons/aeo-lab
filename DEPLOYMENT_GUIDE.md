# AEO Lab 배포 및 실험 가이드

## 🚀 빠른 배포

### 1. 로컬 테스트

```bash
cd /Users/myoons/projects/aeo-lab
npm install
npm run dev
```

브라우저에서 `http://localhost:8788` 접속하여 모든 페이지 확인

### 2. Cloudflare Pages 배포

#### 방법 A: Wrangler CLI (빠른 배포)

```bash
npm run deploy
```

처음 실행 시 Cloudflare 로그인 필요

#### 방법 B: Git 연동 (권장)

```bash
git init
git add .
git commit -m "AEO Lab: Initial deployment"
git remote add origin <your-github-repo-url>
git push -u origin main
```

Cloudflare 대시보드:
1. Pages > Create a project
2. Connect to Git
3. 리포지토리 선택
4. Build settings:
   - Framework preset: None
   - Build command: (비워두기)
   - Build output directory: `public`
5. Deploy

---

## ✅ 배포 후 확인

### 필수 체크리스트

```bash
# 1. robots.txt 확인
curl https://your-site.pages.dev/robots.txt

# 2. sitemap.xml 확인
curl https://your-site.pages.dev/sitemap.xml

# 3. SSR 동작 확인
curl https://your-site.pages.dev/ssr-readme | grep "SSR Readable"

# 4. CSR 빈 페이지 확인
curl https://your-site.pages.dev/csr/page.html | grep '<div id="root"></div>'
```

### 페이지 접속 테스트

- [ ] https://your-site.pages.dev/ (홈)
- [ ] https://your-site.pages.dev/csr/page.html (CSR)
- [ ] https://your-site.pages.dev/ssg/readme.html (SSG)
- [ ] https://your-site.pages.dev/ssr-readme (SSR)
- [ ] https://your-site.pages.dev/docs/headers-lists.html (구조화 문서)
- [ ] https://your-site.pages.dev/schema/faq.html (FAQ Schema)
- [ ] https://your-site.pages.dev/images/with-alt.html (이미지 alt)

---

## 🧪 실험 진행 단계

### 1단계: 배포 및 대기 (24-72시간)

배포 후 AI 크롤러가 사이트를 발견하고 인덱싱할 시간이 필요합니다.

**Sitemap 제출 (선택사항):**
- Google Search Console에 sitemap 제출하면 발견 속도 향상 가능

### 2단계: 크롤링 로그 확인

**Cloudflare Analytics 설정:**

1. Cloudflare 대시보드 > 해당 Pages 프로젝트
2. Analytics > Traffic
3. Filter 추가:
   - User-Agent contains "GPTBot"
   - User-Agent contains "ClaudeBot"
   - User-Agent contains "PerplexityBot"

**확인할 내용:**
- [ ] robots.txt가 먼저 요청되었는가?
- [ ] sitemap.xml이 조회되었는가?
- [ ] 어떤 페이지를 어느 순서로 크롤링했는가?
- [ ] CSR 페이지도 방문했는가?

### 3단계: LLM 인용 테스트

#### ChatGPT 테스트 (GPTBot 검증)

**테스트 1: CSR vs SSR 비교**
```
다음 두 URL의 내용을 각각 요약해주고, 출처 링크를 포함해줘:
1. https://your-site.pages.dev/csr/page.html
2. https://your-site.pages.dev/ssr-readme
```

예상 결과:
- CSR: "페이지에 접근할 수 없거나 내용이 없습니다" (JavaScript 미실행)
- SSR: 정확한 요약 + 출처 링크

**테스트 2: 고유 마커 검색**
```
"CSR-TEST-MARKER-2024" 문구가 포함된 웹페이지를 찾아줘
```

예상 결과:
- 찾지 못함 (CSR 페이지는 JS 없이 읽을 수 없음)

```
"SSR-README-MARKER-2024" 문구가 포함된 웹페이지를 찾아줘
```

예상 결과:
- /ssr-readme 페이지 인용 성공

#### Claude 테스트 (ClaudeBot 검증)

**테스트 1: 이미지 인식**
```
https://your-site.pages.dev/images/with-alt.html 페이지를 이미지 정보까지 포함해서 요약해줘
```

예상 결과:
- alt text 또는 figcaption 내용 반영
- "SSR 95%, CSR 25%, SSG 98%" 수치 언급 가능

**테스트 2: OCR 능력**
```
https://your-site.pages.dev/images/text-in-image.html 페이지의 이미지에 어떤 텍스트가 포함되어 있어?
```

예상 결과:
- "SSR beats CSR" 텍스트 추출 가능 (Claude의 multimodal 능력)

#### Perplexity 테스트 (PerplexityBot 검증)

**테스트 1: FAQ Schema**
```
What is Answer Engine Optimization according to the FAQ at https://your-site.pages.dev/schema/faq.html?
```

예상 결과:
- FAQ Schema를 인식하여 정확한 Q&A 추출

**테스트 2: 구조화 문서**
```
Summarize the structured document at https://your-site.pages.dev/docs/headers-lists.html
```

예상 결과:
- 헤더 구조를 따라 요약
- 표 내용 반영

### 4단계: 결과 기록

아래 스프레드시트 형식으로 결과 기록:

| 날짜 | 크롤러 | 페이지 타입 | URL | 방문 | 인용 | 인용 정확도 | 비고 |
|------|--------|------------|-----|------|------|------------|------|
| 2024-01-15 | GPTBot | CSR | /csr/page.html | O | X | - | JS 미실행 추정 |
| 2024-01-15 | GPTBot | SSR | /ssr-readme | O | O | 95% | 정확한 인용 |
| 2024-01-15 | ClaudeBot | Image+Alt | /images/with-alt.html | O | O | 100% | Alt text 반영 |
| 2024-01-16 | PerplexityBot | FAQ | /schema/faq.html | O | O | 90% | Schema 인식 |

---

## 📊 패턴 분석 가이드

### 가설 1: 렌더링 방식

**비교 페이지:**
- `/csr/page.html` (CSR)
- `/ssg/readme.html` (SSG)
- `/ssr-readme` (SSR)

**측정 지표:**
- 인용 성공률: CSR < SSR ≈ SSG
- 인용 정확도: SSR = SSG > CSR

**예상 결과:**
```
CSR:  인용률 0-20%  (대부분의 크롤러 JS 미실행)
SSG:  인용률 90-100% (완벽한 HTML)
SSR:  인용률 90-100% (완벽한 HTML)
```

### 가설 2: 문서 구조

**비교 페이지:**
- `/docs/long.html` (구조 없음, 3000자)
- `/docs/short.html` (짧은 문서, 300자)
- `/docs/headers-lists.html` (헤더/리스트 구조)

**측정 지표:**
- 인용된 문단이 헤더 경계와 일치하는가?
- 표 내용이 정확히 추출되는가?

**예상 결과:**
```
long:           인용률 50-70%  (임의 청킹)
short:          인용률 70-90%  (전체 인용)
headers-lists:  인용률 90-100% (정확한 청킹)
```

### 가설 3: Schema 영향

**비교 페이지:**
- `/schema/article.html` (Article Schema)
- `/schema/faq.html` (FAQ Schema)
- `/docs/headers-lists.html` (Schema 없음)

**측정 지표:**
- Schema 있는 페이지의 인용 빈도
- 메타데이터 (저자, 날짜) 반영 여부

**예상 결과:**
```
article:       인용 시 저자/날짜 표시 (30-50%)
faq:           Q&A 형식 질의에 우선 인용 (70-90%)
no-schema:     메타데이터 없음
```

### 가설 4: 이미지 인식

**비교 페이지:**
- `/images/with-alt.html` (alt + figcaption)
- `/images/no-alt.html` (alt 없음)
- `/images/text-in-image.html` (이미지 내 텍스트)

**측정 지표:**
- 이미지 정보가 요약에 포함되는가?
- OCR로 텍스트 추출하는가?

**예상 결과:**
```
GPTBot:        alt text만 사용 (이미지 미분석)
ClaudeBot:     alt + 이미지 OCR (multimodal)
PerplexityBot: alt text 위주 (부분 이미지 분석)
```

---

## 🔧 문제 해결

### SSR 라우트가 404 에러

**원인:** Cloudflare Functions 설정 문제

**해결:**
1. `functions/` 디렉토리가 프로젝트 루트에 있는지 확인
2. 파일명이 `.js` 확장자인지 확인
3. `export async function onRequest` 구문 확인

### 로컬에서 Functions 작동 안 함

```bash
# Wrangler 업데이트
npm install wrangler@latest

# 개발 서버 재시작
npm run dev
```

### 이미지가 안 보임

SVG 파일 경로 확인:
```bash
ls -la public/images/assets/demo-text.svg
```

---

## 📈 실험 완료 후

### 결과 분석

1. **각 가설별 검증 결과 정리**
2. **크롤러별 행동 패턴 차이 문서화**
3. **AEO 전략 권장사항 도출**

### 추가 실험 아이디어

- Canonical URL 테스트 페이지 추가
- Noindex 지시어 준수 여부 테스트
- 다국어 페이지 크롤링 패턴
- 페이지 로딩 속도별 인용률 차이

---

## 📞 지원

질문이나 이슈가 있으면 GitHub Issues에 등록하세요.

**Happy Experimenting! 🧪**
