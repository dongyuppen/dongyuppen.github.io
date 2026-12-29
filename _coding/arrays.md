---
title: 1차원 배열
order: 4
description: 배열에 담아 최솟값·최댓값과 위치 찾기, 조건에 맞는 값 고르기
problems:
  - { id: 10871, name: "X보다 작은 수", tier: "Bronze V" }
  - { id: 10818, name: "최소, 최대", tier: "Bronze III" }
  - { id: 2562, name: "최댓값", tier: "Bronze III" }
  - { id: 2475, name: "검증수", tier: "Bronze V" }
  - { id: 5597, name: "과제 안 내신 분..?", tier: "Bronze III" }
  - { id: 10807, name: "개수 세기", tier: "Bronze V" }
---

[← 코딩테스트 전체 목록](/coding-test/)

다루는 내용: 배열에 담아 최솟값·최댓값과 위치 찾기, 조건에 맞는 값 고르기. 문제 6개를 정리했습니다.

[10871 X보다 작은 수](#boj-10871) · [10818 최소, 최대](#boj-10818) · [2562 최댓값](#boj-2562) · [2475 검증수](#boj-2475) · [5597 과제 안 내신 분..?](#boj-5597) · [10807 개수 세기](#boj-10807)

## 10871 X보다 작은 수 {#boj-10871}

<span class="pf-tier">Bronze V</span> · [백준 10871번 문제 보기](https://www.acmicpc.net/problem/10871) · Java 11 · 2026.12.22 해결

**문제** 수열과 기준값 X를 받아, X보다 작은 수만 순서대로 공백으로 구분해 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>6 10
12 3 10 7 25 9</pre></div>
<div><p>출력 예시</p><pre>3 7 9</pre></div>
</div>

**풀이** 값을 하나씩 읽으면서 X보다 작으면 바로 결과에 붙입니다. 배열에 저장하지 않아도 됩니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer head = new StringTokenizer(reader.readLine());
        int count = Integer.parseInt(head.nextToken());
        int limit = Integer.parseInt(head.nextToken());

        StringTokenizer seq = new StringTokenizer(reader.readLine());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < count; i++) {
            int val = Integer.parseInt(seq.nextToken());
            if (val < limit) out.append(val).append(' ');
        }
        System.out.println(out.toString().trim());
    }
}
```

**코드 설명**

- 첫 줄에서 수열의 길이와 X를, 둘째 줄에서 수열을 `StringTokenizer`로 읽습니다.
- 값마다 뒤에 공백을 붙이고, 마지막에 `trim()`으로 끝 공백을 없앱니다.

**시간 복잡도** 수열 길이를 N이라 하면 O(N)입니다.

## 10818 최소, 최대 {#boj-10818}

<span class="pf-tier">Bronze III</span> · [백준 10818번 문제 보기](https://www.acmicpc.net/problem/10818) · Java 11 · 2026.12.24 해결

**문제** 정수 N개(최대 1,000,000개, 각 값은 −1,000,000 ~ 1,000,000)의 최솟값과 최댓값을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>4
8 -2 15 3</pre></div>
<div><p>출력 예시</p><pre>-2 15</pre></div>
</div>

**풀이** 배열에 담은 뒤 첫 번째 값을 초기 최솟값·최댓값으로 두고 한 번 훑습니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        // 1. 첫 번째 줄에서 N을 먼저 입력받음
        int N = Integer.parseInt(br.readLine());

        // 2. 두 번째 줄에서 공백으로 구분된 숫자들을 읽음
        StringTokenizer st = new StringTokenizer(br.readLine());

        long[] num = new long[N];
        for (int i = 0; i < N; i++) {
            num[i] = Long.parseLong(st.nextToken());
        }

        // 3. 반복문 밖에서 첫 번째 원소로 초기값 설정
        long min = num[0];
        long max = num[0];

        for (int i = 1; i < N; i++) {
            if (max < num[i]) {
                max = num[i];
            }
            if (min > num[i]) {
                min = num[i];
            }
        }

        // 4. 최솟값, 최댓값 순서로 출력 (문제 요구사항에 맞게 조정)
        System.out.print(min + " " + max);
    }
}
```

**코드 설명**

- 초기값을 0이 아니라 `num[0]`으로 두어, 모든 수가 음수이거나 양수여도 맞게 동작합니다.
- 입력이 많아 `Scanner`보다 빠른 `BufferedReader`와 `StringTokenizer`를 썼습니다.
- 참고: 값의 범위상 `long` 대신 `int`로도 충분합니다.

**시간 복잡도** O(N)입니다.

## 2562 최댓값 {#boj-2562}

<span class="pf-tier">Bronze III</span> · [백준 2562번 문제 보기](https://www.acmicpc.net/problem/2562) · Java 11 · 2026.12.24 해결

**문제** 9개의 자연수 중 최댓값과, 그 값이 몇 번째인지를 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>3
11
7
42
5
19
8
26
1</pre></div>
<div><p>출력 예시</p><pre>42
4</pre></div>
</div>

**풀이** 값을 읽을 때마다 지금까지의 최댓값과 비교하고, 더 크면 값과 위치를 함께 바꿉니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        int count = 9;
        long max = 0;
        long[] num = new long[count];
        int max_index = 0;

        for(int i=0; i<count; i++) {
            num[i] = Integer.parseInt(br.readLine());
            if(max<num[i]) {
                max = num[i];
                max_index = i;
            }
        }
        System.out.println(max);
        System.out.println(max_index + 1);
    }
}
```

**코드 설명**

- 자연수만 들어오므로 최댓값의 초기값을 0으로 둬도 됩니다.
- 배열 인덱스는 0부터라 출력할 때 1을 더합니다.

**시간 복잡도** 값이 9개로 고정되어 O(1)입니다.

## 2475 검증수 {#boj-2475}

<span class="pf-tier">Bronze V</span> · [백준 2475번 문제 보기](https://www.acmicpc.net/problem/2475) · Java 11 · 2026.12.28 해결

**문제** 한 자리 숫자 다섯 개가 한 줄에 주어집니다. 각 숫자를 제곱해 모두 더한 값을 10으로 나눈 나머지를 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>1 2 3 4 5</pre></div>
<div><p>출력 예시</p><pre>5</pre></div>
</div>

**풀이** 숫자를 배열에 담으면서 제곱을 더하고, 마지막에 10으로 나눈 나머지를 구합니다. 예시의 제곱 합은 55라 답은 5입니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        
		int count = 5;
		int[] result = new int[count];
		
		int sum = 0;
		
		StringTokenizer st = new StringTokenizer(br.readLine());
		
		for(int i=0; i<count; i++) {
			result[i] = Integer.parseInt(st.nextToken());
			sum += (result[i] * result[i]);
		}
		System.out.print(sum%10);
	}
}
```

**코드 설명**

- `StringTokenizer`로 한 줄에 들어온 다섯 값을 하나씩 꺼냅니다.
- `sum += (result[i] * result[i])`로 배열에 담은 값을 바로 제곱해 누적합니다.
- 제곱 합은 최대 81 × 5 = 405라 `int`로 충분합니다.

**시간 복잡도** 입력이 다섯 개로 고정되어 O(1)입니다.

## 5597 과제 안 내신 분..? {#boj-5597}

<span class="pf-tier">Bronze III</span> · [백준 5597번 문제 보기](https://www.acmicpc.net/problem/5597) · Java 11

**문제** 1번부터 30번까지의 학생 중 과제를 낸 28명의 번호가 한 줄에 하나씩 주어집니다. 내지 않은 두 명의 번호를 작은 것부터 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>1
2
3
4
5
6
8
9
10
11
12
13
14
15
16
17
18
20
21
22
23
24
25
26
27
28
29
30</pre></div>
<div><p>출력 예시</p><pre>7
19</pre></div>
</div>

**풀이** 번호를 인덱스로 쓰는 `boolean` 배열에 낸 사람을 표시한 뒤, 1번부터 훑어 표시가 없는 번호를 고릅니다. 예시 입력에는 7번과 19번이 빠져 있습니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
		boolean[] submitted = new boolean[31]; // 1~30번 사용 (0번 미사용)
		
		for(int i=0; i<28; i++) {
			int studentNumber = Integer.parseInt(br.readLine().trim());
			submitted[studentNumber] = true;
		}
		
		StringBuilder sb = new StringBuilder();
		for(int i=1; i<=30; i++) {
			if(!submitted[i]) {
				sb.append(i).append('\n');
			}
		}
		
		System.out.print(sb);
	}
}
```

**코드 설명**

- 크기를 31로 잡아 학생 번호를 그대로 인덱스로 씁니다(0번은 쓰지 않습니다).
- `boolean` 배열은 처음에 모두 `false`라, 입력에 나온 번호만 `true`로 바꾸면 됩니다.
- 1번부터 순서대로 확인하므로 따로 정렬하지 않아도 작은 번호가 먼저 출력됩니다.

**시간 복잡도** 학생 수가 30명으로 고정되어 O(1)입니다.

## 10807 개수 세기 {#boj-10807}

<span class="pf-tier">Bronze V</span> · [백준 10807번 문제 보기](https://www.acmicpc.net/problem/10807) · Java 11

**문제** 정수 N개(1 ≤ N ≤ 100)와 찾을 정수 v를 받아, N개 중 v와 같은 값이 몇 개인지 출력합니다. 값은 -100부터 100까지입니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>6
3 -1 3 5 3 0
3</pre></div>
<div><p>출력 예시</p><pre>3</pre></div>
</div>

**풀이** 값들이 있는 줄은 `StringTokenizer`에 담아 두고, 다음 줄의 v를 읽은 뒤 토큰을 하나씩 꺼내 비교합니다. 배열을 따로 만들지 않습니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
		
		int n = Integer.parseInt(br.readLine()), total = 0;
		
		StringTokenizer st = new StringTokenizer(br.readLine());
		
		int target = Integer.parseInt(br.readLine());
		
		while (st.hasMoreTokens()) 
			if (Integer.parseInt(st.nextToken()) == target) 
				total++;
		
		System.out.println(total);
	}
}
```

**코드 설명**

- v가 값 목록보다 뒤에 오므로, 둘째 줄을 먼저 담아 두고 셋째 줄을 읽습니다.
- `while (st.hasMoreTokens())`로 남은 토큰이 있는 동안 반복해, 개수 `n`은 반복 조건에 쓰지 않습니다.
- 반복문과 조건문의 본문이 한 문장이라 중괄호 없이 썼습니다.

**시간 복잡도** 값을 한 번씩 보므로 O(N)입니다.
