---
title: "MediNote: QR코드 기반 사전 진료 연동 시스템"
description: "환자가 증상을 기록하고 QR 스캔을 가정한 화면에서 병원을 고르면 그 병원의 대시보드로 문진 데이터가 전달되는 사전 진료 연동 시스템입니다. 실제 QR 인식은 구현하지 않았습니다."
date: 2026-07-13 15:00:00 +0900
last_modified_at: 2026-12-08 13:00:00 +0900
categories: [프로젝트, 개인 프로젝트]
tags: [Java, Spring Boot, MySQL, React]
mermaid: true
---

## 💡 프로젝트 개요
QR코드를 기반으로 작동하는 사전 진료 연동 시스템입니다. 환자가 상세 증상을 기록해 두고, QR 스캔을 가정한 화면에서 병원을 선택하면 그 병원의 대시보드로 문진 데이터가 전달됩니다. 실제 QR 코드 인식은 구현하지 않았습니다. 기존 수기 문진표의 비효율성을 개선하고 데이터 누락을 방지하는 것을 목표로 개발했습니다.

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.03 |
| 형태 | 개인 프로젝트 |
| 내 역할 | 백엔드·프론트엔드 전체 설계 및 구현 |
| 상태 | 로컬 환경에서 개발·실행 |

## 🛠 사용 기술
*   **Backend:** Java 21, Spring Boot 4, Spring Data JPA, OpenPDF
*   **Frontend:** React, Tailwind CSS
*   **Database:** MySQL

## 🏗 서비스 아키텍처

```mermaid
flowchart TB
    P["환자 웹<br/>React"] -->|REST| API
    H["병원 대시보드<br/>React"] -->|REST| API
    API["Spring Boot API<br/>회원 · 증상 기록 · 병원 접수 · PDF"]
    API -->|JPA| DB[("MySQL")]
    CSV["hospitals.csv"] -->|"병원 목록 적재"| API
```

## 🗄 데이터베이스 설계

환자가 쌓은 증상 기록과, 특정 병원으로 보낸 **접수**를 분리했습니다. 접수는 어느 환자의 어떤 기록이 어느 병원에 갔는지를 가리킵니다.

```mermaid
%%{init: {"er": {"nodeSpacing": 30, "rankSpacing": 80}}}%%
erDiagram
    USERS ||--o{ SYMPTOM_RECORD : "작성"
    SYMPTOM_RECORD ||--o{ SYMPTOM_TIMELINE : "경과"
    SYMPTOM_RECORD ||--o| HOSPITAL_INTAKE : "전송"
    USERS ||--o{ HOSPITAL_INTAKE : "접수"
    HOSPITAL ||--o{ HOSPITAL_INTAKE : "수신"
    USERS {
        bigint id PK
        string loginId
        string role
    }
    SYMPTOM_RECORD {
        bigint id PK
        string mainSymptom
        int painLevel
        string bodyPart
    }
    HOSPITAL {
        string id PK
        string name
        string address
    }
    HOSPITAL_INTAKE {
        bigint id PK
        datetime createdAt
    }
```

## 🔀 플로우차트

```mermaid
flowchart TD
    A["로그인"] --> B["증상 기록 작성"]
    B --> C["병원 검색 · 선택<br/>(QR 스캔을 가정한 화면)"]
    C --> D["선택한 기록을 접수로 전송"]
    D --> E["병원 대시보드에 접수 목록 표시"]
    E --> F["문진 PDF 내려받기"]
```

## ⚙️ API 및 핵심 기능

### 주요 API

| API | 설명 |
| --- | --- |
| `POST /auth/signup` · `POST /auth/login` | 환자·의료진 가입과 로그인 |
| `GET /hospitals/search` | 병원 검색 |
| `POST /record` · `GET /records/{userId}` | 증상 기록 등록 · 내 기록 조회 |
| `POST /hospital/intake/qr` | 선택한 기록들을 병원으로 전송 |
| `GET /hospital/intakes/{hospitalId}` | 병원 대시보드의 접수 목록 |
| `GET /hospital/intake/{intakeId}/pdf` | 문진 PDF 생성 |

### 핵심 기능
*   환자의 증상 기록을 등록·조회하는 REST API 설계 및 구현
*   환자·의료진 역할 분리와 병원 대시보드 구현
*   경기도 성남시 병의원 목록(CSV)을 적재해, 환자가 검색한 병원을 골라 문진을 전송
*   쌓아 둔 증상 기록 중 필요한 것만 골라 한 번에 접수

## 🔥 트러블슈팅 및 개선
**1. 문진 저장과 병원 전송이 한 API에 묶여 있던 구조**
*   **문제:** 처음에는 문진을 제출할 때마다 환자 정보·증상 기록·접수가 한꺼번에 만들어져, 기록을 모아 두거나 보낼 병원을 나중에 고를 수 없었습니다.
*   **해결:** 기록 저장(`POST /record`)과 병원 전송(`POST /hospital/intake/qr`)을 분리하고, 회원 기능을 붙여 쌓인 기록 중 골라서 보내도록 바꿨습니다.

**2. PDF의 한글 표시**
*   **해결:** OpenPDF에 한글 글꼴을 문서에 포함(embed)하는 방식으로 지정해 문진 PDF에 한글이 나오게 했습니다.

## 🚀 배포 및 코드
*   **배포:** 별도 배포 없이 로컬 환경에서 실행했습니다(프론트엔드가 로컬 API 서버를 호출).
*   **코드:** 비공개 저장소입니다.
