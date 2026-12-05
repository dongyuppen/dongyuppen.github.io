---
title: Tech Blog
icon: fas fa-pen-nib
order: 4
---

<p class="pf-tab-lead">프로젝트를 만들며 부딪힌 문제와 그 해결 과정을 기술 단위로 풀어 쓴 글입니다. 프로젝트 글이 "무엇을 만들었나"라면, 이곳은 <strong>"왜 그렇게 설계했고 무엇을 확인했나"</strong>를 다룹니다. 모든 글에는 <strong>"확인하지 못한 것"</strong>을 함께 적었습니다.</p>

{% assign tech_posts = site.posts | where_exp: "p", "p.categories contains '기술 블로그'" %}
{% assign topics = "인프라·배포·운영|데이터·DB|동시성·실시간|보안·인증|LLM·안정성|API·설계·성능" | split: "|" %}

<div class="pf-section-label">Topics · {{ tech_posts | size }} Articles</div>

<nav class="pf-topic-nav" aria-label="주제 바로가기">
{% for topic in topics %}
  {% assign topic_posts = tech_posts | where: "topic", topic %}
  <a href="#topic-{{ forloop.index }}" class="pf-topic-chip">{{ topic }} <span>{{ topic_posts | size }}</span></a>
{% endfor %}
</nav>

<div id="tech-post-list">
{% for topic in topics %}
  {% assign topic_posts = tech_posts | where: "topic", topic %}
  <h2 class="pf-topic-title" id="topic-{{ forloop.index }}">{{ topic }} <span>{{ topic_posts | size }}</span></h2>
  {% for post in topic_posts %}
  <article class="card-wrapper card">
    <a href="{{ post.url | relative_url }}" class="post-preview row g-0">
      <div class="col-md-12">
        <div class="card-body d-flex flex-column">
          <div class="card-title my-2 mt-md-0">{{ post.title }}</div>
          <div class="card-text mt-0 mb-3"><p>{{ post.description }}</p></div>
          <div class="post-meta flex-grow-1 d-flex align-items-end">
            <div class="me-auto">
              <i class="far fa-calendar fa-fw me-1"></i>
              {{ post.date | date: "%Y.%m.%d" }}
              {% if post.tags.size > 0 %}
                <i class="fa fa-tag fa-fw ms-2 me-1"></i>
                {{ post.tags | join: ", " }}
              {% endif %}
            </div>
          </div>
        </div>
      </div>
    </a>
  </article>
  {% endfor %}
{% endfor %}
</div>
