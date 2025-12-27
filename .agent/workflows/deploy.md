---
description: Radio Swiss Jazz 위젯을 jvibeschool.org 서버에 배포하는 방법
---

# 배포 워크플로우

## 서버 정보
- **프로젝트명**: jvibeschool_org
- **도메인**: https://jvibeschool.org
- **서버 IP**: 15.164.161.165
- **SSH 사용자**: bitnami
- **SSH 키 경로**: ~/.ssh/jvibeschool_org.pem
- **원격 웹 루트**: /opt/bitnami/apache/htdocs/
- **배포 경로**: /opt/bitnami/apache/htdocs/RSJAZZ/

## 배포 단계

// turbo-all

1. SSH를 통해 서버에 파일 업로드 (rsync 사용)
```bash
rsync -avz -e "ssh -i ~/.ssh/jvibeschool_org.pem" \
  --exclude='.git' \
  --exclude='.agent' \
  --exclude='*.md' \
  /Users/jinhojung/Documents/강의-발표-기획/2026-01-01\ 100일\ 창작\ 100d100d/30.RadioSWISSJAZZ/ \
  bitnami@15.164.161.165:/opt/bitnami/apache/htdocs/RSJAZZ/
```

2. 배포 확인
- 브라우저에서 https://jvibeschool.org/RSJAZZ/ 접속하여 확인

## 참고사항
- 정적 HTML/CSS/JS 파일만 배포하면 됨 (빌드 과정 불필요)
- Apache 서버가 이미 실행 중이므로 재시작 불필요
