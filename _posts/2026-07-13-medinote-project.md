---
title: "MediNote: QR코드 기반 사전 진료 연동 시스템"
date: 2026-07-13 15:00:00 +0900
last_modified_at: 2026-12-08 11:00:00 +0900
categories: [프로젝트, 개인 프로젝트]
tags: [Java, Spring Boot, MySQL, AWS, React]
mermaid: true
---

## 💡 프로젝트 개요
QR코드를 기반으로 작동하는 사전 진료 연동 시스템입니다. 환자가 상세 증상을 기록해 두고, QR 스캔을 가정한 화면에서 병원을 선택하면 그 병원의 대시보드로 문진 데이터가 전달됩니다. 실제 QR 코드 인식은 구현하지 않았습니다. 기존 수기 문진표의 비효율성을 개선하고 데이터 누락을 방지하는 것을 목표로 개발했습니다.

## 🛠 사용 기술
*   **Backend:** Java 21, Spring Boot 4, Spring Data JPA, OpenPDF
*   **Frontend:** React, Tailwind CSS
*   **Database:** MySQL
*   **Infrastructure:** AWS (EC2, RDS)

## 🏗 서비스 아키텍처

```mermaid
flowchart TB
    P["환자 웹<br/>React"] -->|REST| API
    H["병원 대시보드<br/>React"] -->|REST| API
    API["Spring Boot API<br/>회원 · 증상 기록 · 병원 접수 · PDF"]
    API -->|JPA| DB[("MySQL")]
    CSV["hospitals.csv"] -->|"병원 목록 적재"| API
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

## 📌 핵심 기여도
*   환자의 증상 기록을 등록·조회하는 REST API 설계 및 구현
*   환자·의료진 역할 분리와 병원 대시보드 구현
*   QR 스캔을 가정한 접수 흐름을 위한 데이터 모델링 (증상 기록 · 병원 · 접수)

## 🔧 구현 포인트
*   **병원 데이터 연동:** 경기도 성남시 병의원 목록(CSV)을 서버에 적재해, 환자가 검색한 병원을 골라 문진을 보낼 수 있게 했습니다.
*   **여러 기록 한 번에 전송:** 쌓아 둔 증상 기록 중 필요한 것만 골라 한 번에 접수합니다.
*   **문진 PDF:** 의료진이 접수한 문진을 OpenPDF로 만든 문서로 열어 볼 수 있습니다.
