---
title: 입출력과 사칙연산
order: 1
description: 출력에서 특수문자를 다루는 법, 같은 입력을 수와 문자열로 다르게 계산하는 법
problems:
  - { id: 2420, name: "사파리월드", tier: "Bronze V" }
  - { id: 5338, name: "마이크로소프트 로고", tier: "Bronze V" }
  - { id: 25083, name: "새싹", tier: "Bronze V" }
  - { id: 31403, name: "A + B - C", tier: "Bronze IV" }
  - { id: 15964, name: "이상한 기호", tier: "Bronze V" }
---

[← 코딩테스트 전체 목록](/coding-test/)

다루는 내용: 출력에서 특수문자를 다루는 법, 같은 입력을 수와 문자열로 다르게 계산하는 법. 문제 5개를 정리했습니다.

[2420 사파리월드](#boj-2420) · [5338 마이크로소프트 로고](#boj-5338) · [25083 새싹](#boj-25083) · [31403 A + B - C](#boj-31403) · [15964 이상한 기호](#boj-15964)

## 2420 사파리월드 {#boj-2420}

<span class="pf-tier">Bronze V</span> · [백준 2420번 문제 보기](https://www.acmicpc.net/problem/2420) · Java 11 · 2026.12.25 해결

**문제** 두 정수 N과 M을 한 줄로 받아 두 값의 차이 `|N - M|`을 출력합니다. 각 값은 -20억부터 20억까지입니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>2000000000 -2000000000</pre></div>
<div><p>출력 예시</p><pre>4000000000</pre></div>
</div>

**풀이** 두 값의 차이는 최대 40억이라 `int`(약 21억까지)에 담을 수 없습니다. 그래서 두 값을 `long`으로 읽고, `Math.abs`로 뺄셈 결과의 부호를 없앱니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException{
    	BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    	StringTokenizer st = new StringTokenizer(br.readLine());
    	
    	long n = Long.parseLong(st.nextToken());
    	long m = Long.parseLong(st.nextToken());
    	
    	System.out.print(Math.abs(n-m));
    }
}
```

**코드 설명**

- `StringTokenizer`로 한 줄에 함께 들어온 두 값을 나눕니다.
- `Long.parseLong`으로 읽어 `n - m`이 `long` 범위에서 계산되게 합니다.
- `Math.abs`는 음수면 부호를 바꿔 주므로 어느 쪽이 크든 같은 답이 나옵니다.

**시간 복잡도** 입력 두 개만 처리하므로 O(1)입니다.

## 5338 마이크로소프트 로고 {#boj-5338}

<span class="pf-tier">Bronze V</span> · [백준 5338번 문제 보기](https://www.acmicpc.net/problem/5338) · Java 11 · 2026.12.25 해결

**문제** 정해진 모양의 로고 그림을 그대로 출력합니다. 입력은 없습니다.

<div class="pf-io">
<div><p>출력</p><pre>       _.-;;-._
'-..-'|   ||   |
'-..-'|_.-;;-._|
'-..-'|   ||   |
'-..-'|_.-''-._|</pre></div>
</div>

**풀이** 그림을 다섯 줄로 나눠 한 줄씩 `println`으로 출력합니다.

```java
public class Main {
    public static void main(String[] args){
    	System.out.println("       _.-;;-._");
    	System.out.println("'-..-'|   ||   |");
    	System.out.println("'-..-'|_.-;;-._|");
    	System.out.println("'-..-'|   ||   |");
    	System.out.println("'-..-'|_.-''-._|");	
    }
}
```

**코드 설명**

- 그림에 쓰이는 작은따옴표는 자바 문자열 안에서 이스케이프 없이 그대로 쓸 수 있습니다.
- 첫 줄 앞의 공백과 세로줄 사이의 공백도 그림의 일부라 개수를 정확히 맞춰야 합니다.

**시간 복잡도** 입력에 따라 달라지는 것이 없어 O(1)입니다.

## 25083 새싹 {#boj-25083}

<span class="pf-tier">Bronze V</span> · [백준 25083번 문제 보기](https://www.acmicpc.net/problem/25083) · Java 11 · 2026.12.23 해결

**문제** 정해진 모양의 새싹 그림을 그대로 출력합니다. 입력은 없습니다.

<div class="pf-io">
<div><p>출력</p><pre>         ,r'"7
r`-_   ,'  ,/
 \. ". L_r'
   `~\/
      |
      |</pre></div>
</div>

**풀이** 그림을 한 줄씩 `println`으로 출력합니다. 핵심은 자바 문자열에서 특별한 뜻을 가진 문자를 **이스케이프**하는 것입니다.

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("         ,r'\"7");
        System.out.println("r`-_   ,'  ,/");
        System.out.println(" \\. \". L_r'");
        System.out.println("   `~\\/");
        System.out.println("      |");
        System.out.println("      |");
    }
}
```

**코드 설명**

- 큰따옴표는 문자열의 끝으로 읽히므로 `\"`로 씁니다.
- 백슬래시는 그 자체가 이스케이프 기호라 `\\`로 두 번 써야 화면에 하나가 나옵니다.
- 작은따옴표와 백틱은 문자열 안에서 그대로 써도 됩니다.
- 줄 앞의 공백도 그림의 일부라 개수를 정확히 맞춰야 합니다.

**시간 복잡도** 입력에 따라 달라지는 것이 없어 O(1)입니다.

## 31403 A + B - C {#boj-31403}

<span class="pf-tier">Bronze IV</span> · [백준 31403번 문제 보기](https://www.acmicpc.net/problem/31403) · Java 11 · 2026.12.24 해결

**문제** 세 정수를 받아, 먼저 수로 `A + B - C`를 계산하고, 다음으로 A와 B를 **문자열처럼 이어 붙인 값**에서 C를 뺀 결과를 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>12
5
2</pre></div>
<div><p>출력 예시</p><pre>15
123</pre></div>
</div>

**풀이** 입력을 문자열로 먼저 받아 두면 두 계산을 모두 할 수 있습니다. 정수로 바꾼 값은 첫 번째 계산에, 바꾸기 전 문자열은 두 번째 계산에 씁니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        String a = br.readLine();
        String b = br.readLine();
        String c = br.readLine();

        int numA = Integer.parseInt(a);
        int numB = Integer.parseInt(b);
        int numC = Integer.parseInt(c);

        // 1. 수로 계산: A + B - C
        System.out.println(numA + numB - numC);

        // 2. 문자열로 A, B를 이어 붙인 뒤 정수로 변환해 C를 뺌
        int ab = Integer.parseInt(a + b);
        System.out.println(ab - numC);
    }
}
```

**코드 설명**

- `a + b`는 `String`끼리의 `+`라서 덧셈이 아니라 이어 붙이기입니다. `"3" + "4"`는 `"34"`가 됩니다.
- 이어 붙인 문자열을 `Integer.parseInt`로 다시 정수로 바꾼 뒤 C를 뺍니다.
- A와 B는 각각 1,000 이하라 이어 붙여도 최대 8자리여서 `int` 범위를 넘지 않습니다.

**시간 복잡도** 입력 세 개만 처리하므로 O(1)입니다.

## 15964 이상한 기호 {#boj-15964}

<span class="pf-tier">Bronze V</span> · [백준 15964번 문제 보기](https://www.acmicpc.net/problem/15964) · Java 11 · 2026.12.28 해결

**문제** 두 정수 A와 B를 받아, 새로 정한 연산 `(A + B) × (A − B)`의 값을 출력합니다. A와 B는 1부터 100,000까지입니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>100000 1</pre></div>
<div><p>출력 예시</p><pre>9999999999</pre></div>
</div>

**풀이** 결과가 최대 약 100억 단위라 `int`(약 21억까지)를 넘습니다. 두 값을 처음부터 `long`으로 읽고 식을 그대로 계산합니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        
		StringTokenizer st = new StringTokenizer(br.readLine());
		
		long a = Long.parseLong(st.nextToken());
		long b = Long.parseLong(st.nextToken());
		
		long result = (a+b) * (a-b);
		
		System.out.print(result);
	}
}
```

**코드 설명**

- `Long.parseLong`으로 읽어 덧셈, 뺄셈, 곱셈이 모두 `long` 범위에서 계산됩니다.
- A가 B보다 작으면 `a-b`가 음수가 되고, 결과도 음수로 그대로 출력됩니다.

**시간 복잡도** 입력 두 개만 처리하므로 O(1)입니다.
