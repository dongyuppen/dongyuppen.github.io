/* GoatCounter 방문 수 표시: ① 푸터의 사이트 전체 누적 방문 ② 목록 카드의 글별 조회수.
   요청이 실패하면 아무것도 표시하지 않는다. */
(function () {
  var script = document.currentScript;
  var id = script && script.getAttribute("data-goatcounter-id");
  if (!id) return;
  var base = "https://" + id + ".goatcounter.com/counter/";

  // 카운터 API는 기록이 없는 경로에 404와 함께 {"count":"0"}을 돌려주므로 상태 코드와 무관하게 본문을 읽는다.
  function getCount(path) {
    return fetch(base + encodeURIComponent(path) + ".json")
      .then(function (r) {
        return r.json();
      })
      .then(function (d) {
        return d && d.count ? d.count : null;
      })
      .catch(function () {
        return null;
      });
  }

  function showTotal() {
    var footerP = document.querySelector('footer[aria-label="Site Info"] p');
    if (!footerP || document.getElementById("pf-total-visits")) return;
    getCount("TOTAL").then(function (count) {
      if (!count) return;
      var span = document.createElement("span");
      span.id = "pf-total-visits";
      span.textContent = " · 누적 방문 " + count;
      footerP.appendChild(span);
    });
  }

  function showCardViews() {
    var cards = document.querySelectorAll("#post-list a.post-preview, #tech-post-list a.post-preview");
    cards.forEach(function (a) {
      var meta = a.querySelector(".post-meta .me-auto");
      if (!meta || meta.querySelector(".pf-card-views")) return;
      var path = new URL(a.href, location.href).pathname;
      getCount(path).then(function (count) {
        if (!count) return;
        var span = document.createElement("span");
        span.className = "pf-card-views ms-2";
        span.innerHTML = '<i class="far fa-eye fa-fw me-1"></i>' + count + " views";
        meta.appendChild(span);
      });
    });
  }

  function run() {
    showTotal();
    showCardViews();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
