# Radio Swiss Multi-Channel Widget 🎵

> **Forked from Radio Swiss Jazz Widget**

라디오 스위스의 **Classic / Jazz / Pop** 3개 채널을 지원하는 프리미엄 웹 위젯입니다.

## 🎧 라이브 데모

로컬에서 실행하거나 웹 서버에 배포하여 사용할 수 있습니다.

---

## ✨ 주요 기능

### 📻 멀티채널 지원 (NEW!)
- **Radio Swiss Classic** 🎻 - 클래식 음악
- **Radio Swiss Jazz** 🎸 - 재즈 음악
- **Radio Swiss Pop** 🎤 - 팝 음악
- 원클릭 채널 전환
- 채널별 자동 메타데이터 로딩

### 📤 공유 기능 (NEW!)
- 현재 듣고 있는 곡 정보 공유
- 모바일: 네이티브 Share API 지원
- 데스크톱: 클립보드 복사 + Toast 알림

### 🔳 미니멀리스트 위젯 UI
- 글래스모피즘 디자인
- 채널별 맞춤 색상 팔레트

### 🎨 12가지 프리미엄 테마
- `classic` - 기본 골드 테마
- `baroque` - 바로크 스타일 버건디/골드
- `romantic` - 로맨틱 퍼플/로즈
- `contemporary` - 모던 실버/블루
- `vienna` - 임페리얼 골드
- `gh-dark`, `gh-light`, `gh-dark-dimmed` - GitHub 스타일
- `concert-hall` - 따뜻한 우드톤
- `midnight` - 심야 블루
- `mono-dark`, `mono-light` - 모노크롬

### 📊 5가지 비주얼라이저 모드
- `step` - 세그먼트 바
- `solid` - 솔리드 바
- `needle` - 니들 스타일
- `double` - 더블 미러
- `peak` - 피크 인디케이터

### 🎬 유튜브 스타일 인터랙션
- 마우스 호버 시 플레이/일시정지 버튼 표시
- 스마트 앨범아트 페이드 효과

### 🍎 애플 뮤직 라이브 연동
- iTunes Search API를 통한 앨범아트 자동 검색
- 원클릭으로 Apple Music에서 곡 열기

### 🔉 스마트 사운드 컨트롤
- 볼륨 슬라이더 및 뮤트 토글
- 상태에 따른 아이콘 변경

### 🚀 고성능 렌더링
- 120Hz 디스플레이 지원
- Retina Display 최적화

---

## 🛠️ 기술 스택

| 기술 | 용도 |
|------|------|
| **Vanilla JavaScript** | 오디오 엔진, API 연동, 채널 관리 |
| **CSS3** | 글래스모피즘, 테마 시스템 |
| **Web Audio API** | 오디오 분석 및 비주얼라이저 |
| **Canvas API** | 고성능 렌더링 |
| **Lucide Icons** | UI 아이콘 |

---

## 🌐 브라우저 호환성

| 브라우저 | 지원 |
|----------|------|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 14+ | ✅ |
| Edge 90+ | ✅ |

---

## 🚀 설치 및 실행

### 로컬 실행

```bash
# 프로젝트 디렉토리로 이동
cd RSCLASSIC

# Python HTTP 서버 실행
python3 -m http.server 8080

# 브라우저에서 접속
open http://localhost:8080
```

### 웹 서버 배포

정적 파일을 웹 서버에 업로드하면 바로 사용 가능합니다.

---

## 📁 프로젝트 구조

```
RSCLASSIC/
├── index.html          # 메인 HTML 구조
├── style.css           # 테마 및 스타일 정의
├── app.js              # 오디오 엔진, 채널 관리, 시각화, API 연동
└── README.md           # 프로젝트 문서
```

---

## 🎵 사용 방법

### 기본 조작
1. **재생/정지**: 카드 전체 또는 중앙 버튼 클릭
2. **채널 전환**: 📻 라디오 아이콘 클릭 → 채널 선택
3. **공유**: 📤 공유 아이콘 클릭
4. **볼륨 조절**: 하단 슬라이더 드래그
5. **음소거**: 🔊 아이콘 클릭
6. **테마 변경**: 🎨 아이콘 클릭
7. **비주얼라이저 변경**: 📊 아이콘 클릭

### 외부 링크
- **Radio Swiss 공식 사이트**: 좌측 상단 로고 클릭
- **Apple Music**: 하단 🍎 아이콘 확장 후 클릭

---

## ❓ FAQ

### Q: 왜 소리가 안 나나요?
**A:** 브라우저의 자동재생 정책으로 인해 첫 번째 재생 시 카드를 클릭해야 합니다.

### Q: 앨범 아트가 표시되지 않습니다.
**A:** iTunes에서 검색되지 않는 곡의 경우 Radio Swiss CDN에서 기본 아트를 가져옵니다. 일부 녹음은 아트가 없을 수 있습니다.

### Q: 모바일에서도 작동하나요?
**A:** 네. 터치 인터랙션과 반응형 디자인이 적용되어 있습니다.

### Q: 채널을 바꾸면 재생이 멈추나요?
**A:** 재생 중이었다면 채널 전환 후 자동으로 재생이 재개됩니다.

---

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

```
Copyright (c) 2026 Jinho Jung & Antigravity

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

**Jinho Jung & Antigravity**

- 🌐 Website: [jvibeschool.org](https://jvibeschool.org)

---

*최상의 음악 감상 경험을 위해 제작되었습니다.* 🎻🎸🎤✨

**© 2026 Radio Swiss Multi-Channel Widget Project**

*Forked from [Radio Swiss Jazz Widget](https://jvibeschool.org/RSJAZZ/)*
