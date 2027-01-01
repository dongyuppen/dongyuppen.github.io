---
title: 수학
order: 7
description: 나머지와 올림 나눗셈으로 식 세우기, 소수 판별, 피타고라스 정리
problems:
  - { id: 4153, name: "직각삼각형", tier: "Bronze III" }
  - { id: 10250, name: "ACM 호텔", tier: "Bronze III" }
  - { id: 30802, name: "웰컴 키트", tier: "Bronze III" }
  - { id: 1978, name: "소수 찾기", tier: "Bronze II" }
---

[← 코딩테스트 전체 목록](/coding-test/)

다루는 내용: 나머지와 올림 나눗셈으로 식 세우기, 소수 판별, 피타고라스 정리. 문제 4개를 정리했습니다.

[4153 직각삼각형](#boj-4153) · [10250 ACM 호텔](#boj-10250) · [30802 웰컴 키트](#boj-30802) · [1978 소수 찾기](#boj-1978)

## 4153 직각삼각형 {#boj-4153}

<span class="pf-tier">Bronze III</span> · [백준 4153번 문제 보기](https://www.acmicpc.net/problem/4153) · Java 11 · 2026.12.29 해결

**문제** 세 변의 길이가 한 줄에 하나의 삼각형씩 주어지고 `0 0 0`이 나오면 끝납니다. 삼각형마다 직각삼각형이면 `right`, 아니면 `wrong`을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>9 12 15
17 8 15
4 5 6
0 0 0</pre></div>
<div><p>출력 예시</p><pre>right
right
wrong</pre></div>
</div>

**풀이** 세 길이를 정렬해 가장 큰 값을 빗변으로 두고, 나머지 두 변의 제곱 합이 빗변의 제곱과 같은지 확인합니다. 예시의 둘째 줄은 정렬하면 8, 15, 17이고 64 + 225 = 289라 직각삼각형입니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.Arrays;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException{
    	BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();

        while (true) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int[] sides = new int[3];
            sides[0] = Integer.parseInt(st.nextToken());
            sides[1] = Integer.parseInt(st.nextToken());
            sides[2] = Integer.parseInt(st.nextToken());

            if (sides[0] == 0 && sides[1] == 0 && sides[2] == 0) {
                break;
            }

            Arrays.sort(sides); // 작은 수부터 큰 수로 자동 정렬. 즉 a에는 가장 작은 값, b는 중간 값, c는 가장 큰 값이 들어감.

            long a = sides[0];
            long b = sides[1];
            long c = sides[2];

            if (a * a + b * b == c * c) {
                sb.append("right\n");
            } else {
                sb.append("wrong\n");
            }
        }

        System.out.print(sb);
    }
}
```

**코드 설명**

- `while (true)`로 읽다가 세 값이 모두 0이면 `break`합니다.
- `Arrays.sort(sides)`로 정렬하므로 입력 순서와 상관없이 마지막 값이 가장 긴 변입니다.
- 변이 30,000 미만이라 제곱 합은 `int` 범위 안이지만, 코드는 `long`으로 옮겨 계산합니다.
- 결과를 `StringBuilder`에 모았다가 한 번에 출력합니다.

**시간 복잡도** 삼각형 하나는 O(1)이라, T개를 처리하면 O(T)입니다.

## 10250 ACM 호텔 {#boj-10250}

<span class="pf-tier">Bronze III</span> · [백준 10250번 문제 보기](https://www.acmicpc.net/problem/10250) · Java 11 · 2026.12.29 해결

**문제** H층에 층마다 방이 W개인 호텔에서, 손님은 엘리베이터에서 가까운 방부터 받고 거리가 같으면 아래층부터 받습니다. N번째 손님의 방 번호(층 뒤에 두 자리 호수)를 테스트 케이스마다 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>3
5 8 12
4 6 4
12 3 25</pre></div>
<div><p>출력 예시</p><pre>203
401
103</pre></div>
</div>

**풀이** 같은 호수를 1층부터 H층까지 채운 뒤 다음 호수로 넘어갑니다. 그래서 층은 `n % h`, 호수는 `n / h + 1`이고, 나머지가 0이면 꼭대기 층의 `n / h`호입니다. 예시의 첫 줄은 12 = 5 × 2 + 2라 2층 3호입니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.Arrays;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException{
    	BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();

        int t = Integer.parseInt(br.readLine());

        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int h = Integer.parseInt(st.nextToken());
            int w = Integer.parseInt(st.nextToken());
            int n = Integer.parseInt(st.nextToken());

            int room;
            if (n % h == 0) {
                room = (h * 100) + (n / h);
            } else {
                room = ((n % h) * 100) + ((n / h) + 1);
            }

            sb.append(room).append('\n');
        }

        System.out.print(sb);
    }
}
```

**코드 설명**

- `while (t-- > 0)`으로 테스트 케이스 수만큼 반복합니다.
- `n % h == 0`인 경우를 따로 처리해 0층이 나오지 않게 합니다.
- `층 * 100 + 호수`로 만들면 1~9호가 `01`~`09`처럼 두 자리가 됩니다.
- `w`는 입력으로 읽지만 방 번호 계산에는 쓰지 않습니다.

**시간 복잡도** 테스트 케이스 하나는 O(1)이라, T개를 처리하면 O(T)입니다.

## 30802 웰컴 키트 {#boj-30802}

<span class="pf-tier">Bronze III</span> · [백준 30802번 문제 보기](https://www.acmicpc.net/problem/30802) · Java 11 · 2026.12.30 해결

**문제** 참가자 N명, 티셔츠 6개 사이즈의 신청자 수, 티셔츠 묶음 크기 T와 펜 묶음 크기 P가 주어집니다. 티셔츠는 사이즈별 T장 묶음으로만 사며 남아도 됩니다. 펜은 P자루 묶음과 낱개로 정확히 N자루를 맞춥니다. 티셔츠의 최소 묶음 수와, 펜의 최대 묶음 수와 낱개 수를 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>40
0 7 12 13 8 0
6 9</pre></div>
<div><p>출력 예시</p><pre>9
4 4</pre></div>
</div>

**풀이** 티셔츠는 사이즈마다 `신청자 수 / T`를 올림해 더하고, 펜은 `N / P`묶음에 `N % P`자루를 낱개로 삽니다. 예시의 티셔츠는 0 + 2 + 2 + 3 + 2 + 0 = 9묶음이고, 펜은 40 = 9 × 4 + 4입니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.Arrays;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException{
    	BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        long N = Long.parseLong(br.readLine().trim());

        long[] sizes = new long[6];
        StringTokenizer st = new StringTokenizer(br.readLine());
        for (int i = 0; i < 6; i++) {
            sizes[i] = Long.parseLong(st.nextToken());
        }

        st = new StringTokenizer(br.readLine());
        long T = Long.parseLong(st.nextToken());
        long P = Long.parseLong(st.nextToken());


        //티셔츠는 묶음 단위로만 살 수 있어서 남더라도 올림 계산을 하고, 펜은 묶음으로 최대로 산 뒤 남은 개수만 낱개로 산다.
        long tBundles = 0;
        for (int i = 0; i < 6; i++) {
            if (sizes[i] == 0) continue;
            tBundles += (sizes[i] + T - 1) / T;
        }
        
        long pBundles = N / P;
        long pSingles = N % P;

        System.out.println(tBundles);
        System.out.println(pBundles + " " + pSingles);
    }
}
```

**코드 설명**

- `(sizes[i] + T - 1) / T`는 정수 나눗셈만으로 올림을 계산합니다.
- 신청자가 0명인 사이즈는 `continue`로 건너뜁니다.
- 값이 10억까지 들어오므로 `long`으로 받습니다.

**시간 복잡도** 사이즈가 6개로 고정되어 O(1)입니다.

## 1978 소수 찾기 {#boj-1978}

<span class="pf-tier">Bronze II</span> · [백준 1978번 문제 보기](https://www.acmicpc.net/problem/1978) · Java 11 · 2026.12.30 해결

**문제** N개의 자연수(1,000 이하)가 주어집니다. 이 가운데 소수가 몇 개인지 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>6
2 4 9 11 1 997</pre></div>
<div><p>출력 예시</p><pre>3</pre></div>
</div>

**풀이** 수마다 2부터 제곱근까지 나누어떨어지는 수가 있는지 확인합니다. 예시에서 소수는 2, 11, 997이라 답은 3입니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        
        int N = Integer.parseInt(br.readLine());
        StringTokenizer st = new StringTokenizer(br.readLine());
        
        int count = 0;
        for (int i = 0; i < N; i++) {
            int num = Integer.parseInt(st.nextToken());
            if (isPrime(num)) {
                count++;
            }
        }
        
        System.out.println(count);
    }

    public static boolean isPrime(int x) {
        if (x < 2) {
            return false;
        }
        for (int d = 2; d * d <= x; d++) { //d가 2부터 d의 제곱이 x보다 작거나 같을때까지 반복.
            if (x % d == 0) {
                return false;
            }
        }
        return true;
    }
}
```

**코드 설명**

- `isPrime`은 2보다 작은 수를 먼저 `false`로 돌려보내 1을 제외합니다.
- `d * d <= x`까지만 나눕니다. 약수는 짝을 이루므로 합성수라면 제곱근 이하의 약수가 있습니다.
- `<=`라서 9처럼 제곱수인 경우도 3에서 걸립니다.

**시간 복잡도** 수의 최댓값을 M이라 하면 O(N√M)입니다.
