# Radio Swiss Jazz 웹 위젯 🎷

[![Live Demo](https://img.shields.io/badge/Live%20Demo-jvibeschool.org-blue?style=for-the-badge)](https://jvibeschool.org/RSJAZZ/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Web Audio API](https://img.shields.io/badge/Web%20Audio-API-orange?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

**Radio Swiss Jazz**를 위한 프리미엄 미니멀리스트 웹 위젯입니다. 고성능 오디오 엔진과 세련된 디자인으로 재즈 감상을 한단계 더 끌어올립니다.

> 🎵 *"The finest jazz, around the clock"* - Radio Swiss Jazz의 24시간 무중단 재즈 스트리밍을 아름다운 인터페이스로 즐기세요.

---

## 🎧 라이브 데모

**👉 [https://jvibeschool.org/RSJAZZ/](https://jvibeschool.org/RSJAZZ/)**

최신 버전의 Chrome, Safari, Firefox, Edge에서 최적의 경험을 제공합니다.

## ✨ 주요 기능

### 🔳 미니멀리스트 위젯 UI
어떤 데스크탑 환경에도 잘 어울리는 컴팩트하고 세련된 디자인. 글래스모피즘(Glassmorphism) 효과로 모던한 느낌을 제공합니다.

### 🎨 13가지 프리미엄 테마
팔레트 버튼으로 즉시 전환 가능한 다양한 감성 테마:

| 카테고리 | 테마 | 설명 |
|----------|------|------|
| **Signature** | Jazz | 클래식 로열 레드 & 미드나잇 블루 |
| **Neon** | Cyberpunk | 강렬한 네온 옐로우/시안/마젠타 |
| **Retro** | Retro | 80년대 신스웨이브 퍼플 계열 |
| **Cool** | Midnight | 딥 블루 모노톤의 차분한 감성 |
| **GitHub** | Dark/Light/Dimmed/Colorblind | GitHub 공식 테마 완벽 재현 |
| **Mono** | Dark/Light | 시크한 완전 흑백 모드 |

### 📊 5가지 비주얼라이저 모드
그래프 버튼으로 전환 가능한 실시간 이퀄라이저:

- **Step**: 계단식 세그먼트 스타일 (120Hz 최적화)
- **Solid**: 클래식한 채움형 막대기
- **Needle**: 정밀한 바늘형 선
- **Double**: 상하 대칭 다이내믹 스타일
- **Peak**: 미니멀한 정점 추적 스타일

### 🎬 유튜브 스타일 인터랙션
앨범 아트 마우스 오버 시 나타나는 중앙 재생 컨트롤. 직관적이고 익숙한 UX를 제공합니다.

### 🍎 애플 뮤직 라이브 연동
- 현재 곡의 고해상도(600px) 앨범 아트를 iTunes에서 실시간 검색
- 곡이 바뀔 때마다 자동으로 배지가 갱신
- 클릭 시 Apple Music 앱에서 바로 해당 곡 감상 가능
- iTunes에서 찾을 수 없는 경우 Radio Swiss Jazz CDN에서 자동 폴백

### 🔉 스마트 사운드 컨트롤
- 볼륨 슬라이더로 정밀한 음량 조절
- 스피커 아이콘 클릭으로 뮤트/언뮤트
- 음량에 따라 아이콘 자동 변경 (Volume-2 → Volume-1 → Volume-X)

### 🚀 고성능 렌더링
- 맥북 프로의 **120Hz ProMotion** 디스플레이 최적화
- **Retina** 디스플레이 High DPI 대응
- `requestAnimationFrame` 기반 부드러운 애니메이션

---

## 🛠️ 기술 스택

| 분류 | 기술 | 설명 |
|------|------|------|
| **Frontend** | Vanilla HTML5, CSS3, JavaScript (ES6+) | 프레임워크 없이 순수 웹 기술만 사용 |
| **Visualizer** | HTML5 Canvas, Web Audio API | FFT 기반 실시간 주파수 분석 |
| **Icons** | Lucide Icons | 경량 SVG 아이콘 라이브러리 |
| **Typography** | Google Fonts (Outfit) | 모던한 산세리프 폰트 |
| **APIs** | Radio Swiss Jazz API, iTunes Search API | 메타데이터 및 앨범 아트 |
| **CORS Proxy** | corsproxy.io / allorigins.win | 이중 폴백 CORS 우회 |
| **Design System** | CSS Custom Properties | 변수 기반 테마 시스템 |

---

## 🌐 브라우저 호환성

| 브라우저 | 지원 버전 | 비고 |
|----------|-----------|------|
| Chrome | 80+ | ✅ 권장 |
| Safari | 14+ | ✅ 권장 (macOS/iOS) |
| Firefox | 75+ | ✅ 지원 |
| Edge | 80+ | ✅ 지원 |
| Mobile Safari | iOS 14+ | ✅ 터치 지원 |
| Chrome Android | 80+ | ✅ 터치 지원 |

> ⚠️ **참고**: Internet Explorer는 지원하지 않습니다.

---

## 🚀 설치 및 실행

### 로컬 실행
```bash
# 저장소 클론
git clone https://github.com/YOUR_USERNAME/RadioSWISSJAZZ.git
cd RadioSWISSJAZZ

# 브라우저에서 열기 (macOS)
open index.html

# 또는 로컬 서버로 실행 (권장)
npx serve .
# 또는
python3 -m http.server 8080
```

> 💡 **팁**: 로컬 서버로 실행하면 CORS 관련 문제 없이 모든 기능을 테스트할 수 있습니다.

### 웹 서버 배포
정적 파일(HTML, CSS, JS)만으로 구성되어 있어 모든 웹 서버에서 호스팅 가능합니다.

```bash
# Apache/Nginx 등의 웹 서버에 파일 복사
scp -r . user@server:/var/www/html/RSJAZZ/

# 또는 rsync 사용
rsync -avz --progress . user@server:/var/www/html/RSJAZZ/
```

---

## 📁 프로젝트 구조

```
RadioSWISSJAZZ/
├── index.html          # 메인 HTML 구조 (112 lines)
├── style.css           # 테마 및 스타일 정의 (666 lines)
├── app.js              # 오디오 엔진, 시각화, API 연동 (392 lines)
├── README.md           # 프로젝트 문서
├── DEVEL_guide.md      # 상세 개발자 가이드
├── screen1.png         # 스크린샷 (Jazz 테마)
├── screen2.png         # 스크린샷 (Cyberpunk 테마)
├── screen3.png         # 스크린샷 (Retro 테마)
├── screen4.png         # 스크린샷 (GitHub Dark 테마)
└── .agent/
    └── workflows/
        └── deploy.md   # 배포 워크플로우
```

---

## 🎵 사용 방법

### 기본 조작

1. **재생/일시정지**: 위젯 중앙 또는 앨범 아트를 **클릭**
2. **테마 변경**: 우측 상단 🎨 **팔레트 아이콘** 클릭
3. **비주얼라이저 모드 변경**: 하단 📊 **그래프 아이콘** 클릭
4. **음소거**: 🔊 **스피커 아이콘** 클릭
5. **음량 조절**: 볼륨 슬라이더 드래그
6. **위젯 정보**: ℹ️ **정보 아이콘** 클릭

### 외부 링크

- **Radio Swiss Jazz 웹사이트**: 상단 로고 클릭
- **Apple Music에서 듣기**: 하단 Apple Music 배지 클릭 (호버 시 확장)

---

## ❓ FAQ

### Q: 왜 소리가 안 나나요?
**A**: 현대 브라우저는 자동 재생을 차단합니다. 화면을 한 번 클릭해주세요.

### Q: 앨범 아트가 표시되지 않습니다.
**A**: iTunes에서 해당 곡을 찾을 수 없는 경우입니다. Radio Swiss Jazz CDN에서 자동으로 대체 이미지를 로드합니다.

### Q: 모바일에서도 작동하나요?
**A**: 네! iOS Safari 및 Android Chrome에서 완벽하게 작동합니다.

### Q: 120Hz 디스플레이에서 더 부드럽나요?
**A**: 네! `requestAnimationFrame`을 사용하여 디스플레이 주사율에 맞게 자동 조정됩니다.


---

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

```
Copyright (c) 2024 Jinho Jung & Antigravity

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software.
```

---

## 🤝 기여하기

프로젝트에 기여하고 싶으시다면:

1. 이 저장소를 Fork 합니다
2. 새로운 Feature 브랜치를 생성합니다 (`git checkout -b feature/AmazingFeature`)
3. 변경사항을 Commit 합니다 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 Push 합니다 (`git push origin feature/AmazingFeature`)
5. Pull Request를 생성합니다

---

## 👨‍💻 개발자

**Jinho Jung**

- 🌐 Website: [jvibeschool.com](https://jvibeschool.com)

---

*최상의 재즈 감상 경험을 위해 제작되었습니다.* 🎷✨

**© 2026 Radio Swiss Jazz Widget Project**
