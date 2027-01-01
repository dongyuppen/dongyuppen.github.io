---
title: 코딩테스트
icon: fas fa-code
order: 4.5
layout: coding
---

{% assign topics = site.coding | sort: "order" %}
{% assign total = 0 %}
{% for t in topics %}{% assign n = t.problems | size %}{% assign total = total | plus: n %}{% endfor %}

<p class="pf-tab-lead">백준(Baekjoon Online Judge)에서 맞은 문제를 주제별로 정리한 기록입니다. 2020년 12월과 2024년 11월에 C#으로 푼 기초 문제도 함께 두었고, Java 풀이는 2025년 9월에 시작해 2026년 12월부터 다시 이어 가고 있습니다. 문제마다 난이도와 <strong>제출한 코드, 설명</strong>을 적었습니다. 문제 본문은 옮기지 않고 요약, 직접 만든 입출력 예시, 원문 링크를 둡니다. 난이도는 solved.ac 기준입니다.</p>

<div class="pf-section-label">Java · C# · {{ total }} Problems</div>

{% for t in topics %}
<h2 id="topic-{{ forloop.index }}"><a href="{{ t.url | relative_url }}">{{ t.title }}</a> <small class="text-muted">{{ t.problems | size }}문제</small></h2>
<p>{{ t.description }}</p>
<ul>
{% for p in t.problems %}
  <li><a href="{{ t.url | relative_url }}#boj-{{ p.id }}">{{ p.id }} {{ p.name }}</a> <span class="pf-tier">{{ p.tier }}</span></li>
{% endfor %}
</ul>
{% endfor %}
