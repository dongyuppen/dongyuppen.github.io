---
title: 코딩테스트
icon: fas fa-code
order: 6
---

{% assign topics = site.coding | sort: "order" %}
{% assign total = 0 %}
{% for t in topics %}{% assign n = t.problems | size %}{% assign total = total | plus: n %}{% endfor %}

<p class="pf-tab-lead">백준(Baekjoon Online Judge)에서 Java로 풀어 맞은 문제를 주제별로 정리한 기록입니다. 2025년 9월에 Java 풀이를 시작해 2026년 12월부터 다시 이어 가고 있습니다. 문제마다 <strong>제출한 코드와 설명</strong>을 적었고, 문제 본문은 옮기지 않고 요약과 링크만 둡니다.</p>

<div class="pf-section-label">Java · {{ total }} Problems</div>

{% for t in topics %}
<h2 id="topic-{{ forloop.index }}"><a href="{{ t.url | relative_url }}">{{ t.title }}</a> <small class="text-muted">{{ t.problems | size }}문제</small></h2>
<p>{{ t.description }}</p>
<ul>
{% for p in t.problems %}
  <li><a href="{{ t.url | relative_url }}#boj-{{ p.id }}">{{ p.id }} {{ p.name }}</a></li>
{% endfor %}
</ul>
{% endfor %}
