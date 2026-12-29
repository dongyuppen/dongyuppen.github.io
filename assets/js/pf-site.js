/* 사이트 공통: 밝게·어둡게 버튼, 목록 거르기, 상세 페이지의 문제 고르기, 소개 목차.
   스크립트가 없으면 모든 항목이 차례로 보인다. */
(function () {
  /* Chirpy의 Theme를 그대로 써서 글 화면과 같은 설정을 공유한다. */
  var mode = document.querySelector("[data-pf-mode]");
  if (mode && window.Theme) {
    mode.hidden = false;
    mode.addEventListener("click", function () {
      window.Theme.update(window.Theme.isDark ? window.Theme.Mode.LIGHT : window.Theme.Mode.DARK);
    });
  }

  /* 목록 거르기: [data-filter-root] 안의 버튼(data-key, data-value)과 검색창이 [data-item]을 고른다. */
  document.querySelectorAll("[data-filter-root]").forEach(function (root) {
    var items = root.querySelectorAll("[data-item]");
    var buttons = root.querySelectorAll("button[data-key]");
    var search = root.querySelector("input[type=search]");
    var empty = root.querySelector("[data-empty]");
    var picked = {};
    function apply() {
      var word = search ? search.value.trim().toLowerCase() : "";
      var shown = 0;
      items.forEach(function (item) {
        var ok = Object.keys(picked).every(function (key) {
          return !picked[key] || (item.dataset[key] || "").split("|").indexOf(picked[key]) >= 0;
        });
        if (ok && word) ok = item.textContent.toLowerCase().indexOf(word) >= 0;
        item.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    }
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var key = button.dataset.key;
        picked[key] = button.dataset.value;
        buttons.forEach(function (other) {
          if (other.dataset.key === key) other.setAttribute("aria-pressed", String(other === button));
        });
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
  });

  /* 이미지 확대: [data-zoom] 버튼 안의 이미지를 화면 위에 크게 띄운다. 아무 곳이나 누르거나 Esc 로 닫는다. */
  var box;
  document.querySelectorAll("[data-zoom]").forEach(function (button) {
    button.addEventListener("click", function () {
      var source = button.querySelector("img");
      if (!box) {
        box = document.createElement("dialog");
        box.className = "s-lightbox";
        box.innerHTML = '<button type="button" aria-label="닫기">×</button><img alt="">';
        box.addEventListener("click", function () { box.close(); });
        document.body.appendChild(box);
      }
      var big = box.querySelector("img");
      big.src = source.getAttribute("src");
      big.alt = source.alt;
      big.width = source.getAttribute("width");
      big.height = source.getAttribute("height");
      box.setAttribute("aria-label", source.alt);
      box.showModal();
    });
  });

  /* 상세 페이지: 문제 하나씩 보기 (탭) */
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[role=tab]"));
    var panels = root.querySelectorAll("[role=tabpanel]");
    if (!tabs.length) return;
    function show(index, focus) {
      tabs.forEach(function (tab, i) {
        tab.setAttribute("aria-selected", String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) tabs[index].focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { show(i); });
      tab.addEventListener("keydown", function (event) {
        var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        show((i + step + tabs.length) % tabs.length, true);
      });
    });
    root.classList.add("is-ready");
    show(0);
  });

  /* 소개: 본문의 큰 제목으로 목차를 만든다 */
  var toc = document.querySelector("[data-toc-list]");
  if (toc) {
    document.querySelectorAll("[data-toc-source] h2[id]").forEach(function (h) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent.trim();
      li.appendChild(a);
      toc.appendChild(li);
    });
  }

  var print = document.querySelector("[data-print]");
  if (print) {
    print.hidden = false;
    print.addEventListener("click", function () { window.print(); });
  }
})();
