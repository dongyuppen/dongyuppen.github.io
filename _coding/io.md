---
title: 입출력과 사칙연산
order: 1
description: 출력에서 특수문자를 다루는 법, 같은 입력을 수와 문자열로 다르게 계산하는 법
problems:
  - { id: 2557, name: "Hello World", tier: "Bronze V" }
  - { id: 1000, name: "A+B", tier: "Bronze V" }
  - { id: 10171, name: "고양이", tier: "Bronze V" }
  - { id: 10718, name: "We love kriii", tier: "Bronze V" }
  - { id: 1001, name: "A-B", tier: "Bronze V" }
  - { id: 10172, name: "개", tier: "Bronze V" }
  - { id: 10998, name: "A×B", tier: "Bronze V" }
  - { id: 10869, name: "사칙연산", tier: "Bronze V" }
  - { id: 1008, name: "A/B", tier: "Bronze V" }
  - { id: 10926, name: "??!", tier: "Bronze V" }
  - { id: 18108, name: "1998년생인 내가 태국에서는 2541년생?!", tier: "Bronze V" }
  - { id: 10430, name: "나머지", tier: "Bronze V" }
  - { id: 2588, name: "곱셈", tier: "Bronze III" }
  - { id: 11382, name: "꼬마 정민", tier: "Bronze V" }
  - { id: 2420, name: "사파리월드", tier: "Bronze V" }
  - { id: 5338, name: "마이크로소프트 로고", tier: "Bronze V" }
  - { id: 25083, name: "새싹", tier: "Bronze V" }
  - { id: 31403, name: "A + B - C", tier: "Bronze IV" }
  - { id: 15964, name: "이상한 기호", tier: "Bronze V" }
---

[← 코딩테스트 전체 목록](/coding-test/)

다루는 내용: 출력에서 특수문자를 다루는 법, 같은 입력을 수와 문자열로 다르게 계산하는 법. 문제 19개를 정리했습니다.

[2557 Hello World](#boj-2557) · [1000 A+B](#boj-1000) · [10171 고양이](#boj-10171) · [10718 We love kriii](#boj-10718) · [1001 A-B](#boj-1001) · [10172 개](#boj-10172) · [10998 A×B](#boj-10998) · [10869 사칙연산](#boj-10869) · [1008 A/B](#boj-1008) · [10926 ??!](#boj-10926) · [18108 1998년생인 내가 태국에서는 2541년생?!](#boj-18108) · [10430 나머지](#boj-10430) · [2588 곱셈](#boj-2588) · [11382 꼬마 정민](#boj-11382) · [2420 사파리월드](#boj-2420) · [5338 마이크로소프트 로고](#boj-5338) · [25083 새싹](#boj-25083) · [31403 A + B - C](#boj-31403) · [15964 이상한 기호](#boj-15964)

## 2557 Hello World {#boj-2557}

<span class="pf-tier">Bronze V</span> · [백준 2557번 문제 보기](https://www.acmicpc.net/problem/2557) · C# · 2020.12.10 해결

**문제** 입력 없이 정해진 인사 문장 한 줄을 출력합니다.

<div class="pf-io">
<div><p>출력</p><pre>Hello World!</pre></div>
</div>

**풀이** `Console.WriteLine`으로 문자열 한 줄을 출력합니다.

```csharp
using System;

namespace BaekJoonAlgoTest
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello World!");
        }
    }
}
```

**코드 설명**

- `using System;`이 있어 `System.Console`을 `Console`로 줄여 씁니다.
- `WriteLine`은 출력한 뒤 줄을 바꿉니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 1000 A+B {#boj-1000}

<span class="pf-tier">Bronze V</span> · [백준 1000번 문제 보기](https://www.acmicpc.net/problem/1000) · C# · 2020.12.10 해결

**문제** 한 줄에 두 정수 A, B가 주어지면 두 수의 합을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>4 7</pre></div>
<div><p>출력 예시</p><pre>11</pre></div>
</div>

**풀이** 한 줄을 읽어 두 수로 나눈 뒤 더합니다.

```csharp
using System;

namespace BaekJoonAlgoTest
{
    class Program
    {
        static void Main(string[] args)
        {
            String s = Console.ReadLine();
            String[] ss = s.Split();
            int a = int.Parse(ss[0]);
            int b = int.Parse(ss[1]);

            if (a>0 && b<10)
            {
                Console.WriteLine(a+b);
            }

        }
    }
}
```

**코드 설명**

- `Console.ReadLine()`으로 한 줄을 읽고 `Split()`으로 공백을 기준으로 나눈 뒤 `int.Parse`로 정수로 바꿉니다.
- `if (a>0 && b<10)`은 문제의 입력 범위(1~9)에서는 항상 참입니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 10171 고양이 {#boj-10171}

<span class="pf-tier">Bronze V</span> · [백준 10171번 문제 보기](https://www.acmicpc.net/problem/10171) · C# · 2020.12.10 해결

**문제** 정해진 고양이 그림을 그대로 출력합니다. 입력은 없습니다.

<div class="pf-io">
<div><p>출력</p><pre>\    /\
 )  ( ')
(  /  )
 \(__)|</pre></div>
</div>

**풀이** 그림을 한 줄씩 `Console.WriteLine`으로 출력합니다. 백슬래시는 이스케이프해서 씁니다.

```csharp
using System;

namespace BaekJoonAlgoTest
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("\\" + "    /" + "\\");
            Console.WriteLine(" )  ( ')");
            Console.WriteLine("(  /  )");
            Console.WriteLine(" \\" + "(__)|");
        }
    }
}
```

**코드 설명**

- C# 문자열에서 `\\`는 화면에 백슬래시 하나로 나옵니다.
- 백슬래시가 있는 부분은 문자열을 나눠 `+`로 이어 붙였습니다.
- 줄 앞과 가운데의 공백도 그림의 일부라 개수를 맞춰야 합니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 10718 We love kriii {#boj-10718}

<span class="pf-tier">Bronze V</span> · [백준 10718번 문제 보기](https://www.acmicpc.net/problem/10718) · C# · 2020.12.10 해결

**문제** 정해진 응원 문장을 두 줄에 걸쳐 똑같이 출력합니다. 입력은 없습니다.

<div class="pf-io">
<div><p>출력</p><pre>강한친구 대한육군
강한친구 대한육군</pre></div>
</div>

**풀이** 문장을 변수에 한 번 담고, 줄바꿈 문자를 사이에 두어 두 번 출력합니다.

```csharp
using System;

namespace BaekJoonAlgoTest
{
    class Program
    {
        static void Main(string[] args)
        {
            String s = "강한친구 대한육군";
            Console.WriteLine(s+"\n"+s);
        }
    }
}
```

**코드 설명**

- `s+"\n"+s`의 `\n`이 두 문장 사이에서 줄을 바꿉니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 1001 A-B {#boj-1001}

<span class="pf-tier">Bronze V</span> · [백준 1001번 문제 보기](https://www.acmicpc.net/problem/1001) · C# · 2020.12.10 해결

**문제** 한 줄에 두 정수 A, B가 주어지면 A에서 B를 뺀 값을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>9 2</pre></div>
<div><p>출력 예시</p><pre>7</pre></div>
</div>

**풀이** 한 줄을 읽어 두 수로 나눈 뒤 뺍니다.

```csharp
using System;

namespace BaekJoonAlgoTest
{
    class Program
    {
        static void Main(string[] args)
        {
            //두 정수 입력받는 알고리즘
            string s = Console.ReadLine();
            string[] ss = s.Split();

            int a = int.Parse(ss[0]);
            int b = int.Parse(ss[1]);

            if (a>0 && b<10)
            {
                Console.WriteLine(a-b);
            }
        }
    }
}
```

**코드 설명**

- `Console.ReadLine()`으로 한 줄을 읽고 `Split()`으로 공백을 기준으로 나눈 뒤 `int.Parse`로 정수로 바꿉니다.
- `if (a>0 && b<10)`은 문제의 입력 범위(1~9)에서는 항상 참입니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 10172 개 {#boj-10172}

<span class="pf-tier">Bronze V</span> · [백준 10172번 문제 보기](https://www.acmicpc.net/problem/10172) · C# · 2020.12.10 해결

**문제** 정해진 개 그림을 그대로 출력합니다. 입력은 없습니다.

<div class="pf-io">
<div><p>출력</p><pre>|\_/|
|q p|   /}
( 0 )"""\
|"^"`    |
||_/=\\__|</pre></div>
</div>

**풀이** 그림을 한 줄씩 출력합니다. 백슬래시와 큰따옴표를 이스케이프하는 것이 핵심입니다.

```csharp
using System;

namespace BaekJoonAlgoTest
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("|" + "\\" + "_/|");
            Console.WriteLine("|q p|   /}");
            Console.WriteLine("( 0 )"+ "\"" + "\"" + "\"" + "\\");
            Console.WriteLine("|" + "\"" + "^" + "\""+ "`    |");
            Console.WriteLine("||_/=" + "\\" + "\\" + "__|");
        }
    }
}
```

**코드 설명**

- 큰따옴표는 문자열의 끝으로 읽히므로 `\"`로 씁니다.
- 백슬래시는 `\\`로 써야 하나가 나옵니다.
- 이스케이프가 헷갈리지 않게 문자열을 잘게 나눠 `+`로 이어 붙였습니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 10998 A×B {#boj-10998}

<span class="pf-tier">Bronze V</span> · [백준 10998번 문제 보기](https://www.acmicpc.net/problem/10998) · C# · 2020.12.10 해결

**문제** 한 줄에 두 정수 A, B가 주어지면 두 수의 곱을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>6 7</pre></div>
<div><p>출력 예시</p><pre>42</pre></div>
</div>

**풀이** 한 줄을 읽어 두 수로 나눈 뒤 곱합니다.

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

            if (a>0 && b<10)
            {
                Console.WriteLine(a * b);
            }
        }
    }
}
```

**코드 설명**

- `Console.ReadLine()`으로 한 줄을 읽고 `Split()`으로 공백을 기준으로 나눈 뒤 `int.Parse`로 정수로 바꿉니다.
- `if (a>0 && b<10)`은 문제의 입력 범위(1~9)에서는 항상 참입니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 10869 사칙연산 {#boj-10869}

<span class="pf-tier">Bronze V</span> · [백준 10869번 문제 보기](https://www.acmicpc.net/problem/10869) · C# · 2020.12.27 해결

**문제** 두 자연수 A, B의 합, 차, 곱, 몫, 나머지를 한 줄에 하나씩 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>17 5</pre></div>
<div><p>출력 예시</p><pre>22
12
85
3
2</pre></div>
</div>

**풀이** 다섯 연산을 차례로 계산해 출력합니다.

```csharp
using System;

namespace BaekJoonAlgoTest
{
    class Program
    {
        static void Main(string[] args)
        {
            String s = Console.ReadLine();
            String[] ss = s.Split();
            int a = int.Parse(ss[0]);
            int b = int.Parse(ss[1]);

            if (a>=1 && b<=10000)
            {
                Console.WriteLine(a+b);
            }
            
            if (a>=1 && b<=10000)
            {
                Console.WriteLine(a-b);
            }

            if (a>=1 && b<=10000)
            {
                Console.WriteLine(a*b);
            }
            
            if (a>=1 && b<=10000)
            {
                Console.WriteLine(a/b);
            }
            
            if (a>=1 && b<=10000)
            {
                Console.WriteLine(a%b);
            }
        }
    }
}
```

**코드 설명**

- 정수끼리의 `/`는 몫만 남기고, `%`는 나머지를 돌려줍니다.
- `if (a>=1 && b<=10000)`은 문제의 입력 범위에서는 항상 참이고, 연산마다 같은 조건을 반복해 썼습니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 1008 A/B {#boj-1008}

<span class="pf-tier">Bronze V</span> · [백준 1008번 문제 보기](https://www.acmicpc.net/problem/1008) · C# · 2024.11.06 해결

**문제** 두 정수 A, B가 주어지면 A를 B로 나눈 값을 소수점까지 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>7 4</pre></div>
<div><p>출력 예시</p><pre>1.75</pre></div>
</div>

**풀이** 한쪽을 `double`로 바꿔 나눕니다.

```csharp
using System;

namespace BaekJoonAlgoTest
{
    class Program
    {
        static void Main(string[] args)
        {
            //두 정수 입력받는 알고리즘
            string s = Console.ReadLine();
            string[] ss = s.Split();

            int a = int.Parse(ss[0]);
            int b = int.Parse(ss[1]);

            if (a>0 && b<10)
            {
                Console.WriteLine((double)a/b);
            }
        }
    }
}
```

**코드 설명**

- `(double)a/b`는 `a`를 먼저 `double`로 바꾸므로 몫만 남는 정수 나눗셈이 되지 않습니다.
- `if (a>0 && b<10)`은 문제의 입력 범위(1~9)에서는 항상 참입니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 10926 ??! {#boj-10926}

<span class="pf-tier">Bronze V</span> · [백준 10926번 문제 보기](https://www.acmicpc.net/problem/10926) · C# · 2024.11.06 해결

**문제** 아이디 하나를 입력받아, 뒤에 놀람 표시 `??!`를 붙여 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>hello</pre></div>
<div><p>출력 예시</p><pre>hello??!</pre></div>
</div>

**풀이** 읽은 문자열 뒤에 `??!`를 이어 붙입니다.

```csharp
using System;

class Program
{
    static void Main()
    {
        // 아이디 입력 받기
        string id = Console.ReadLine();
        
        // 놀람 표현을 추가하여 출력
        Console.WriteLine(id + "??!");
    }
}
```

**코드 설명**

- 문자열끼리의 `+`는 두 문자열을 이어 줍니다.

**시간 복잡도** 아이디 길이를 L이라 하면 O(L)입니다.

## 18108 1998년생인 내가 태국에서는 2541년생?! {#boj-18108}

<span class="pf-tier">Bronze V</span> · [백준 18108번 문제 보기](https://www.acmicpc.net/problem/18108) · C# · 2024.11.06 해결

**문제** 불기 연도가 주어지면 서기 연도로 바꿔 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>2570</pre></div>
<div><p>출력 예시</p><pre>2027</pre></div>
</div>

**풀이** 불기 연도에서 543을 뺍니다.

```csharp
using System;

class Program
{
    static void Main()
    {
        // 불기 연도 입력 받기
        int buddhistYear = int.Parse(Console.ReadLine());
        
        // 서기 연도로 변환
        int adYear = buddhistYear - 543;
        
        // 결과 출력
        Console.WriteLine(adYear);
    }
}
```

**코드 설명**

- `int.Parse(Console.ReadLine())`으로 한 줄을 바로 정수로 바꿉니다.
- 두 연도의 차이는 543으로 고정입니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 10430 나머지 {#boj-10430}

<span class="pf-tier">Bronze V</span> · [백준 10430번 문제 보기](https://www.acmicpc.net/problem/10430) · C# · 2024.11.06 해결

**문제** 세 정수 A, B, C에 대해 (A+B)%C, ((A%C)+(B%C))%C, (A×B)%C, ((A%C)×(B%C))%C를 차례로 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>7 8 5</pre></div>
<div><p>출력 예시</p><pre>0
0
1
1</pre></div>
</div>

**풀이** 식을 그대로 옮겨 네 번 출력합니다. 첫째와 둘째, 셋째와 넷째 값이 같게 나와, 나머지를 먼저 구해 계산해도 결과가 같다는 것을 확인할 수 있습니다.

```csharp
using System;

class Program
{
    static void Main()
    {
        // 입력 받기
        string[] input = Console.ReadLine().Split();
        int A = int.Parse(input[0]);
        int B = int.Parse(input[1]);
        int C = int.Parse(input[2]);
        
        // 첫 번째 연산: (A+B)%C
        Console.WriteLine((A + B) % C);
        
        // 두 번째 연산: ((A%C) + (B%C))%C
        Console.WriteLine(((A % C) + (B % C)) % C);
        
        // 세 번째 연산: (A×B)%C
        Console.WriteLine((A * B) % C);
        
        // 네 번째 연산: ((A%C) × (B%C))%C
        Console.WriteLine(((A % C) * (B % C)) % C);
    }
}
```

**코드 설명**

- `Split()`으로 한 줄의 세 값을 나눕니다.
- 세 값이 1만 이하라 곱이 1억을 넘지 않아 `int`로 충분합니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 2588 곱셈 {#boj-2588}

<span class="pf-tier">Bronze III</span> · [백준 2588번 문제 보기](https://www.acmicpc.net/problem/2588) · C# · 2024.11.06 해결

**문제** 세 자리 수 두 개를 한 줄씩 받아, 첫째 수에 둘째 수의 일·십·백의 자리를 각각 곱한 값과 전체 곱을 차례로 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>123
456</pre></div>
<div><p>출력 예시</p><pre>738
615
492
56088</pre></div>
</div>

**풀이** 둘째 수를 나눗셈과 나머지로 자리별로 나눈 뒤 첫째 수에 곱합니다.

```csharp
using System;

class Program
{
    static void Main()
    {
        // 입력 받기
        int A = int.Parse(Console.ReadLine());
        int B = int.Parse(Console.ReadLine());

        // B의 각 자리 수 분리
        int B_units = B % 10;          // 일의 자리
        int B_tens = (B / 10) % 10;    // 십의 자리
        int B_hundreds = B / 100;      // 백의 자리

        // 계산 수행
        int result1 = A * B_units;     // (3) A * B의 일의 자리
        int result2 = A * B_tens;      // (4) A * B의 십의 자리
        int result3 = A * B_hundreds;  // (5) A * B의 백의 자리
        int result4 = A * B;           // (6) 전체 곱셈 결과

        // 결과 출력
        Console.WriteLine(result1);
        Console.WriteLine(result2);
        Console.WriteLine(result3);
        Console.WriteLine(result4);
    }
}
```

**코드 설명**

- `B % 10`은 일의 자리, `(B / 10) % 10`은 십의 자리, `B / 100`은 백의 자리입니다.
- 부분 곱은 자리를 밀지 않은 값 그대로 출력하고, 전체 곱은 `A * B`로 따로 구합니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

## 11382 꼬마 정민 {#boj-11382}

<span class="pf-tier">Bronze V</span> · [백준 11382번 문제 보기](https://www.acmicpc.net/problem/11382) · C# · 2024.11.06 해결

**문제** 한 줄에 주어진 세 자연수의 합을 출력합니다.

<div class="pf-io">
<div><p>입력 예시</p><pre>1000000000000 2 3</pre></div>
<div><p>출력 예시</p><pre>1000000000005</pre></div>
</div>

**풀이** 세 수를 `long`으로 받아 더합니다.

```csharp
using System;

class Program
{
    static void Main()
    {
        // 입력 받기
        string[] input = Console.ReadLine().Split();
        long A = long.Parse(input[0]);
        long B = long.Parse(input[1]);
        long C = long.Parse(input[2]);
        
        // A + B + C 계산 및 출력
        long result = A + B + C;
        Console.WriteLine(result);
    }
}
```

**코드 설명**

- 값이 1조까지 들어올 수 있어 `int`로는 담을 수 없습니다.
- `long.Parse`로 읽고 합도 `long`에 저장합니다.

**시간 복잡도** 입력 크기가 고정이라 O(1)입니다.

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
