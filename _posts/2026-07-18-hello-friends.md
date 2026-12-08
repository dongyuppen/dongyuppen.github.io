---
title: "Hello Friends: 신/편입생 드림데이즈 친구 매칭 서비스"
date: 2026-07-18 15:00:00 +0900
last_modified_at: 2026-12-08 11:00:00 +0900
categories: [프로젝트, 동아리 프로젝트]
tags: [Java, Spring Boot, MySQL, AWS]
mermaid: true
---

## 💡 프로젝트 개요
2026학년도 신/편입생 '드림데이즈' 행사를 위해 기획된 매칭 서비스입니다. 실사용자를 대상으로 배포·운영했으며 **현재는 운영을 종료**했습니다. 사용자가 학교·MBTI·자기소개 등 프로필과 원하는 성별을 입력하면, 조건이 서로 맞는 상대를 무작위로 뽑아 연결해 줍니다.

## 🛠 사용 기술
*   **Backend:** Java 21, Spring Boot 3.4, Spring Data JPA
*   **Database:** MySQL 8.0
*   **Infrastructure:** AWS EC2, Docker Compose, Nginx, Certbot

## 🏗 서비스 아키텍처

```mermaid
flowchart TB
    C["웹 클라이언트"] -->|HTTPS| NG
    subgraph EC2["AWS EC2 · Docker Compose"]
        NG["Nginx<br/>80 · 443"] --> APP["Spring Boot<br/>8080"]
        APP --> DB[("MySQL 8.0<br/>컨테이너")]
        CB["Certbot<br/>인증서 갱신"] --> NG
    end
```

## 🔀 플로우차트

### 랜덤 매칭 (POST /api/draw)

```mermaid
flowchart TD
    A["이름 · 전화번호로 본인 조회"] --> B{"이미 매칭된<br/>상대가 있는가"}
    B -->|예| C["같은 상대를 다시 반환"]
    B -->|아니오| D["후보 조회<br/>원하는 성별 · 미매칭 · 서로의 조건 일치"]
    D --> E{"후보가 있는가"}
    E -->|아니오| F["매칭 대상 없음 오류"]
    E -->|예| G["무작위 1명 선택"]
    G --> H["양쪽에 상대 저장"]
```

## 📌 핵심 기여도
*   뽑기 로직을 쌍방 매칭 구조로 개선
*   예외를 알맞은 HTTP 상태 코드와 `errorCode`로 응답하도록 공통 예외 처리 추가
*   AWS EC2에 Docker Compose 배포 환경 구성 (Nginx, HTTPS 인증서, MySQL)

## 🔥 트러블슈팅
**1. 매칭이 한쪽에만 남던 문제**
*   **해결:** A가 B를 뽑으면 B에게도 A가 상대로 저장되도록 바꾸고, 상대가 원하는 성별까지 일치하는 후보만 뽑도록 했습니다. 후보가 없을 때의 예비 로직에서 자기 자신이 뽑히던 버그도 고쳤습니다.

**2. 서비스 예외가 모두 500으로 응답되던 문제**
*   **해결:** `GlobalExceptionHandler`를 추가해 상황별 상태 코드로 응답하고, 같은 409라도 프론트엔드가 원인을 구분할 수 있게 `errorCode`를 담았습니다.

**3. HTTPS 인증서 발급 실패**
*   **해결:** Nginx의 SSL 설정을 템플릿 안에 직접 적는 방식으로 바꿔 발급이 되도록 고쳤습니다.
