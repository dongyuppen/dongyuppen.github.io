/* 푸터에 사이트 전체 누적 방문 수를 표시한다. 실패하면 아무것도 표시하지 않는다. */
(function () {
  var script = document.currentScript;
  var id = script && script.getAttribute("data-goatcounter-id");
  if (!id) return;

  function show() {
    var footerP = document.querySelector('footer[aria-label="Site Info"] p');
    if (!footerP || document.getElementById("pf-total-visits")) return;
    fetch("https://" + id + ".goatcounter.com/counter/TOTAL.json")
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then(function (d) {
        if (!d || !d.count) return;
        var span = document.createElement("span");
        span.id = "pf-total-visits";
        span.textContent = " · 누적 방문 " + d.count;
        footerP.appendChild(span);
      })
      .catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show);
  else show();
})();
