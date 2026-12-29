---
title: 문자열
order: 5
description: 문자와 아스키 코드의 관계, 단어 나누기, 문자 반복
problems:
  - { id: 27866, name: "문자와 문자열", tier: "Bronze V" }
  - { id: 11654, name: "아스키 코드", tier: "Bronze V" }
  - { id: 11720, name: "숫자의 합", tier: "Bronze IV" }
  - { id: 1152, name: "단어의 개수", tier: "Bronze II" }
  - { id: 2675, name: "문자열 반복", tier: "Bronze II" }
  - { id: 10809, name: "알파벳 찾기", tier: "Bronze II" }
  - { id: 9086, name: "문자열", tier: "Bronze V" }
  - { id: 2744, name: "대소문자 바꾸기", tier: "Bronze V" }
  - { id: 2743, name: "단어 길이 재기", tier: "Bronze V" }
---

[← 코딩테스트 전체 목록](/coding-test/)

다루는 내용: 문자와 아스키 코드의 관계, 단어 나누기, 문자 반복. 문제 9개를 정리했습니다.

[27866 문자와 문자열](#boj-27866) · [11654 아스키 코드](#boj-11654) · [11720 숫자의 합](#boj-11720) · [1152 단어의 개수](#boj-1152) · [2675 문자열 반복](#boj-2675) · [10809 알파벳 찾기](#boj-10809) · [9086 문자열](#boj-9086) · [2744 대소문자 바꾸기](#boj-2744) · [2743 단어 길이 재기](#boj-2743)

## 27866 문자와 문자열 {#boj-27866}

<span class="pf-tier">Bronze V</span> · [백준 27866번 문제 보기](https://www.acmicpc.net/problem/27866) · Java 11 · 2026.12.23 해결

**문제** 단어 S와 정수 i를 받아 S의 i번째 글자를 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>Backend
4</pre></div>
<div><p>출력 예시</p><pre>k</pre></div>
</div>

**풀이** `charAt`으로 해당 위치의 문자를 꺼냅니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException{
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();
        int i = Integer.parseInt(br.readLine());

        System.out.println(s.charAt(i - 1));
    }
}
```

**코드 설명**

- 문제의 i는 1부터 세고 `charAt`은 0부터 세므로 `i - 1`을 넘깁니다.

**시간 복잡도** `charAt`은 O(1)이고, 단어를 읽는 데 단어 길이만큼 걸립니다.

## 11654 아스키 코드 {#boj-11654}

<span class="pf-tier">Bronze V</span> · [백준 11654번 문제 보기](https://www.acmicpc.net/problem/11654) · Java 11 · 2026.12.23 해결

**문제** 알파벳이나 숫자 한 글자를 받아 그 아스키 코드 값을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>a</pre></div>
<div><p>출력 예시</p><pre>97</pre></div>
</div>

**풀이** `char`는 내부적으로 정수라서, `int` 변수에 담으면 코드 값이 됩니다.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        int ch = sc.next().charAt(0);
        System.out.print(ch);
        sc.close();
    }

    /*
    public static void main(String[] args) throws Exception {
        int a = System.in.read();
        System.out.print(a);
    }
    로 풀어도 풀림(더 간단한 버전.)
    */
}
```

**코드 설명**

- `sc.next().charAt(0)`으로 첫 글자를 꺼내 `int ch`에 담으면 자동으로 형이 넓어집니다.
- 코드 아래 주석의 `System.in.read()`는 바이트 하나를 바로 정수로 읽는 더 짧은 방법입니다.

**시간 복잡도** O(1)입니다.

## 11720 숫자의 합 {#boj-11720}

<span class="pf-tier">Bronze IV</span> · [백준 11720번 문제 보기](https://www.acmicpc.net/problem/11720) · Java 11 · 2026.12.23 해결

**문제** N개의 숫자가 공백 없이 한 줄로 주어질 때, 각 자리 숫자의 합을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>4
8072</pre></div>
<div><p>출력 예시</p><pre>17</pre></div>
</div>

**풀이** 문자열을 바이트 배열로 바꿔 한 글자씩 숫자로 변환해 더합니다.

```java
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        br.readLine(); // N은 문자열 길이로 대체 가능

        int sum = 0;
        for (byte b : br.readLine().getBytes()) {
            sum += b - '0'; // 아스키코드 '0'(48)을 빼서 실제 숫자로 변환
        }

        System.out.print(sum);
    }
}
```

**코드 설명**

- 문자 `'0'`의 아스키 코드는 48입니다. `b - '0'`을 하면 문자 `'7'`이 정수 7이 됩니다.
- 숫자의 개수 N은 문자열 길이로 알 수 있어, 첫 줄은 읽기만 하고 버립니다.
- 자릿수가 많을 수 있어 입력 전체를 하나의 정수로 바꾸지 않고 문자 단위로 처리합니다.

**시간 복잡도** O(N)입니다.

## 1152 단어의 개수 {#boj-1152}

<span class="pf-tier">Bronze II</span> · [백준 1152번 문제 보기](https://www.acmicpc.net/problem/1152) · Java 11 · 2026.12.24 해결

**문제** 영문 대소문자와 공백으로 된 문장에서 단어가 몇 개인지 출력합니다. 문장 앞뒤에 공백이 있을 수 있습니다.

<div class="pf-io">
<div><p>입력 예시</p><pre> spring boot and redis </pre></div>
<div><p>출력 예시</p><pre>4</pre></div>
</div>

**풀이** `StringTokenizer`로 자른 토큰 수를 셉니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String input = br.readLine();

        StringTokenizer st = new StringTokenizer(input, " ");
        System.out.println(st.countTokens());
    }
}
```

**코드 설명**

- `StringTokenizer`는 앞뒤 공백과 연속한 공백을 건너뛰어 빈 토큰을 만들지 않습니다.
- `split(" ")`을 쓰면 문장이 공백으로 시작할 때 빈 문자열이 하나 생겨 개수가 틀릴 수 있습니다.

**시간 복잡도** 문장 길이를 L이라 하면 O(L)입니다.

## 2675 문자열 반복 {#boj-2675}

<span class="pf-tier">Bronze II</span> · [백준 2675번 문제 보기](https://www.acmicpc.net/problem/2675) · Java 11 · 2026.12.25 해결

**문제** 테스트 케이스마다 반복 횟수 R과 문자열 S를 받아, S의 각 글자를 R번씩 반복한 문자열을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>1
2 JAVA</pre></div>
<div><p>출력 예시</p><pre>JJAAVVAA</pre></div>
</div>

**풀이** 바깥에서 테스트 케이스를, 가운데에서 글자를, 안쪽에서 반복 횟수를 돕니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder sb = new StringBuilder();

        int T = Integer.parseInt(br.readLine());

        for(int i=0; i<T; i++) {
            String[] str = br.readLine().split(" ");

            int R = Integer.parseInt(str[0]);

            for(byte val : str[1].getBytes()) {
                for(int j=0; j<R; j++) {
                    sb.append((char)val);
                }
            }
            sb.append('\n');
        }
        System.out.print(sb);
    }
}
```

**코드 설명**

- 한 줄을 `split(" ")`으로 나눠 `str[0]`은 R, `str[1]`은 S로 씁니다.
- `getBytes()`로 얻은 바이트를 `(char)`로 바꿔 붙입니다. 입력이 ASCII 문자라 한 바이트가 한 글자입니다.
- 모든 결과를 `StringBuilder`에 모아 마지막에 출력합니다.
- 참고: `StringTokenizer`를 `import`했지만 이 코드에서는 쓰지 않습니다.

**시간 복잡도** 만드는 결과 길이에 비례합니다. S의 길이를 L이라 하면 테스트 케이스당 O(R×L)입니다.

## 10809 알파벳 찾기 {#boj-10809}

<span class="pf-tier">Bronze II</span> · [백준 10809번 문제 보기](https://www.acmicpc.net/problem/10809) · Java 11 · 2026.12.25 해결

**문제** 알파벳 소문자로 된 단어를 받아, a부터 z까지 각 글자가 처음 나오는 위치(0부터)를 공백으로 구분해 출력합니다. 단어에 없는 글자는 -1을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>banana</pre></div>
<div><p>출력 예시</p><pre>1 0 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 2 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1</pre></div>
</div>

**풀이** 길이 26인 배열을 -1로 채우고, 단어를 한 번 훑으면서 아직 -1인 칸에만 현재 위치를 적습니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.Arrays;
import java.util.StringTokenizer;

public class Main {
    public static void main(String[] args) throws IOException {
    	//길이 26짜리 배열을 -1로 채워 둔 뒤, 문자열을 한 번만 훑으면서 아직 -1일 때만 현재 인덱스를 기록하면 중복 알파벳도 첫 등장 위치가 유지된다.
    	BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();

        int[] pos = new int[26];
        Arrays.fill(pos, -1);

        for (int i = 0; i < s.length(); i++) {
            int idx = s.charAt(i) - 'a'; // String형의 s를 활용하여 int형의 idx 인덱스 값을 저장.
            if (pos[idx] == -1) {
                pos[idx] = i;
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int p : pos) {
            sb.append(p).append(' ');
        }
        System.out.println(sb.toString().trim());
    }
}
```

**코드 설명**

- `s.charAt(i) - 'a'`로 알파벳을 0부터 25까지의 인덱스로 바꿉니다.
- `pos[idx] == -1`일 때만 기록하므로 같은 글자가 다시 나와도 첫 위치가 남습니다.
- 26개 값을 `StringBuilder`에 공백과 함께 이어 붙이고, `trim()`으로 끝 공백을 없애 출력합니다.
- 참고: `StringTokenizer`를 `import`했지만 이 코드에서는 쓰지 않습니다.

**시간 복잡도** 단어 길이를 L이라 하면 O(L)입니다. 26칸을 채우고 출력하는 작업은 상수 시간입니다.

## 9086 문자열 {#boj-9086}

<span class="pf-tier">Bronze V</span> · [백준 9086번 문제 보기](https://www.acmicpc.net/problem/9086) · Java 11

**문제** 테스트 케이스마다 대문자로 된 문자열이 하나씩 주어집니다. 각 문자열의 첫 글자와 마지막 글자를 이어서 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>2
HELLO
Q</pre></div>
<div><p>출력 예시</p><pre>HO
QQ</pre></div>
</div>

**풀이** `charAt`으로 0번 글자와 `길이 - 1`번 글자를 꺼내 붙입니다. 글자가 하나뿐이면 같은 글자가 두 번 나옵니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < t; i++) {
            String str = br.readLine().trim();
            sb.append(str.charAt(0))
              .append(str.charAt(str.length() - 1))
              .append('\n');
        }

        System.out.print(sb);
	}
}
```

**코드 설명**

- 문자열의 인덱스는 0부터라 마지막 글자는 `str.length() - 1`번입니다.
- `append`를 이어 호출해 첫 글자, 마지막 글자, 줄바꿈을 차례로 붙입니다.
- 결과를 `StringBuilder`에 모아 마지막에 한 번 출력합니다.

**시간 복잡도** 테스트 케이스 수를 T, 문자열 길이를 L이라 하면 O(T·L)입니다(줄을 읽고 `trim`하는 비용).

## 2744 대소문자 바꾸기 {#boj-2744}

<span class="pf-tier">Bronze V</span> · [백준 2744번 문제 보기](https://www.acmicpc.net/problem/2744) · Java 11

**문제** 영어 대문자와 소문자로 된 단어를 받아, 대문자는 소문자로, 소문자는 대문자로 바꿔 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>jAvAcOdE</pre></div>
<div><p>출력 예시</p><pre>JaVaCoDe</pre></div>
</div>

**풀이** 글자를 하나씩 보며 대문자인지 확인하고 반대쪽으로 바꿔 `StringBuilder`에 붙입니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String str = br.readLine();
        StringBuilder sb = new StringBuilder(str.length());

        for (int i = 0; i < str.length(); i++) {
            char c = str.charAt(i);
            if (Character.isUpperCase(c)) {
                sb.append(Character.toLowerCase(c));
            } else {
                sb.append(Character.toUpperCase(c));
            }
        }

        System.out.println(sb.toString());
	}
}
```

**코드 설명**

- `Character.isUpperCase`로 대문자인지 판별합니다.
- `Character.toLowerCase`와 `Character.toUpperCase`로 바꿔, 아스키 값의 차이를 직접 계산하지 않습니다.
- `new StringBuilder(str.length())`로 처음부터 단어 길이만큼 공간을 잡습니다.

**시간 복잡도** 단어 길이를 L이라 하면 O(L)입니다.

## 2743 단어 길이 재기 {#boj-2743}

<span class="pf-tier">Bronze V</span> · [백준 2743번 문제 보기](https://www.acmicpc.net/problem/2743) · Java 11

**문제** 영어 단어 하나를 받아 글자 수를 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>portfolio</pre></div>
<div><p>출력 예시</p><pre>9</pre></div>
</div>

**풀이** 한 줄을 읽어 `length()`를 출력합니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
		
		System.out.print(br.readLine().length());
	}
}
```

**코드 설명**

- `readLine()`이 돌려주는 문자열에는 줄바꿈 문자가 없어 `length()`가 곧 글자 수입니다.

**시간 복잡도** `length()`는 O(1)이고, 줄을 읽는 데 단어 길이만큼 걸립니다.
