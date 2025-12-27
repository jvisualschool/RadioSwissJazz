# Radio Swiss Jazz Widget - 개발 가이드 📻

> **프로젝트명**: Radio Swiss Jazz 웹 위젯  
> **버전**: 1.0.0  
> **최종 수정일**: 2024.12.27  
> **라이브 데모**: [https://jvibeschool.org/RSJAZZ/](https://jvibeschool.org/RSJAZZ/)

---

## 📚 목차

1. [기술 스택 개요](#1-기술-스택-개요)
2. [파일 구조](#2-파일-구조)
3. [외부 API](#3-외부-api)
4. [핵심 구현 상세](#4-핵심-구현-상세)
5. [테마 시스템](#5-테마-시스템)
6. [오디오 비주얼라이저](#6-오디오-비주얼라이저)
7. [CORS 처리](#7-cors-처리)
8. [성능 최적화](#8-성능-최적화)
9. [확장 방법](#9-확장-방법)
10. [문제 해결](#10-문제-해결)

---

## 1. 기술 스택 개요

### 🎨 프론트엔드

| 기술 | 버전 | 용도 |
|------|------|------|
| **HTML5** | - | 시맨틱 구조 및 레이아웃 |
| **CSS3** | - | 글래스모피즘 디자인, CSS 변수 기반 테마 시스템 |
| **Vanilla JavaScript** | ES6+ | 비동기 오디오 처리, DOM 조작, API 연동 |

### 🔊 Web API

| API | 용도 |
|-----|------|
| **Web Audio API** | 실시간 오디오 분석 (FFT) |
| **Canvas API** | 고성능 비주얼라이저 렌더링 |
| **Fetch API** | 외부 API 비동기 호출 |

### 📦 외부 라이브러리

| 라이브러리 | CDN | 용도 |
|------------|-----|------|
| **Lucide Icons** | `https://unpkg.com/lucide@latest` | 경량 아이콘 시스템 |
| **Google Fonts (Outfit)** | Google Fonts CDN | 모던 타이포그래피 |

### ☁️ 외부 서비스/API

| 서비스 | 엔드포인트 | 용도 |
|--------|------------|------|
| **Radio Swiss Jazz Stream** | `stream.srg-ssr.ch` | 라이브 오디오 스트림 |
| **Radio Swiss Jazz API** | `api.radioswissjazz.ch` | 현재 재생 메타데이터 |
| **iTunes Search API** | `itunes.apple.com` | 앨범 아트 및 Apple Music 링크 |
| **RSJ Covers CDN** | `cdne-satr-prd-rsj-covers.azureedge.net` | 앨범 커버 이미지 (폴백) |
| **CORS Proxy** | `corsproxy.io`, `api.allorigins.win` | CORS 우회 |

---

## 2. 파일 구조

```
RadioSWISSJAZZ/
├── index.html          # 메인 HTML 구조
├── style.css           # 테마 시스템 및 스타일 정의 (666 lines)
├── app.js              # 핵심 로직 (392 lines)
├── README.md           # 프로젝트 개요
├── DEVEL_guide.md      # 개발 가이드 (본 문서)
├── screen1.png         # 스크린샷 (Jazz 테마)
├── screen2.png         # 스크린샷 (Cyberpunk 테마)
├── screen3.png         # 스크린샷
├── screen4.png         # 스크린샷
└── .agent/
    └── workflows/
        └── deploy.md   # 배포 워크플로우
```

---

## 3. 외부 API

### 3.1 Radio Swiss Jazz 스트림 API

**오디오 스트림 URL:**
```
https://stream.srg-ssr.ch/srgssr/rsj/aac/96
```

- **포맷**: AAC
- **비트레이트**: 96kbps
- **특징**: 24시간 무중단 재즈 스트리밍

### 3.2 Radio Swiss Jazz 메타데이터 API

**엔드포인트:**
```
https://api.radioswissjazz.ch/api/v1/rsj/en/current
```

**응답 구조:**
```json
{
  "channel": {
    "playingnow": {
      "current": {
        "metadata": {
          "title": "곡 제목",
          "artist": "아티스트명",
          "coverId": "앨범 커버 ID (RSJ CDN용)"
        }
      }
    }
  }
}
```

**CORS 이슈:**
- 브라우저에서 직접 호출 시 CORS 에러 발생
- CORS 프록시 필수 사용:
  - 프라이머리: `https://corsproxy.io/?{encoded_url}`
  - 폴백: `https://api.allorigins.win/get?url={encoded_url}`

### 3.3 iTunes Search API

**엔드포인트:**
```
https://itunes.apple.com/search?term={artist}+{title}&media=music&limit=1
```

**응답 구조:**
```json
{
  "resultCount": 1,
  "results": [{
    "artworkUrl100": "앨범 아트 URL (100x100)",
    "trackViewUrl": "Apple Music 곡 페이지 URL"
  }]
}
```

**사용 방법:**
- `artworkUrl100`의 `100x100bb`를 `600x600bb`로 교체하여 고해상도 이미지 획득
- `trackViewUrl`의 `https://`를 `music://`로 교체하여 Apple Music 앱 링크 생성

### 3.4 Radio Swiss Jazz 앨범 커버 CDN

**URL 패턴:**
```
https://cdne-satr-prd-rsj-covers.azureedge.net/{size}/{coverId}.jpg
```

**지원 크기:**
- `/500/` - 500px (권장)
- `/256/` - 256px
- `/200/` - 200px

---

## 4. 핵심 구현 상세

### 4.1 오디오 재생 로직

```javascript
// 스트림 URL 설정
const streamUrl = 'https://stream.srg-ssr.ch/srgssr/rsj/aac/96';
const audio = document.getElementById('audio-stream');
audio.src = streamUrl;

// 재생 함수
async function playRadio() {
    initAudio();  // Web Audio API 초기화
    if (audioContext && audioContext.state === 'suspended') {
        await audioContext.resume();
    }
    
    try {
        await audio.play();
        isPlaying = true;
        document.body.classList.remove('paused');
        draw();  // 비주얼라이저 시작
    } catch (e) {
        console.error("Playback failed:", e);
    }
}
```

### 4.2 Web Audio API 초기화

```javascript
function initAudio() {
    if (!audioContext) {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 128;  // FFT 크기 (64개의 주파수 빈)
            source = audioContext.createMediaElementSource(audio);
            source.connect(analyser);
            analyser.connect(audioContext.destination);
        } catch (e) {
            console.warn("Web Audio API not supported");
        }
    }
}
```

**핵심 설정:**
- `fftSize = 128`: 64개의 주파수 빈 생성 (비주얼라이저 막대 개수)
- `crossorigin="anonymous"`: CORS 허용 스트림에서 오디오 분석 가능

### 4.3 메타데이터 폴링

```javascript
async function fetchMeta() {
    // 캐시 버스팅: 타임스탬프 추가
    const targetUrl = `https://api.radioswissjazz.ch/api/v1/rsj/en/current?t=${Date.now()}`;
    const proxyUrl = 'https://corsproxy.io/?' + encodeURIComponent(targetUrl);
    
    try {
        const res = await fetch(proxyUrl);
        const data = await res.json();
        const meta = data.channel?.playingnow?.current?.metadata;
        
        if (meta) {
            const trackId = `${meta.artist}-${meta.title}`;
            if (trackId !== currentTrackId) {
                currentTrackId = trackId;
                updateTrackInfo(meta.title, meta.artist, meta.coverId);
            }
        }
    } catch (e) {
        // 폴백 프록시 사용
        const fallbackUrl = 'https://api.allorigins.win/get?url=' + 
                            encodeURIComponent(targetUrl);
        // ...
    }
}

// 10초마다 폴링
setInterval(fetchMeta, 10000);
```

### 4.4 앨범 커버 폴백 시스템

```javascript
img.onerror = function () {
    if (this.src.includes('rsj-covers')) {
        // RSJ CDN 내에서 해상도 폴백
        if (this.src.includes('/500/')) {
            this.src = this.src.replace('/500/', '/256/');
        } else if (this.src.includes('/256/')) {
            this.src = this.src.replace('/256/', '/200/');
        } else {
            // 모든 해상도 실패 시 플레이스홀더 표시
            this.style.display = 'none';
            placeholder.style.display = 'flex';
        }
    } else {
        // iTunes 실패 시 RSJ CDN 시도
        if (coverId) {
            this.src = `https://cdne-satr-prd-rsj-covers.azureedge.net/500/${coverId}.jpg`;
        }
    }
};
```

**폴백 순서:**
1. iTunes Search API (고해상도 600px)
2. RSJ CDN 500px
3. RSJ CDN 256px
4. RSJ CDN 200px
5. 플레이스홀더 아이콘

---

## 5. 테마 시스템

### 5.1 CSS 변수 구조

```css
:root {
    --bg-color: #0c0c0e;
    --text-color: #ffffff;
    --secondary-text: rgba(255, 255, 255, 0.4);
    --glass-bg: rgba(20, 20, 22, 0.7);
    --glass-border: rgba(255, 255, 255, 0.1);
    --ui-track: rgba(255, 255, 255, 0.1);
    --ui-thumb: #ffffff;
    --accent-color: #fa243c;
    --orb-1: #fa243c;
    --orb-2: #4a90e2;
    --orb-3: #f5a623;
}
```

### 5.2 지원 테마 목록 (13개)

| 테마 ID | 이름 | 특징 |
|---------|------|------|
| `jazz` | Jazz (기본) | 로열 레드 & 미드나잇 블루 |
| `cyberpunk` | Cyberpunk | 네온 옐로우/시안/마젠타 |
| `retro` | Retro | 80년대 바이브, 퍼플 계열 |
| `midnight` | Midnight | 딥 블루 모노톤 |
| `gh-dark` | GitHub Dark | GitHub 다크 테마 |
| `gh-light` | GitHub Light | GitHub 라이트 테마 |
| `gh-dark-dimmed` | GitHub Dark Dimmed | 은은한 다크 테마 |
| `gh-dark-default` | GitHub Dark Default | GitHub 공식 다크 |
| `gh-light-default` | GitHub Light Default | GitHub 공식 라이트 |
| `gh-dark-cb` | GitHub Dark Colorblind | 색맹 지원 다크 |
| `gh-light-cb` | GitHub Light Colorblind | 색맹 지원 라이트 |
| `mono-dark` | Mono Dark | 순수 흑백 (다크) |
| `mono-light` | Mono Light | 순수 흑백 (라이트) |

### 5.3 테마 전환 로직

```javascript
const themes = [
    'jazz', 'cyberpunk', 'retro', 'midnight',
    'gh-dark', 'gh-light', 'gh-dark-dimmed', 'gh-dark-default', 
    'gh-light-default', 'gh-dark-cb', 'gh-light-cb',
    'mono-dark', 'mono-light'
];
let themeIndex = 0;

themeBtn.addEventListener('click', () => {
    themeIndex = (themeIndex + 1) % themes.length;
    document.body.setAttribute('data-theme', themes[themeIndex]);
});
```

### 5.4 라이트 테마 특수 처리

라이트 테마에서는 추가 변수가 필요합니다:

```css
[data-theme="gh-light"] {
    --bg-color: #ffffff;
    --text-color: #1f2328;
    --secondary-text: rgba(0, 0, 0, 0.5);
    --glass-bg: rgba(255, 255, 255, 0.8);  /* 밝은 유리 배경 */
    --glass-border: rgba(0, 0, 0, 0.1);
    --ui-track: rgba(0, 0, 0, 0.1);
    --ui-thumb: #1f2328;
}
```

---

## 6. 오디오 비주얼라이저

### 6.1 지원 모드 (5가지)

| 모드 | 설명 | 시각적 특징 |
|------|------|-------------|
| `step` | 계단식 세그먼트 | 2.5px 높이 블록, 120Hz 최적화 |
| `solid` | 채움형 막대 | 클래식한 스펙트럼 분석기 |
| `needle` | 바늘형 선 | 1.5px 너비의 정밀한 선 |
| `double` | 상하 대칭 | 중앙 기준 미러 효과 |
| `peak` | 정점 추적 | 상단 3px 블록만 표시 |

### 6.2 Retina 디스플레이 대응

```javascript
function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    canvasCtx.scale(ratio, ratio);
}

window.addEventListener('resize', resizeCanvas);
```

### 6.3 비주얼라이저 렌더링 루프

```javascript
function draw() {
    if (!isPlaying) return;
    requestAnimationFrame(draw);

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyser.getByteFrequencyData(dataArray);

    const width = canvas.getBoundingClientRect().width;
    const height = canvas.getBoundingClientRect().height;
    
    canvasCtx.clearRect(0, 0, width, height);
    canvasCtx.fillStyle = getComputedStyle(document.body)
                          .getPropertyValue('--accent-color').trim();

    // 모드별 렌더링 로직...
}
```

---

## 7. CORS 처리

### 7.1 CORS 문제 원인

Radio Swiss Jazz API는 CORS 헤더를 포함하지 않아 브라우저에서 직접 호출이 불가능합니다.

### 7.2 프록시 전략 (이중 폴백)

```javascript
async function fetchMeta() {
    const targetUrl = `https://api.radioswissjazz.ch/api/v1/rsj/en/current?t=${Date.now()}`;
    
    try {
        // 1차: corsproxy.io
        const proxyUrl = 'https://corsproxy.io/?' + encodeURIComponent(targetUrl);
        const res = await fetch(proxyUrl);
        // ...
    } catch (e) {
        // 2차: allorigins.win
        const fallbackUrl = 'https://api.allorigins.win/get?url=' + 
                            encodeURIComponent(targetUrl);
        const res = await fetch(fallbackUrl);
        const json = await res.json();
        const data = JSON.parse(json.contents);  // allorigins는 contents 래핑
        // ...
    }
}
```

### 7.3 캐시 버스팅

프록시의 캐시를 우회하기 위해 타임스탬프 파라미터를 추가합니다:

```javascript
const targetUrl = `https://api.radioswissjazz.ch/.../current?t=${Date.now()}`;
```

---

## 8. 성능 최적화

### 8.1 120Hz ProMotion 최적화

- `requestAnimationFrame` 사용으로 디스플레이 주사율에 맞춤
- Canvas High DPI 지원으로 Retina 선명도 유지

### 8.2 DOM 조작 최소화

```javascript
// 곡 ID가 변경될 때만 UI 업데이트
const trackId = `${meta.artist}-${meta.title}`;
if (trackId !== currentTrackId) {
    currentTrackId = trackId;
    updateTrackInfo(...);
}
```

### 8.3 이미지 최적화

- iTunes에서 600px 고해상도 이미지 동적 요청
- `referrerPolicy="no-referrer"`로 외부 이미지 로딩 최적화

### 8.4 애니메이션 최적화

```css
.glow-orb {
    animation: move 20s infinite alternate linear;
    will-change: transform;  /* GPU 가속 힌트 */
}
```

---

## 9. 확장 방법

### 9.1 새로운 테마 추가

1. `style.css`에 테마 정의:
```css
[data-theme="my-theme"] {
    --bg-color: #...;
    --accent-color: #...;
    --text-color: #...;
    --orb-1: #...;
    --orb-2: #...;
    --orb-3: #...;
}
```

2. `app.js`의 `themes` 배열에 추가:
```javascript
const themes = ['jazz', 'cyberpunk', ..., 'my-theme'];
```

### 9.2 새로운 비주얼라이저 모드 추가

1. `app.js`의 `vizModes` 배열에 추가:
```javascript
const vizModes = ['step', 'solid', 'needle', 'double', 'peak', 'myMode'];
```

2. `draw()` 함수에 렌더링 로직 추가:
```javascript
else if (mode === 'myMode') {
    // 커스텀 렌더링 로직
}
```

### 9.3 다른 라디오 스트림 지원

```javascript
// 스트림 URL만 변경
const streamUrl = 'https://your-stream-url.com/stream';

// 메타데이터 API는 해당 서비스에 맞게 수정
async function fetchMeta() {
    const targetUrl = 'https://your-api.com/now-playing';
    // ...
}
```

---

## 10. 문제 해결

### Q1: 재생이 안 됩니다

**원인**: 브라우저의 자동 재생 정책
**해결**: 사용자 상호작용(클릭) 후에만 `play()` 호출

```javascript
clickOverlay.addEventListener('click', togglePlay);  // 필수
```

### Q2: 메타데이터가 업데이트 안 됩니다

**원인**: CORS 프록시 장애
**해결**: 
1. 개발자 도구 콘솔에서 오류 확인
2. 다른 CORS 프록시 추가 (예: `cors-anywhere`)

### Q3: 비주얼라이저가 작동 안 합니다

**원인**: `crossorigin` 속성 누락
**해결**: HTML에서 `<audio crossorigin="anonymous">` 확인

### Q4: 앨범 아트가 표시 안 됩니다

**원인**: iTunes Search API 결과 없음 또는 RSJ CDN 오류
**해결**: 폴백 시스템이 자동 처리, 콘솔에서 `onerror` 로그 확인

### Q5: 라이트 테마에서 글씨가 안 보입니다

**원인**: `--text-color` 또는 `--glass-bg` 미설정
**해결**: 라이트 테마에서 반드시 명도 반전 변수 정의

---

## 📋 체크리스트

배포 전 확인사항:

- [ ] 모든 테마에서 텍스트 가독성 확인
- [ ] HTTPS 환경에서 테스트 (HTTP에서 오디오 차단 가능)
- [ ] 모바일 브라우저에서 터치 이벤트 테스트
- [ ] CORS 프록시 가용성 확인
- [ ] 120Hz 디스플레이에서 비주얼라이저 부드러움 확인

---

## 📞 지원

문제 발생 시:
1. 개발자 도구 콘솔 로그 확인
2. 네트워크 탭에서 API 응답 상태 확인
3. CORS 프록시 상태 확인 (https://corsproxy.io/ 접속 테스트)

---

**© 2024 Jinho Jung & Antigravity**  
*Radio Swiss Jazz Widget Development Guide*
