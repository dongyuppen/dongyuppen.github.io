---
title: 조건문
order: 2
description: 범위 비교, 여러 조건을 묶는 순서, 시간 계산에서의 자리 내림
problems:
  - { id: 1330, name: "두 수 비교하기", tier: "Bronze V" }
  - { id: 9498, name: "시험 성적", tier: "Bronze V" }
  - { id: 2753, name: "윤년", tier: "Bronze V" }
  - { id: 14681, name: "사분면 고르기", tier: "Bronze V" }
  - { id: 2884, name: "알람 시계", tier: "Bronze III" }
  - { id: 2525, name: "오븐 시계", tier: "Bronze III" }
  - { id: 2480, name: "주사위 세개", tier: "Bronze IV" }
  - { id: 2754, name: "학점계산", tier: "Bronze III" }
---

[← 코딩테스트 전체 목록](/coding-test/)

다루는 내용: 범위 비교, 여러 조건을 묶는 순서, 시간 계산에서의 자리 내림. 문제 8개를 정리했습니다.

[1330 두 수 비교하기](#boj-1330) · [9498 시험 성적](#boj-9498) · [2753 윤년](#boj-2753) · [14681 사분면 고르기](#boj-14681) · [2884 알람 시계](#boj-2884) · [2525 오븐 시계](#boj-2525) · [2480 주사위 세개](#boj-2480) · [2754 학점계산](#boj-2754)

## 1330 두 수 비교하기 {#boj-1330}

<span class="pf-tier">Bronze V</span> · [백준 1330번 문제 보기](https://www.acmicpc.net/problem/1330) · C# · 2020.12.10 해결

**문제** 두 정수 A, B를 비교해 A가 크면 `>`, 작으면 `<`, 같으면 `==`를 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>12 30</pre></div>
<div><p>출력 예시</p><pre>&lt;</pre></div>
</div>

**풀이** 크다, 작다, 그 외의 순서로 나눠 판단합니다.

```csharp
using System;

namespace BaekJoonAlgoTest
{
    class Program
    {
        static void Main(string[] args)
        {
            string s = Console.ReadLine();
            string[] ss = s.Split();

            int a = int.Parse(ss[0]);
            int b = int.Parse(ss[1]);

            if (a>b)
            {
                Console.WriteLine(">");
            }
            else if (a<b)
            {
                Console.WriteLine("<");
            }
            else
                Console.WriteLine("==");
        }
    }
}
```

**코드 설명**

- `if`와 `else if`를 통과하지 못하면 두 수가 같은 경우이므로 `else`에서 `==`를 출력합니다.
- `Console.ReadLine()`으로 한 줄을 읽고 `Split()`으로 공백을 기준으로 나눈 뒤 `int.Parse`로 정수로 바꿉니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 9498 시험 성적 {#boj-9498}

<span class="pf-tier">Bronze V</span> · [백준 9498번 문제 보기](https://www.acmicpc.net/problem/9498) · Java 11 · 2025.09.02 해결

**문제** 점수를 받아 90점 이상은 A, 80점 이상은 B, 70점 이상은 C, 60점 이상은 D, 나머지는 F를 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>85</pre></div>
<div><p>출력 예시</p><pre>B</pre></div>
</div>

**풀이** 높은 점수부터 `if - else if`로 차례로 검사합니다.

```java
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int score = sc.nextInt();

        if (score >= 90) {
            System.out.println("A");
        } else if (score >= 80) {
            System.out.println("B");
        } else if (score >= 70) {
            System.out.println("C");
        } else if (score >= 60) {
            System.out.println("D");
        } else {
            System.out.println("F");
        }

        sc.close();
    }
}
```

**코드 설명**

- 앞 조건에서 걸러지기 때문에 `score >= 80` 하나만 써도 "80 이상 90 미만"이 됩니다. 위쪽 경계를 다시 적지 않아도 됩니다.
- `sc.close()`로 다 쓴 `Scanner`를 닫았습니다.

**시간 복잡도** O(1)입니다.

## 2753 윤년 {#boj-2753}

<span class="pf-tier">Bronze V</span> · [백준 2753번 문제 보기](https://www.acmicpc.net/problem/2753) · Java 11 · 2025.09.02 해결

**문제** 연도가 윤년이면 1, 아니면 0을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>2024</pre></div>
<div><p>출력 예시</p><pre>1</pre></div>
</div>

**풀이** 윤년 규칙을 한 줄의 논리식으로 옮깁니다. 4의 배수이면서 100의 배수가 아니거나, 400의 배수이면 윤년입니다.

```java
import java.util.*;
public class Main {

    public static void main(String[] args) {
        // TODO Auto-generated method stub

        Scanner sc = new Scanner(System.in);

        int year = sc.nextInt();

        if((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
            System.out.print("1");
        }
        else {
            System.out.print("0");
        }

    }

}
```

**코드 설명**

- `&&`(그리고)로 묶은 부분을 괄호로 감싸 먼저 판단하게 하고, `||`(또는)로 400의 배수를 더했습니다.
- 예를 들어 2000년은 400의 배수라 윤년이고, 1900년은 100의 배수이지만 400의 배수가 아니라 평년입니다.

**시간 복잡도** O(1)입니다.

## 14681 사분면 고르기 {#boj-14681}

<span class="pf-tier">Bronze V</span> · [백준 14681번 문제 보기](https://www.acmicpc.net/problem/14681) · Java 11 · 2025.09.06 해결

**문제** 좌표 (x, y)가 몇 번째 사분면에 있는지 출력합니다. x와 y는 0이 아닙니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>-3
7</pre></div>
<div><p>출력 예시</p><pre>2</pre></div>
</div>

**풀이** x와 y의 부호 조합 네 가지를 `else if`로 나눕니다.

```java
import java.util.*;
public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        int y = sc.nextInt();

        if(x>0 && y>0){
            System.out.println("1");
        }

        else if(x<0 && y>0){
            System.out.println("2");
        }

        else if(x<0 && y<0){
            System.out.println("3");
        }

        else if(x>0 && y<0){
            System.out.println("4");
        }
    }
}
```

**코드 설명**

- (+, +)는 1, (−, +)는 2, (−, −)는 3, (+, −)는 4사분면입니다.
- 0이 입력되지 않으므로 네 조건이 모든 경우를 덮습니다.

**시간 복잡도** O(1)입니다.

## 2884 알람 시계 {#boj-2884}

<span class="pf-tier">Bronze III</span> · [백준 2884번 문제 보기](https://www.acmicpc.net/problem/2884) · Java 11 · 2025.09.06 해결

**문제** 알람 시각(시, 분)을 받아 45분 앞당긴 시각을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>7 20</pre></div>
<div><p>출력 예시</p><pre>6 35</pre></div>
</div>

**풀이** 분이 45보다 작으면 시에서 한 시간을 빌려 온 뒤 45를 뺍니다.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int H = sc.nextInt();
        int M = sc.nextInt();

        // 45분을 빼야 하므로 M < 45일 경우 처리 필요
        if (M < 45) {
            H -= 1; // 한 시간 줄이고
            M += 60; // 60분 더해서 음수 방지
        }
        M -= 45;

        if (H < 0) { // 시간이 음수가 되면 23시로 되돌림
            H = 23;
        }

        System.out.println(H + " " + M);
    }
}
```

**코드 설명**

- `M < 45`이면 `H`를 1 줄이고 `M`에 60을 더합니다. 그래야 빼도 분이 음수가 되지 않습니다.
- 0시에서 한 시간을 빌리면 `H`가 −1이 되므로 23시로 바꿉니다.

**시간 복잡도** O(1)입니다.

## 2525 오븐 시계 {#boj-2525}

<span class="pf-tier">Bronze III</span> · [백준 2525번 문제 보기](https://www.acmicpc.net/problem/2525) · Java 11 · 2025.09.06 해결

**문제** 현재 시각과 요리에 필요한 시간(분)을 받아 요리가 끝나는 시각을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>17 50
25</pre></div>
<div><p>출력 예시</p><pre>18 15</pre></div>
</div>

**풀이** 시와 분을 **모두 분으로 바꿔 더한 뒤** 다시 시와 분으로 나눕니다.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int A = sc.nextInt(); // 현재 시
        int B = sc.nextInt(); // 현재 분
        int C = sc.nextInt(); // 요리 시간 (분)

        // 총 분으로 변환
        int totalMinutes = A * 60 + B + C;

        // 24시간은 1440분
        int hour = (totalMinutes / 60) % 24;
        int minute = totalMinutes % 60;

        System.out.println(hour + " " + minute);
    }
}
```

**코드 설명**

- `totalMinutes / 60`이 시, `totalMinutes % 60`이 분입니다.
- 시에 `% 24`를 해서 자정을 넘기는 경우를 처리합니다.
- 바로 위 2884 알람 시계와 달리, 받아내림이나 받아올림을 조건문으로 나눌 필요가 없습니다.

**시간 복잡도** O(1)입니다.

## 2480 주사위 세개 {#boj-2480}

<span class="pf-tier">Bronze IV</span> · [백준 2480번 문제 보기](https://www.acmicpc.net/problem/2480) · Java 11 · 2025.09.06 해결

**문제** 주사위 세 개의 눈을 받아 규칙에 따라 상금을 계산합니다. 셋이 같으면 10,000원 + 눈×1,000원, 둘이 같으면 1,000원 + 같은 눈×100원, 모두 다르면 가장 큰 눈×100원입니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>5 2 5</pre></div>
<div><p>출력 예시</p><pre>1500</pre></div>
</div>

**풀이** 경우가 좁은 것부터(셋이 같음 → 둘이 같음 → 모두 다름) 검사합니다.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();

        int prize = 0;

        if (a == b && b == c) { // 같은 눈 3개
            prize = 10000 + a * 1000;
        } else if (a == b || a == c) { // 같은 눈 2개 (a 기준)
            prize = 1000 + a * 100;
        } else if (b == c) { // 같은 눈 2개 (b 기준)
            prize = 1000 + b * 100;
        } else { // 모두 다른 눈
            int max = Math.max(a, Math.max(b, c));
            prize = max * 100;
        }

        System.out.println(prize);
    }
}
```

**코드 설명**

- 셋이 같은 경우를 먼저 걸러야, 뒤의 "둘이 같음" 조건에 함께 걸리지 않습니다.
- 둘이 같을 때 `a`가 포함되면 같은 눈이 `a`이고, `b == c`이면 `b`입니다. 그래서 분기를 둘로 나눴습니다.
- 모두 다르면 `Math.max`를 두 번 겹쳐 셋 중 최댓값을 구합니다.

**시간 복잡도** O(1)입니다.

## 2754 학점계산 {#boj-2754}

<span class="pf-tier">Bronze III</span> · [백준 2754번 문제 보기](https://www.acmicpc.net/problem/2754) · Java 11

**문제** `A+`, `B0`, `F` 같은 학점 문자를 받아 4.3 만점 평점으로 바꿔 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>B0</pre></div>
<div><p>출력 예시</p><pre>3.0</pre></div>
</div>

**풀이** 학점과 평점이 하나씩 짝지어지므로 `switch`로 문자열을 비교해 값을 고릅니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String grade = br.readLine().trim();

        double score = 0.0;
        switch (grade) {
            case "A+": score = 4.3; break;
            case "A0": score = 4.0; break;
            case "A-": score = 3.7; break;
            case "B+": score = 3.3; break;
            case "B0": score = 3.0; break;
            case "B-": score = 2.7; break;
            case "C+": score = 2.3; break;
            case "C0": score = 2.0; break;
            case "C-": score = 1.7; break;
            case "D+": score = 1.3; break;
            case "D0": score = 1.0; break;
            case "D-": score = 0.7; break;
            case "F":  score = 0.0; break;
        }

        System.out.println(score);
	}
}
```

**코드 설명**

- `switch`는 `String` 값도 비교할 수 있어, 학점 13가지를 `case`로 나열합니다.
- 각 `case` 끝의 `break`가 없으면 아래 `case`까지 이어서 실행됩니다.
- `score`가 `double`이라 `println`이 `3.0`, `0.0`처럼 소수점 한 자리를 붙여 출력합니다.

**시간 복잡도** 비교 대상이 13가지로 정해져 있어 O(1)입니다.
