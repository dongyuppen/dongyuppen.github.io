---
title: "시장통: 성남시 전통시장 가게 추천 챗봇 서비스"
description: "성남시 전통시장 가게를 취향과 목적에 맞춰 추천해 주는 반응형 챗봇 서비스로, 멋쟁이사자처럼 13기 중앙해커톤 출품작입니다. 시장·가게 API를 담당했습니다."
date: 2026-07-17 15:00:00 +0900
last_modified_at: 2026-12-08 13:00:00 +0900
categories: [프로젝트, 동아리 프로젝트]
tags: [Java, Spring Boot, Chatbot, Hackathon]
mermaid: true
---

## 💡 프로젝트 개요
멋쟁이사자처럼 13기 중앙해커톤 출품작입니다. 성남시 내 전통시장의 상권 활성화를 위해, 청년층이 쉽게 접근할 수 있도록 취향과 목적에 맞는 전통시장 가게를 추천해 주는 반응형 챗봇 서비스입니다.

| 항목 | 내용 |
| --- | --- |
| 기간 | 2025.08 |
| 형태 | 멋쟁이사자처럼 13기 중앙해커톤 팀 프로젝트 |
| 내 역할 | 백엔드 — 시장·가게·인기순위·추천 API |
| 상태 | 해커톤 출품 |

## 🛠 사용 기술
*   **Backend:** Java, Spring Boot 3.5, Spring Data JPA
*   **AI(팀원 중심):** Spring AI, LangChain4j, OpenAI
*   **Database:** MySQL

## 🏗 서비스 아키텍처

팀 서비스 전체 구조입니다.

```mermaid
flowchart TB
    C["클라이언트"] -->|REST| API
    subgraph API["Spring Boot API"]
        R["시장 · 가게 · 추천 API"]
        CB["챗봇 API<br/>규칙 응답 + Spring AI"]
        LC["챗봇 API<br/>LangChain4j Tool Calling"]
    end
    R --> DB[("MySQL")]
    CB --> DB
    CB --> LLM["OpenAI"]
    LC --> LLM
    LC -->|"StoreTools 호출"| DB
```

## 🗄 데이터베이스 설계

시장과 가게를 기준으로, 조회 수를 세는 **인기도**와 **추천 사유**를 별도 테이블로 두었습니다.

```mermaid
erDiagram
    MARKET ||--o{ STORE : "입점"
    STORE ||--o| STORE_POPULARITY : "인기도"
    STORE ||--o{ RECOMMENDATION : "추천"
    MARKET {
        bigint id PK
        string name
        string location
    }
    STORE {
        bigint id PK
        string name
        string category
        string openHours
    }
    STORE_POPULARITY {
        bigint id PK
        int count
    }
    RECOMMENDATION {
        bigint id PK
        string reason
    }
```

## 🔀 플로우차트

### 챗봇 질문 처리 (GET /api/chatbot)

답이 정해진 질문은 DB에서 바로 응답하고, 나머지만 LLM에 넘깁니다.

```mermaid
flowchart TD
    Q["사용자 질문"] --> A{"시장 목록을<br/>묻는가"}
    A -->|예| A1["DB에서 목록 응답"]
    A -->|아니오| B{"위치 · 주소를<br/>묻는가"}
    B -->|예| B1["시장 주소 응답"]
    B -->|아니오| C{"메뉴 · 음식<br/>키워드가 있는가"}
    C -->|예| C1["가게 검색 결과 응답"]
    C -->|아니오| D{"모란시장<br/>질문인가"}
    D -->|예| D1["업종별 가게 목록 응답"]
    D -->|아니오| E["가게 목록을 문맥으로 담아<br/>LLM 호출"]
```

## ⚙️ API 및 핵심 기능

### 주요 API

| API | 설명 |
| --- | --- |
| `GET /api/markets` · `/{id}` | 시장 목록 · 상세 |
| `GET · POST /api/stores` | 가게 목록 · 등록 |
| `GET · PUT · DELETE /api/stores/{id}` | 가게 상세 · 수정 · 삭제 |
| `GET /api/stores/search` | 가게 검색 |
| `GET /api/stores/popular` | 인기 가게 순위 |
| `POST /api/recommendations` | 추천 등록 |

### 핵심 기능
*   시장·가게 도메인 모델 설계와 조회·등록·수정 API 구현
*   가게 인기도 집계와 인기 가게 순위 API, 추천 등록 API 구현
*   클라이언트(프론트엔드)와 주고받는 JSON을 요청·응답 객체(DTO)로 분리

챗봇의 대화 처리 로직과 가게 데이터 적재는 팀원이 주로 맡았습니다.

## 🔥 트러블슈팅 및 개선

**1. 인기 가게 순위 조회 오류**
*   **문제:** 인기 순위는 인기도에서 가게를 지연 로딩으로 따라가 읽는데, 조회 메서드에 트랜잭션이 없어 순위가 정상으로 출력되지 않았습니다.
*   **해결:** 조회 메서드에 `@Transactional(readOnly = true)`를 적용하고, API 경로도 `/api/shops`에서 `/api/stores`로 통일했습니다.

## 🚀 배포 및 코드
*   **배포:** 저장소 기준으로는 로컬 환경 실행이며, 현재 공개 접속 주소는 없습니다.
*   **코드:** 비공개 저장소입니다.

**[📄 프로젝트 기획서 및 상세 설명서 보기 (PDF)](/assets/pdf/market-tong.pdf)**
