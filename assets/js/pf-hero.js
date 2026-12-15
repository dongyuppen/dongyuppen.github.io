/* 홈 화면에만 히어로 영역을 삽입한다. */
(function () {
  function build() {
    var list = document.getElementById("post-list");
    if (!list || document.querySelector(".pf-hero")) return;
    var hero = document.createElement("section");
    hero.className = "pf-hero";
    hero.setAttribute("aria-label", "소개");
    hero.innerHTML =
      '<span class="pf-eyebrow">Backend Developer · 신입</span>' +
      '<h1 class="pf-title">"될 것 같다"가 아니라<br><em>실측으로 증명하는</em> 백엔드 개발자 김동엽</h1>' +
      '<p class="pf-lead">의료IT를 전공하고 공군 정보체계운영병으로 복무했습니다. 실서비스의 설계부터 배포·운영까지 맡으며, 무중단 배포와 쿼리 성능, 데이터 정합성, 실시간 동시성 제어를 직접 다뤄 왔습니다.</p>' +
      '<ul class="pf-stats">' +
      '<li><b>다운타임 0건</b><span>롤링 배포 중 헬스체크 500회 이상 실측</span></li>' +
      '<li><b>N+1 → 6쿼리</b><span>친구 20명 기준 친구 데이터 조회 100건을 6건으로, 응답 형식은 그대로</span></li>' +
      '<li><b>2,020건 복구</b><span>운영 DB 이관 중 이상치 2,245건 대응</span></li>' +
      '<li><b>24명 총괄</b><span>멋쟁이사자처럼 14기 단체 프로젝트</span></li>' +
      "</ul>" +
      '<div class="pf-cta">' +
      '<a class="primary" href="/about/"><i class="fas fa-user"></i> About</a>' +
      '<a href="/posts/crewing/"><i class="fas fa-plane"></i> 대표 프로젝트 · 크루윙</a>' +
      '<a href="https://app.notion.com/p/420e77eb812681e78c67d76770c2c7cc" target="_blank" rel="noopener"><i class="fas fa-file-lines"></i> Notion 포트폴리오</a>' +
      '<a href="https://github.com/dongyuppen" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>' +
      "</div>";
    var label = document.createElement("div");
    label.className = "pf-section-label";
    label.textContent = "Projects & Posts";
    list.parentNode.insertBefore(hero, list);
    list.parentNode.insertBefore(label, list);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
