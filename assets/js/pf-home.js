/* 홈: 프로젝트 고르기와 밝게·어둡게 버튼. 스크립트가 없으면 모든 프로젝트가 차례로 보인다. */
(function () {
  var viewer = document.querySelector("[data-pf-viewer]");
  if (viewer) {
    var picks = viewer.querySelectorAll("[data-pick]");
    var panels = viewer.querySelectorAll("[data-project]");

    function show(id) {
      var found = false;
      panels.forEach(function (panel) {
        if (panel.id === id) found = true;
      });
      if (!found) return false;
      panels.forEach(function (panel) {
        panel.hidden = panel.id !== id;
      });
      picks.forEach(function (pick) {
        if (pick.dataset.pick === id) pick.setAttribute("aria-current", "true");
        else pick.removeAttribute("aria-current");
      });
      return true;
    }

    viewer.classList.add("is-ready");
    if (!show(location.hash.slice(1))) show(panels[0].id);
    else {
      /* 글꼴·이미지가 자리를 잡은 뒤에 옮겨야 위치가 맞는다 */
      window.addEventListener("load", function () {
        setTimeout(function () {
          viewer.scrollIntoView({ behavior: "instant" });
        }, 0);
      });
    }

    picks.forEach(function (pick) {
      pick.addEventListener("click", function (event) {
        event.preventDefault();
        show(pick.dataset.pick);
        history.replaceState(null, "", "#" + pick.dataset.pick);
      });
    });
    window.addEventListener("hashchange", function () {
      if (show(location.hash.slice(1))) viewer.scrollIntoView();
    });
  }

  /* Chirpy의 Theme를 그대로 써서 블로그와 같은 설정을 공유한다. */
  var mode = document.querySelector("[data-pf-mode]");
  if (mode && window.Theme) {
    mode.hidden = false;
    mode.addEventListener("click", function () {
      window.Theme.update(window.Theme.isDark ? window.Theme.Mode.LIGHT : window.Theme.Mode.DARK);
    });
  }
})();
