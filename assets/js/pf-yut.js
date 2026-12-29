/* 윷놀이 맛보기: 윷 네 가락을 던지고 말 하나를 옮긴다. 게임의 규칙 엔진과는 무관하다. */
(function () {
  var NAMES = ["모", "도", "개", "걸", "윷"]; /* 배(평평한 면)가 나온 가락 수 */
  var STEPS = [5, 1, 2, 3, 4];
  var GRADES = ["1학년", "2학년", "3학년", "4학년", "졸업"];
  var CELLS = 20;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-yut]").forEach(function (root) {
    var sticks = Array.prototype.slice.call(root.querySelectorAll(".s-stick"));
    var button = root.querySelector("[data-throw]");
    var name = root.querySelector("[data-name]");
    var say = root.querySelector("[data-say]");
    var grade = root.querySelector("[data-grade]");
    var track = root.querySelector("[data-track]");
    var at = 0;
    var laps = 0;

    for (var i = 0; i < CELLS; i++) track.appendChild(document.createElement("li"));
    var cells = track.children;
    cells[0].className = "is-here";

    function walk(left, done) {
      if (!left) return done();
      cells[at].className = "";
      at = (at + 1) % CELLS;
      if (at === 0) {
        laps = Math.min(laps + 1, GRADES.length - 1);
        grade.textContent = GRADES[laps];
      }
      cells[at].className = "is-here";
      setTimeout(function () { walk(left - 1, done); }, still ? 0 : 150);
    }

    button.addEventListener("click", function () {
      if (laps === GRADES.length - 1) {
        laps = 0;
        cells[at].className = "";
        at = 0;
        cells[0].className = "is-here";
        grade.textContent = GRADES[0];
      }
      button.disabled = true;
      name.textContent = "…";
      say.textContent = "";
      var faces = sticks.map(function () { return Math.random() < 0.5; });
      sticks.forEach(function (stick, n) {
        stick.classList.remove("is-toss", "is-flat");
        void stick.offsetWidth; /* 애니메이션 다시 시작 */
        if (!still) stick.classList.add("is-toss");
        stick.style.animationDelay = n * 60 + "ms";
        stick.classList.toggle("is-flat", faces[n]);
      });
      setTimeout(function () {
        var flats = faces.filter(Boolean).length;
        var again = flats === 0 || flats === 4;
        name.textContent = NAMES[flats];
        say.textContent = STEPS[flats] + "칸" + (again ? ", 한 번 더!" : " 갑니다.");
        walk(STEPS[flats], function () {
          if (laps === GRADES.length - 1) say.textContent = "졸업했습니다!";
          button.disabled = false;
          button.textContent = laps === GRADES.length - 1 ? "처음부터" : "윷 던지기";
        });
      }, still ? 0 : 900);
    });
  });
})();
