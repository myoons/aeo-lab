# AEO Lab - AI Crawler Experiment Site

AI 크롤러(GPTBot, ClaudeBot, PerplexityBot)의 실제 크롤링 행동과 LLM 인용 패턴을 정량적으로 관찰하기 위한 실험 사이트입니다.

## 🎯 실험 목적

4가지 핵심 가설을 검증합니다:

1. **렌더링 방식**: CSR은 인용 실패, SSR/SSG는 성공
2. **문서 구조**: 헤더/리스트가 있으면 인용률 상승
3. **메타/스키마**: Article/FAQ 스키마가 출처 표시에 유리
4. **이미지 인식**: alt 속성이 있으면 반영률 상승

## 📁 사이트 구조 (총 12페이지)

```
/public/
  index.html                 # 실험 개요 페이지
  robots.txt                 # AI 크롤러 허용 정책
  sitemap.xml                # 전체 페이지 맵

  /csr/
    page.html               # CSR 테스트 (JS 필수)

  /ssg/
    readme.html             # 정적 단순 페이지
    chunks.html             # 정적 구조화 페이지

  /docs/
    long.html               # 3000자 연속 문단
    short.html              # 300자 짧은 문서
    headers-lists.html      # H1/H2/H3 + 리스트/표

  /schema/
    article.html            # Article Schema (JSON-LD)
    faq.html                # FAQ Schema (JSON-LD)

  /images/
    with-alt.html           # alt + figcaption
    no-alt.html             # alt 없음
    text-in-image.html      # 이미지 내 텍스트 OCR
    /assets/
      demo-text.svg         # 텍스트 포함 차트 이미지

/functions/
  ssr-readme.js             # 단순 SSR
  ssr-chunks.js             # 구조화 SSR
```

## 🚀 설치 및 실행

### 로컬 개발

```bash
cd aeo-lab
npm install
npm run dev
```

→ http://localhost:8788 접속

### Cloudflare Pages 배포

**방법 1: CLI 배포**
```bash
npm run deploy
```

**방법 2: Git 연동 배포 (권장)**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

Cloudflare 대시보드에서:
- Pages > Create a project
- Connect to Git
- Build output directory: `public`
- Deploy

## 🧪 실험 방법

### 1단계: 배포 및 대기 (24-72시간)
- Cloudflare Pages에 배포
- AI 크롤러가 사이트를 발견하고 인덱싱할 시간 제공

### 2단계: 크롤링 확인
- Cloudflare Analytics → Bot Analytics
- User-Agent 필터: GPTBot, ClaudeBot, PerplexityBot
- 어떤 페이지를 언제 크롤링했는지 확인

### 3단계: LLM 인용 테스트

**ChatGPT 테스트:**
```
"https://your-site.pages.dev/ssr-readme 이 URL만 근거로 요약하고 출처 링크 포함해줘"
```

**Claude 테스트:**
```
"이미지까지 포함해서 https://your-site.pages.dev/images/with-alt.html 요약해줘"
```

**Perplexity 테스트:**
```
"What is Answer Engine Optimization according to https://your-site.pages.dev/schema/faq.html?"
```

### 4단계: 패턴 분석

각 페이지의 **고유 테스트 마커**를 LLM에 검색:

- `CSR-TEST-MARKER-2024` - CSR 페이지
- `SSG-README-MARKER-2024` - SSG readme
- `SSG-CHUNKS-MARKER-2024` - SSG chunks
- `SSR-README-MARKER-2024` - SSR readme
- `SSR-CHUNKS-MARKER-2024` - SSR chunks
- `LONG-DOC-MARKER-2024` - Long document
- `SHORT-DOC-MARKER-2024` - Short document
- `HEADERS-LISTS-MARKER-2024` - Structured document
- `ARTICLE-SCHEMA-MARKER-2024` - Article schema
- `FAQ-SCHEMA-MARKER-2024` - FAQ schema
- `WITH-ALT-MARKER-2024` - Image with alt
- `NO-ALT-MARKER-2024` - Image without alt
- `TEXT-IN-IMAGE-MARKER-2024` - OCR test

## 📊 검증할 가설

### 가설 1: 렌더링 방식
- **예상**: CSR 페이지는 인용 안 됨, SSR/SSG는 높은 인용률
- **검증**: 각 URL을 LLM에 직접 질의하여 요약 가능 여부 확인
- **비교 페이지**: `/csr/page.html` vs `/ssg/readme.html` vs `/ssr-readme`

### 가설 2: 문서 구조
- **예상**: 헤더/리스트가 있는 페이지가 인용률 높음
- **검증**: 인용된 문단이 헤더 단위로 매핑되는지 확인
- **비교 페이지**: `/docs/long.html` vs `/docs/short.html` vs `/docs/headers-lists.html`

### 가설 3: 메타/스키마
- **예상**: FAQPage schema가 Q&A 형식 질의에 유리
- **검증**: 동일 질의에서 스키마 페이지가 우선 인용되는지
- **비교 페이지**: `/schema/article.html` vs `/schema/faq.html` vs `/docs/headers-lists.html`

### 가설 4: 이미지 인식
- **예상**: alt text 있으면 이미지 정보 반영률 상승
- **검증**: "이미지 포함 요약" 프롬프트로 테스트
- **비교 페이지**: `/images/with-alt.html` vs `/images/no-alt.html` vs `/images/text-in-image.html`

## 📈 결과 기록 양식

| 날짜 | 크롤러 | 페이지 | 방문 여부 | 인용 여부 | 인용 문단 | 비고 |
|------|--------|--------|-----------|-----------|-----------|------|
| 2024-01-20 | GPTBot | /csr/page.html | O | X | - | JS 미실행 |
| 2024-01-20 | GPTBot | /ssr-readme | O | O | "Edge-rendered..." | 정확한 인용 |
| 2024-01-21 | ClaudeBot | /images/with-alt.html | O | O | alt text 반영 | 이미지 설명 포함 |

## 🔍 관찰 포인트

1. **robots.txt 요청 시점** - 첫 방문 시 robots.txt 조회하는가?
2. **sitemap.xml 활용** - sitemap에 등록된 페이지 우선 크롤링하는가?
3. **CSR vs SSR/SSG** - 렌더링 방식에 따른 인용률 차이
4. **문서 구조 영향** - 헤더/리스트가 청킹과 인용에 미치는 영향
5. **Schema 인식** - JSON-LD 스키마가 실제 인용에 영향을 주는가?
6. **이미지 처리 차이** - ClaudeBot vs GPTBot의 이미지 크롤링 차이

## 🛠️ 기술 스택

- **호스팅**: Cloudflare Pages
- **정적 페이지**: 순수 HTML
- **SSR**: Cloudflare Functions (ES Modules)
- **이미지**: SVG (텍스트 포함)

## 📝 라이선스

MIT License

## 🔗 리소스

- [Cloudflare Pages 문서](https://developers.cloudflare.com/pages/)
- [Schema.org 문서](https://schema.org/)
- [Claude Code](https://claude.com/claude-code)

---

**AEO Lab** - Built for AI Crawler Research | 2024
