---
title: "이관 런북의 함정 세 가지: single-transaction, GTID, 그리고 ps에 보이는 비밀번호"
date: 2026-09-12 21:00:00 +0900
description: "운영 DB 이관 리허설과 실행 중 백업 명령의 일관성 문제, RDS GTID 권한 오류, 비밀번호 노출을 발견하고 런북에 반영한 기록입니다."
categories: [기술 블로그, DB·마이그레이션]
tags: [MySQL, mysqldump, RDS, GTID, 런북, 마이그레이션]
topic: 데이터·DB
hidden: true
---

> **프로젝트:** [크루윙(Crewing)](/posts/crewing/) · **쓰인 기술:** MySQL(RDS), mysqldump, Python

## 이관을 두 단계로 나눈 이유

- **1단계:** 레거시 스키마의 운영 DB를 Flyway로 관리되는 신규 스키마(V0~V20)에 맞춰 정합성을 보정하며 이관
- **2단계:** 이관된 `crew_schedule`(레거시)을 신규 `calendar_events` 구조로 변환

단계마다 `--dry-run`과 `--execute`를 분리한 CLI로 만들어, **모의 실행으로 먼저 결과를 본 뒤** 실제 실행을 하도록 했습니다.

신규 `calendar_events.id`는 기존 `crew_schedule.id`(bigint)를 그대로 쓸 수 없어 **ULID로 새로 채번**했습니다. `schedule_type → category` 매핑(예: `FLT` + `dh=true` → `DEADHEAD`, `SHOWUP` → `BRIEFING`)은 서비스 코드(`CrewScheduleQueryService`)를 직접 읽고 부작용이 없는지 확인한 뒤 확정했습니다.

## 실행 전에 다시 돌려 본 것

리허설 이후에도 운영 DB는 계속 라이브로 쓰이고 있어서, 사용자는 +250여 명, `crew_schedule`은 +10만여 건이 늘어 있었습니다. 이 상태를 반영해 1·2단계를 실제 `--execute`로 다시 실행했고, 그 과정에서 런북의 문제 세 가지를 발견했습니다.

### 1. 백업에 `--single-transaction`이 빠져 있었다

런북의 백업 명령에 이 옵션이 없어서, **덤프 도중 데이터가 바뀌면 테이블마다 다른 시점이 섞인 덤프**가 만들어질 수 있었습니다. 옵션을 추가했습니다.

### 2. RDS에서 `FLUSH TABLES WITH READ LOCK`이 막혔다 (오류 1045)

RDS는 GTID를 쓰는데, 일반 권한으로는 전역 읽기 잠금이 거부됐습니다. 덤프에 `--set-gtid-purged=OFF`를 주어 해결했습니다.

### 3. 비밀번호가 `ps`에 보인다

비밀번호를 명령줄 인자로 넘기면 같은 서버의 다른 사용자가 `ps`로 볼 수 있습니다. 환경변수 `MYSQL_PWD` 방식으로 바꿨습니다.

세 가지 모두 런북에 반영했습니다.

## 확인하지 못한 것

- 롤백(이관 취소) 절차를 실제로 실행해 본 기록은 이 글에서 다루지 않습니다.

## 배운 것

런북은 **한 번 쓰고 끝나는 문서가 아니라, 실제로 돌려 보며 고치는 문서**였습니다. 리허설에서 통과한 명령도 실제 환경(RDS의 권한, 라이브로 변하는 데이터)에서는 다르게 동작했습니다.
