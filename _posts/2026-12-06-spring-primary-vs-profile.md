---
title: "로컬에서 진짜 푸시가 나갈 뻔했다: @Primary 대신 @Profile로 상호 배타 만들기"
date: 2026-12-06 00:19:00 +0900
description: "더미 구현의 @Primary가 주석 처리된 탓에 로컬에서도 실제 FCM 구현체가 선택되던 문제를 발견하고, @Profile로 후보를 항상 하나만 남기도록 바꾼 과정입니다."
categories: [기술 블로그, Spring]
tags: [Spring Boot, DI, "@Primary", "@Profile", FCM]
topic: API·설계·성능
hidden: true
---

> **프로젝트:** [크루윙(Crewing)](/posts/crewing/) · **쓰인 기술:** Java 21, Spring Boot 3.3, Firebase FCM

## 상황

로컬 개발 환경(`local` 프로필)에서는 **로그만 남기고 실제 푸시는 나가지 않아야** 했습니다. 그래서 `FcmSender` 인터페이스에 구현체를 둘 두었습니다.

- `FirebaseFcmSender`: 실제 Firebase FCM API 호출
- `NoopFcmSender`: 로그만 남기는 더미

## 문제

코드를 점검하다 보니 더미 구현인 `NoopFcmSender`에 있어야 할 **`@Primary`가 주석 처리**되어 있었습니다. 그런데 `FirebaseFcmSender` 쪽에는 `@Primary`가 붙어 있어서, 어느 프로필에서든 **`@Primary`가 붙은 실제 구현체가 우선 선택**되었습니다. 즉 로컬에서도 실제 Firebase를 호출하도록 배선된 상태였습니다.

## 해결

우선순위로 해결하지 않고, **후보가 항상 하나만 남도록** 바꿨습니다.

```java
// 예시(단순화) - 실제 클래스 구성의 요지만 옮김
@Profile("local")
class NoopFcmSender implements FcmSender { ... }

@Profile("!local")
class FirebaseFcmSender implements FcmSender { ... }
```

`@Primary` 기반의 우선순위 방식 자체를 제거해, 어느 프로필에서도 `FcmSender` 후보가 정확히 하나만 존재하게 했습니다.

## 왜 `@Primary`보다 `@Profile`인가

`@Primary`는 "후보가 여러 개 있어도 이걸 고르라"는 선언입니다. 그래서 어느 한쪽의 어노테이션이 바뀌거나 주석 처리되어도 **애플리케이션은 아무 오류 없이 기동**합니다. 반면 `@Profile`로 서로 배타적으로 만들면, 후보가 0개이거나 2개 이상일 때 **기동 시점에 바로 실패**합니다. 조용히 잘못 동작하는 것보다 시끄럽게 실패하는 쪽이 안전합니다.

## 확인하지 못한 것

- 로컬에서 실제로 푸시가 발송된 사실은 확인하지 못했습니다. 코드 점검에서 **그렇게 배선되어 있음**을 발견한 것이고, 발견 이후 수정했습니다.

## 배운 것

외부로 부작용(푸시, 결제, 메일)이 나가는 구현체는 **"어느 환경에서 무엇이 선택되는가"** 를 우선순위가 아니라 구조로 보장하는 편이 안전합니다.
