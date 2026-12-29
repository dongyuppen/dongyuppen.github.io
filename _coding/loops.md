---
title: 반복문
order: 3
description: 반복 횟수가 정해진 경우와 입력이 끝날 때까지 도는 경우, 출력 모아 두기
problems:
  - { id: 2739, name: "구구단", tier: "Bronze V" }
  - { id: 10950, name: "A+B - 3", tier: "Bronze V" }
  - { id: 2741, name: "N 찍기", tier: "Bronze V" }
  - { id: 2438, name: "별 찍기 - 1", tier: "Bronze V" }
  - { id: 10951, name: "A+B - 4", tier: "Bronze V" }
  - { id: 10952, name: "A+B - 5", tier: "Bronze V" }
  - { id: 25314, name: "코딩은 체육과목 입니다", tier: "Bronze V" }
  - { id: 25304, name: "영수증", tier: "Bronze IV" }
  - { id: 2439, name: "별 찍기 - 2", tier: "Bronze IV" }
  - { id: 11718, name: "그대로 출력하기", tier: "Bronze III" }
  - { id: 15552, name: "빠른 A+B", tier: "Bronze IV" }
  - { id: 10872, name: "팩토리얼", tier: "Bronze III" }
---

[← 코딩테스트 전체 목록](/coding-test/)

다루는 내용: 반복 횟수가 정해진 경우와 입력이 끝날 때까지 도는 경우, 출력 모아 두기. 문제 12개를 정리했습니다.

[2739 구구단](#boj-2739) · [10950 A+B - 3](#boj-10950) · [2741 N 찍기](#boj-2741) · [2438 별 찍기 - 1](#boj-2438) · [10951 A+B - 4](#boj-10951) · [10952 A+B - 5](#boj-10952) · [25314 코딩은 체육과목 입니다](#boj-25314) · [25304 영수증](#boj-25304) · [2439 별 찍기 - 2](#boj-2439) · [11718 그대로 출력하기](#boj-11718) · [15552 빠른 A+B](#boj-15552) · [10872 팩토리얼](#boj-10872)

## 2739 구구단 {#boj-2739}

<span class="pf-tier">Bronze V</span> · [백준 2739번 문제 보기](https://www.acmicpc.net/problem/2739) · Java 11 · 2025.09.06 해결

**문제** N을 받아 N단을 `N * i = 결과` 형식으로 1부터 9까지 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>7</pre></div>
<div><p>출력 예시</p><pre>7 * 1 = 7
7 * 2 = 14
7 * 3 = 21
7 * 4 = 28
7 * 5 = 35
7 * 6 = 42
7 * 7 = 49
7 * 8 = 56
7 * 9 = 63</pre></div>
</div>

**풀이** `for`문으로 1부터 9까지 돌며 문자열을 이어 붙여 출력합니다.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        if(n>=1 && n<=9){
        for(int i=1; i<=9; i++){
            System.out.println(n + " * " + i + " = " +n*i);
            }
        }
    }
}
```

**코드 설명**

- `n + " * " + i + " = " + n*i`에서 `n*i`는 `*`가 `+`보다 먼저 계산되므로 곱셈 결과가 붙습니다.
- `if(n>=1 && n<=9)`는 입력이 1~9로 정해져 있어 없어도 결과가 같습니다.

**시간 복잡도** 반복이 9번으로 고정되어 O(1)입니다.

**틀렸던 기록** 세 번 틀린 뒤 맞았습니다. 처음에는 곱하기 기호 자리에 `+`를 출력했고, 고친 뒤에도 `2*1=2`처럼 **공백 없이** 출력했습니다. 출력 형식은 공백까지 문제와 똑같아야 한다는 것을 확인했습니다.

## 10950 A+B - 3 {#boj-10950}

<span class="pf-tier">Bronze V</span> · [백준 10950번 문제 보기](https://www.acmicpc.net/problem/10950) · Java 11 · 2025.09.06 해결

**문제** 첫 줄에 테스트 케이스 수 T가 주어지고, 이어지는 T줄의 두 수 합을 각각 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>2
4 5
7 8</pre></div>
<div><p>출력 예시</p><pre>9
15</pre></div>
</div>

**풀이** T번 반복하면서 두 수를 읽고 바로 합을 출력합니다.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int T = sc.nextInt(); // 테스트 케이스 개수

        for (int i = 0; i < T; i++) {
            int A = sc.nextInt();
            int B = sc.nextInt();
            System.out.println(A + B);
        }
    }
}
```

**코드 설명**

- `Scanner.nextInt()`는 공백과 줄바꿈을 모두 구분자로 보고 다음 정수를 읽습니다.

**시간 복잡도** O(T)입니다.

## 2741 N 찍기 {#boj-2741}

<span class="pf-tier">Bronze V</span> · [백준 2741번 문제 보기](https://www.acmicpc.net/problem/2741) · Java 11 · 2026.12.22 해결

**문제** N(100,000 이하의 자연수)을 받아 1부터 N까지 한 줄에 하나씩 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>4</pre></div>
<div><p>출력 예시</p><pre>1
2
3
4</pre></div>
</div>

**풀이** `BufferedReader`로 N을 읽고 `for`문으로 출력합니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        int N = Integer.parseInt(br.readLine());

        for(int i=1; i<=N; i++) {
            System.out.println(i);
        }
    }
}
```

**코드 설명**

- `br.readLine()`은 문자열을 돌려주므로 `Integer.parseInt`로 정수로 바꿉니다.
- 참고: 줄마다 `println`을 부르면 출력 횟수가 그만큼 늘어납니다. 아래 문제들처럼 `StringBuilder`에 모아 한 번에 출력하면 더 빠릅니다.

**시간 복잡도** O(N)입니다.

## 2438 별 찍기 - 1 {#boj-2438}

<span class="pf-tier">Bronze V</span> · [백준 2438번 문제 보기](https://www.acmicpc.net/problem/2438) · Java 11 · 2026.12.22 해결

**문제** N을 받아 첫 줄에 별 1개, 둘째 줄에 2개, …, N번째 줄에 N개를 왼쪽 정렬로 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>4</pre></div>
<div><p>출력 예시</p><pre>*
**
***
****</pre></div>
</div>

**풀이** 이중 `for`문을 씁니다. 바깥 반복은 줄 번호, 안쪽 반복은 그 줄의 별 개수입니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        int N = Integer.parseInt(br.readLine());
        br.close();

        for(int i=1; i<=N; i++) {
            for(int j=1; j<=i; j++) {
                System.out.print("*");
            }
            System.out.print('\n'); // 줄 바꿈
        }
    }
}
```

**코드 설명**

- 안쪽 반복의 조건이 `j <= i`라서 줄 번호만큼 별이 찍힙니다.
- 한 줄을 다 찍으면 `'\n'`으로 줄을 바꿉니다.
- N은 첫 줄에서 한 번만 읽으므로 바로 `br.close()`를 했습니다.

**시간 복잡도** 별을 1+2+…+N개 찍으므로 O(N²)입니다.

## 10951 A+B - 4 {#boj-10951}

<span class="pf-tier">Bronze V</span> · [백준 10951번 문제 보기](https://www.acmicpc.net/problem/10951) · Java 11 · 2026.12.22 해결

**문제** 한 줄에 두 수가 주어지며, **입력이 끝날 때까지** 각 줄의 합을 출력합니다. 테스트 케이스 수는 알려 주지 않습니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>4 5
7 8</pre></div>
<div><p>출력 예시</p><pre>9
15</pre></div>
</div>

**풀이** `readLine()`은 더 읽을 줄이 없으면 `null`을 돌려줍니다. `null`이 나올 때까지 반복합니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String line;
        while ((line = reader.readLine()) != null) { // line에 입력 값(줄이 될 값)을 집어 넣고 한 줄씩 읽으며 반복.
            StringTokenizer parts = new StringTokenizer(line); // 줄을 공백으로 자르기
            System.out.println(Integer.parseInt(parts.nextToken()) + Integer.parseInt(parts.nextToken()));
        }
    }
}
```

**코드 설명**

- `while ((line = reader.readLine()) != null)`은 읽은 줄을 `line`에 담는 것과 끝인지 검사하는 것을 한 번에 합니다.
- `StringTokenizer`로 줄을 공백에서 잘라 두 수를 꺼냅니다.

**시간 복잡도** 줄 수를 T라 하면 O(T)입니다.

**틀렸던 기록** 첫 제출은 한 줄만 읽고 합을 출력해서 틀렸습니다. 입력이 몇 줄인지 주어지지 않는 문제에서는 끝(EOF)까지 반복해야 합니다.

## 10952 A+B - 5 {#boj-10952}

<span class="pf-tier">Bronze V</span> · [백준 10952번 문제 보기](https://www.acmicpc.net/problem/10952) · Java 11 · 2026.12.23 해결

**문제** 한 줄에 두 수가 주어지며 `0 0`이 나오면 끝납니다. 그전까지 각 줄의 합을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>4 5
7 8
0 0</pre></div>
<div><p>출력 예시</p><pre>9
15</pre></div>
</div>

**풀이** `while (true)`로 돌면서 `0 0`을 만나면 `break`합니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();

        while (true) {
            String line = br.readLine();
            if (line == null) break;

            StringTokenizer st = new StringTokenizer(line);
            int a = Integer.parseInt(st.nextToken());
            int b = Integer.parseInt(st.nextToken());

            if (a == 0 && b == 0) {
                break;
            }
            sb.append(a + b).append('\n');
        }

        System.out.print(sb);
    }
}
```

**코드 설명**

- 두 수가 모두 0인 줄은 종료 신호이므로 합을 출력하지 않습니다.
- `line == null` 검사를 함께 둬서, 종료 신호 없이 입력이 끝나도 멈춥니다.
- 결과를 `StringBuilder`에 모아 마지막에 한 번 출력합니다.

**시간 복잡도** 줄 수를 T라 하면 O(T)입니다.

## 25314 코딩은 체육과목 입니다 {#boj-25314}

<span class="pf-tier">Bronze V</span> · [백준 25314번 문제 보기](https://www.acmicpc.net/problem/25314) · Java 11 · 2026.12.23 해결

**문제** 4의 배수 N을 받아, N바이트 정수 자료형의 이름을 출력합니다. 4바이트마다 `long`이 하나씩 앞에 붙고 마지막은 `int`입니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>12</pre></div>
<div><p>출력 예시</p><pre>long long long int</pre></div>
</div>

**풀이** `long `을 N/4번 붙인 뒤 `int`를 붙입니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException{
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n / 4; i++) {
            sb.append("long ");
        }
        sb.append("int");

        System.out.println(sb.toString());
    }
}
```

**코드 설명**

- 문자열을 반복해서 이어 붙일 때는 `StringBuilder`를 써야 매번 새 문자열을 만들지 않습니다.
- `long ` 뒤의 공백까지 함께 붙여 단어 사이를 띄웁니다.

**시간 복잡도** O(N)입니다.

## 25304 영수증 {#boj-25304}

<span class="pf-tier">Bronze IV</span> · [백준 25304번 문제 보기](https://www.acmicpc.net/problem/25304) · Java 11 · 2026.12.24 해결

**문제** 영수증의 총액, 물건 종류 수, 각 물건의 가격과 개수를 받아, 계산한 합이 총액과 같으면 `Yes`, 다르면 `No`를 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>11000
2
3000 2
5000 1</pre></div>
<div><p>출력 예시</p><pre>Yes</pre></div>
</div>

**풀이** 물건을 하나씩 읽으며 `가격 × 개수`를 더한 뒤 총액과 비교합니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        long totalPrice = Long.parseLong(br.readLine().trim());
        int count = Integer.parseInt(br.readLine().trim());

        long sum = 0;
        for (int i = 0; i < count; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long price = Long.parseLong(st.nextToken());
            long quantity = Long.parseLong(st.nextToken());
            sum += price * quantity;
        }

        if (sum == totalPrice) {
            System.out.println("Yes");
        } else {
            System.out.println("No");
        }
    }
}
```

**코드 설명**

- 가격과 개수는 한 줄에 공백으로 주어져 `StringTokenizer`로 나눕니다.
- 문제의 범위에서는 `int`로도 충분하지만, 금액 계산이라 `long`을 썼습니다.
- `trim()`은 줄 앞뒤의 공백을 없애 `parseLong`이 실패하지 않게 합니다.

**시간 복잡도** 물건 종류 수를 N이라 하면 O(N)입니다.

## 2439 별 찍기 - 2 {#boj-2439}

<span class="pf-tier">Bronze IV</span> · [백준 2439번 문제 보기](https://www.acmicpc.net/problem/2439) · Java 11 · 2026.12.23 해결

**문제** 2438번과 같은 삼각형을 **오른쪽 정렬**로 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>4</pre></div>
<div><p>출력 예시</p><pre>   *
  **
 ***
****</pre></div>
</div>

**풀이** i번째 줄은 공백 `N - i`개 뒤에 별 `i`개입니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());

        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            sb.append(" ".repeat(n - i));
            sb.append("*".repeat(i));
            sb.append('\n');
        }
        System.out.print(sb);
    }
}
```

**코드 설명**

- `String.repeat(n)`(Java 11)은 문자열을 n번 반복한 새 문자열을 만듭니다. 안쪽 반복문이 필요 없습니다.
- 모든 줄을 `StringBuilder`에 모아 한 번에 출력합니다.

**시간 복잡도** 만드는 문자가 줄마다 N개라 O(N²)입니다.

**틀렸던 기록** 두 번 실패했습니다. 첫 번째는 `import` 문을 빠뜨려 **컴파일 에러**가 났습니다. 두 번째는 공백을 `" ".repeat(n-1)`로 써서 모든 줄의 공백이 같아져 **출력 형식 오류**가 났습니다. 줄마다 줄어들어야 하므로 `n - i`가 맞습니다.

## 11718 그대로 출력하기 {#boj-11718}

<span class="pf-tier">Bronze III</span> · [백준 11718번 문제 보기](https://www.acmicpc.net/problem/11718) · Java 11

**문제** 여러 줄의 입력을 받은 그대로 출력합니다. 줄 수는 알려 주지 않으며 최대 100줄, 한 줄은 100글자를 넘지 않습니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>Read until EOF
Java 11
zz</pre></div>
<div><p>출력 예시</p><pre>Read until EOF
Java 11
zz</pre></div>
</div>

**풀이** 몇 줄인지 모르므로 `readLine()`이 `null`을 돌려줄 때까지 읽으면서 바로 출력합니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line;
        
        while((line = br.readLine()) != null) {
        	System.out.println(line);
        }
	}
}
```

**코드 설명**

- `while ((line = br.readLine()) != null)`은 읽은 줄을 `line`에 담고 끝인지 함께 검사합니다.
- `readLine()`은 줄바꿈 문자를 뺀 내용을 돌려주므로 `println`으로 줄바꿈을 다시 붙입니다.

**시간 복잡도** 입력 전체 글자 수에 비례합니다.

## 15552 빠른 A+B {#boj-15552}

<span class="pf-tier">Bronze IV</span> · [백준 15552번 문제 보기](https://www.acmicpc.net/problem/15552) · Java 11

**문제** 테스트 케이스 개수 T(최대 100만)를 받고, 이어지는 T줄마다 두 정수의 합을 한 줄씩 출력합니다. 두 수는 1부터 1,000까지입니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>3
2 3
1000 999
7 8</pre></div>
<div><p>출력 예시</p><pre>5
1999
15</pre></div>
</div>

**풀이** 줄이 최대 100만 개라 한 줄씩 `Scanner`로 읽고 `println`으로 찍으면 느립니다. `BufferedReader`로 읽고, 결과는 `StringBuilder`에 모았다가 한 번에 출력합니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
		
		int count = Integer.parseInt(br.readLine());
		
		StringBuilder sb = new StringBuilder();
		
		for (int k = 0; k < count; k++) {
		    StringTokenizer st = new StringTokenizer(br.readLine());
		    sb.append(Integer.parseInt(st.nextToken()) + Integer.parseInt(st.nextToken())).append('\n');
		}
		System.out.println(sb);
	}
}
```

**코드 설명**

- `BufferedReader`는 입력을 덩어리로 미리 읽어 두어 한 줄씩 읽는 비용이 작습니다.
- 줄마다 `StringTokenizer`로 두 수를 나눠 더하고, 합과 줄바꿈을 `StringBuilder`에 붙입니다.
- 출력 호출은 반복이 끝난 뒤 한 번뿐입니다.

**시간 복잡도** 테스트 케이스 수를 T라 하면 O(T)입니다.

## 10872 팩토리얼 {#boj-10872}

<span class="pf-tier">Bronze III</span> · [백준 10872번 문제 보기](https://www.acmicpc.net/problem/10872) · Java 11

**문제** 0 이상 12 이하의 정수 N을 받아 N!(1부터 N까지의 곱)을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>6</pre></div>
<div><p>출력 예시</p><pre>720</pre></div>
</div>

**풀이** 1에서 시작해 1부터 N까지 차례로 곱합니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
		
		int n = Integer.parseInt(br.readLine());
		
		int fac = 1;
		
		for(int i=1; i<=n; i++) {
			fac *= i;
		}
		System.out.print(fac);
	}
}
```

**코드 설명**

- `fac`의 처음 값이 1이라, N이 0이면 반복문을 한 번도 돌지 않고 1이 출력됩니다.
- 12!은 479,001,600으로 `int` 범위 안입니다. 13!부터는 `int`를 넘지만 N은 12까지입니다.

**시간 복잡도** N번 곱하므로 O(N)입니다.
