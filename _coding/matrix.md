---
title: 2차원 배열
order: 6
description: 행렬을 2차원 배열에 담아 같은 위치끼리 계산하기
problems:
  - { id: 2738, name: "행렬 덧셈", tier: "Bronze III" }
---

[← 코딩테스트 전체 목록](/coding-test/)

다루는 내용: 행렬을 2차원 배열에 담아 같은 위치끼리 계산하기. 문제 1개를 정리했습니다.

[2738 행렬 덧셈](#boj-2738)

## 2738 행렬 덧셈 {#boj-2738}

<span class="pf-tier">Bronze III</span> · [백준 2738번 문제 보기](https://www.acmicpc.net/problem/2738) · Java 11

**문제** 크기가 N × M인 행렬 두 개가 차례로 주어집니다. 같은 위치의 값끼리 더한 행렬을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>2 2
1 -2
3 4
10 20
-30 40</pre></div>
<div><p>출력 예시</p><pre>11 18
-27 44</pre></div>
</div>

**풀이** 첫 번째 행렬만 2차원 배열에 저장하고, 두 번째 행렬은 읽는 동시에 더해 출력 문자열을 만듭니다.

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.StringTokenizer;

public class Main {

	public static void main(String[] args) throws IOException{
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
		
		StringTokenizer st = new StringTokenizer(br.readLine());
		
		int n = Integer.parseInt(st.nextToken());
        int m = Integer.parseInt(st.nextToken());

        int[][] matrix = new int[n][m];
        
        // 행렬 A 입력
        for (int i = 0; i < n; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < m; j++) {
                matrix[i][j] = Integer.parseInt(st.nextToken());
            }
        }
        
        // 행렬 B 입력과 동시에 덧셈 및 출력 문자열 구성
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < m; j++) {
                int sum = matrix[i][j] + Integer.parseInt(st.nextToken());
                sb.append(sum);
                if (j < m - 1) {
                    sb.append(' ');
                }
            }
            sb.append('\n');
        }

        System.out.print(sb.toString());
	}
}
```

**코드 설명**

- `new int[n][m]`으로 n행 m열 배열을 만들고, 이중 반복문으로 채웁니다.
- 두 번째 행렬은 다시 쓸 일이 없어 저장하지 않습니다.
- `j < m - 1`일 때만 공백을 붙여 줄 끝에 공백이 남지 않게 합니다.

**시간 복잡도** 칸마다 한 번씩 처리하므로 O(N × M)입니다.
