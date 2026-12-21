/* 테마 색상 선택.
   화면이 그려지기 전에 저장된 색을 적용해야 해서 <head>에서 defer 없이 불러온다.
   색 값은 pf-design.css에 있고, 라이트/다크 전환은 Chirpy 기본 버튼이 맡는다. */
(function () {
  var KEY = "pf-color";
  var COLORS = [
    ["sky", "하늘 세이지"],
    ["lavender", "라벤더 민트"],
    ["apricot", "살구 로즈"],
    ["white", "화이트"],
    ["gray", "그레이"]
  ];
  var root = document.documentElement;

  function read() {
    try {
      var saved = localStorage.getItem(KEY);
      for (var i = 0; i < COLORS.length; i++) if (COLORS[i][0] === saved) return saved;
    } catch (e) {
      /* 저장소를 쓸 수 없는 브라우저에서는 기본색 */
    }
    return COLORS[0][0];
  }

  function apply(color) {
    root.setAttribute("data-pf-color", color);
  }

  function build() {
    var bottom = document.querySelector("#sidebar .sidebar-bottom");
    var slot = document.querySelector("[data-pf-colors]");
    if ((!bottom && !slot) || document.querySelector(".pf-colors")) return;
    var current = root.getAttribute("data-pf-color");
    var group = document.createElement("fieldset");
    group.className = "pf-colors";
    var legend = document.createElement("legend");
    legend.textContent = "테마 색상";
    group.appendChild(legend);

    COLORS.forEach(function (color) {
      var label = document.createElement("label");
      label.title = color[1];
      var input = document.createElement("input");
      input.type = "radio";
      input.name = "pf-color";
      input.value = color[0];
      input.checked = color[0] === current;
      input.setAttribute("aria-label", color[1]);
      input.style.setProperty("--pf-swatch", "var(--pf-swatch-" + color[0] + ")");
      input.addEventListener("change", function () {
        apply(color[0]);
        try {
          localStorage.setItem(KEY, color[0]);
        } catch (e) {
          /* 저장하지 못해도 이 화면에는 적용된다 */
        }
      });
      label.appendChild(input);
      group.appendChild(label);
    });

    if (slot) slot.appendChild(group);
    else bottom.parentNode.insertBefore(group, bottom);
  }

  apply(read());
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
