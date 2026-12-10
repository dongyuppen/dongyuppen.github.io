---
title: "Lionism(라이온이즘): 성년의 날 포토부스 온라인 사진 출력 서비스"
description: "을지대·가천대 연합 성년의 날 포토부스 행사에서 촬영한 사진을 S3에 올리고, 참가자가 QR 코드로 내려받거나 인화를 주문하게 한 Lionism(라이온이즘)의 백엔드 API입니다."
date: 2026-07-16 15:00:00 +0900
last_modified_at: 2026-12-10 13:00:00 +0900
categories: [프로젝트, 동아리 프로젝트]
tags: [Java, Spring Boot, AWS S3, File-Handling]
mermaid: true
---

## 💡 프로젝트 개요
**Lionism(라이온이즘)**은 2026년 성년의 날을 기념하여 멋쟁이사자처럼 을지대-가천대 연합이 공동 운영한 오프라인 스냅 사진관(어른사자들의 포토부스) 행사를 지원한 웹 서비스입니다. 촬영된 사진을 클라우드에 업로드하고, 참가자가 고유 QR 코드를 통해 본인의 사진을 스마트폰으로 다운로드할 수 있는 시스템을 구축했습니다.

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.05 |
| 형태 | 을지대·가천대 연합 행사 팀 프로젝트 |
| 내 역할 | 백엔드 API 서버 전체 구현 |
| 상태 | 행사 운영 후 종료 |

## 🛠 사용 기술
*   **Backend:** Java 21, Spring Boot 4, Spring Data JPA, ZXing(QR 생성)
*   **Database / Storage:** MySQL, AWS S3
*   **Frontend(팀원):** Next.js, Vercel

## 🏗 서비스 아키텍처

```mermaid
flowchart TB
    B["부스 화면<br/>Next.js"] -->|"촬영 사진 업로드"| API
    U["참여자 휴대폰<br/>결과 페이지"] -->|"사진 조회"| API
    AD["관리자 페이지"] -->|"주문 조회 · 상태 변경"| API
    API["Spring Boot API"]
    API -->|"스트림 업로드"| S3[("AWS S3<br/>사진")]
    API -->|JPA| DB[("MySQL<br/>세션 · 사진 · 인화 주문")]
```

## 🗄 데이터베이스 설계

촬영 한 번을 **세션**으로 보고, 인화 주문 정보(연락처·매수·주문 코드·상태)를 세션에 담았습니다.

```mermaid
erDiagram
    BOOTH_SESSION ||--o{ PHOTO : "촬영"
    BOOTH_SESSION {
        bigint id PK
        string sessionUuid
        string shortCode
        string phoneNumber
        string printStatus
        int printCopies
    }
    PHOTO {
        bigint id PK
        string imageUrl
        int printCount
    }
```

## 🔀 플로우차트

```mermaid
flowchart TD
    A["관리자 비밀번호로 부스 인증"] --> B["촬영 세션 생성 (UUID)"]
    B --> C["사진 업로드 → S3 저장"]
    C --> D["인화 주문<br/>연락처 · 매수 · 사진 선택"]
    D --> E["5자리 주문 코드 발급"]
    E --> F["결과 페이지 QR 생성"]
    F --> G["참여자가 QR로 접속해 내려받기"]
    E --> H["관리자가 주문 상태 변경"]
```

## ⚙️ API 및 핵심 기능

### 주요 API

| API | 설명 |
| --- | --- |
| `POST /api/v1/booth/auth` | 관리자 비밀번호로 촬영 세션 발급 |
| `POST /api/v1/booth/photos` | 촬영 사진 업로드(S3) |
| `POST /api/v1/booth/photos/print` | 인화 주문, 5자리 주문 코드 발급 |
| `GET /api/v1/booth/qr/{sessionUuid}` | 결과 페이지 QR 이미지 |
| `GET /api/v1/booth/photos/{sessionUuid}` | 전체 사진 조회 (`/selected`는 선택본) |
| `GET /api/v1/admin/orders` | 인화 주문 현황 |
| `PATCH /api/v1/admin/orders/{shortCode}/status` | 주문 상태 변경 |
| `GET /api/v1/admin/photos/all` · `/printed` | 원본 전체 · 최종 인쇄 선택본 |

### 핵심 기능
*   부스 인증, 인화 주문, 관리자용 주문 현황 조회·상태 변경 API 구축
*   Java `MultipartFile` 인터페이스를 활용한 다중 이미지 파일 업로드 로직 구현
*   AWS S3 연동 및 파일 URL 반환, QR 코드 생성

## 🔥 트러블슈팅 및 개선
**1. 여러 장의 사진 업로드 시 서버 메모리 부담 줄이기**
*   **문제:** 부스에서 촬영한 고해상도 사진 여러 장을 한 번에 올리는 요청이라, 파일을 서버에 통째로 쌓아 두면 메모리 부담이 커질 수 있었습니다.
*   **해결:** `MultipartFile`을 서버 디스크나 메모리에 따로 보관하지 않고, `getInputStream()`과 파일 크기(`ContentLength`)를 S3 `PutObjectRequest`에 그대로 넘겨 S3로 바로 올리도록 `S3Uploader`를 구성했습니다. 파일명 앞에 UUID를 붙여 같은 이름의 사진이 덮어써지지 않게 했습니다.
*   **결과:** 업로드 요청마다 S3 URL만 DB에 저장해, 서버에는 사진 원본을 남기지 않는 구조가 됐습니다.

**2. 원본과 인화 선택본이 섞이는 조회**
*   **해결:** 참여자가 최종으로 고른 사진과 전체 원본을 조회하는 API를 나눠, 인화 담당자와 참여자가 각각 필요한 목록만 받게 했습니다.

**3. 컨트롤러마다 흩어진 CORS 설정**
*   **해결:** 컨트롤러에 임시로 붙인 `@CrossOrigin(origins = "*")`을 지우고, 허용 출처를 지정한 전역 설정 하나로 모았습니다.

## 🚀 배포 및 코드
*   **배포:** 행사 때 프론트엔드는 Vercel, API는 별도 도메인의 서버로 운영했고, 행사 후 서버 운영을 종료했습니다.
*   **코드:** 백엔드는 비공개 저장소입니다. [프론트엔드 저장소(팀원 작업)](https://github.com/Coming-of-Age-Day-Photo-Booth/FE)
