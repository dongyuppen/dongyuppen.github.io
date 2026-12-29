/* 윷놀이 맛보기: 윷 네 가락을 던지고 말 하나를 29칸 윷판에서 옮긴다.
   칸 번호·좌표·길은 게임 저장소의 규칙 문서(docs/game-board.md)와 같다. */
(function () {
  var NAMES = ["모", "도", "개", "걸", "윷"]; /* 배(평평한 면)가 나온 가락 수 */
  var STEPS = [5, 1, 2, 3, 4];
  var GRADES = ["1학년", "2학년", "3학년", "4학년", "졸업"];
  var SVG = "http://www.w3.org/2000/svg";
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 0(참먹이)은 오른쪽 아래. 반시계 방향으로 5(오른쪽 위) → 10(왼쪽 위) → 15(왼쪽 아래) → 0 */
  var START = [370, 370], C5 = [370, 30], C10 = [30, 30], C15 = [30, 370], ROOM = [200, 200];
  var POINT = {};
  function place(ids, from, to, first) {
    var parts = first ? ids.length : ids.length + 1;
    ids.forEach(function (id, i) {
      var k = (first ? i : i + 1) / parts;
      POINT[id] = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k];
    });
  }
  place([0, 1, 2, 3, 4], START, C5, true);
  place([5, 6, 7, 8, 9], C5, C10, true);
  place([10, 11, 12, 13, 14], C10, C15, true);
  place([15, 16, 17, 18, 19], C15, START, true);
  POINT[22] = ROOM;
  place([20, 21], C5, ROOM);
  place([23, 24], ROOM, C15);
  place([25, 26], C10, ROOM);
  place([27, 28], ROOM, START);

  /* 출발 칸에서 앞으로 갈 때 밟는 칸들. 모서리·방에서 멈췄다 출발하면 지름길. */
  function outer(first) {
    var list = [];
    for (var n = first; n <= 19; n++) list.push(n);
    return list;
  }
  var D1 = [20, 21, 22, 23, 24].concat(outer(15));
  var D2 = [25, 26, 22, 27, 28];
  function route(node) {
    if (node === 5) return D1;
    if (node === 10) return D2;
    if (node === 22) return [27, 28];
    if (node >= 25) return D2.slice(D2.indexOf(node) + 1);
    if (node >= 20) return D1.slice(D1.indexOf(node) + 1);
    return outer(node + 1);
  }

  function make(tag, attrs, parent) {
    var el = document.createElementNS(SVG, tag);
    Object.keys(attrs).forEach(function (key) { el.setAttribute(key, attrs[key]); });
    parent.appendChild(el);
    return el;
  }

  function draw(board) {
    [[0, 5], [5, 10], [10, 15], [15, 0], [5, 15], [10, 0]].forEach(function (pair) {
      var a = POINT[pair[0]], b = POINT[pair[1]];
      make("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: "s-yut-line" }, board);
    });
    for (var id = 0; id < 29; id++) {
      var big = id === 0 || id === 5 || id === 10 || id === 15 || id === 22;
      var p = POINT[id];
      make("circle", { cx: p[0], cy: p[1], r: big ? 18 : 10, "data-id": id, class: big ? "s-yut-node is-big" : "s-yut-node" }, board);
      if (big) make("circle", { cx: p[0], cy: p[1], r: 11, class: "s-yut-ring" }, board);
    }
    /* 도는 방향: 오른쪽 위로, 위 왼쪽으로, 왼쪽 아래로, 아래 오른쪽으로 */
    [[392, 200, -90], [200, 8, 180], [8, 200, 90], [200, 392, 0]].forEach(function (a) {
      make("path", { d: "M-6,-7 L5,0 L-6,7", transform: "translate(" + a[0] + "," + a[1] + ") rotate(" + a[2] + ")", class: "s-yut-arrow" }, board);
    });
    var label = make("text", { x: 370, y: 412, "text-anchor": "middle", class: "s-yut-label" }, board);
    label.textContent = "출발·도착";
    var piece = make("g", { "data-piece": "", class: "s-yut-piece" }, board);
    make("circle", { r: 15 }, piece);
    make("circle", { r: 5, class: "s-yut-dot" }, piece);
    return piece;
  }

  document.querySelectorAll("[data-yut]").forEach(function (root) {
    var sticks = Array.prototype.slice.call(root.querySelectorAll(".s-stick"));
    var button = root.querySelector("[data-throw]");
    var name = root.querySelector("[data-name]");
    var say = root.querySelector("[data-say]");
    var grade = root.querySelector("[data-grade]");
    var piece = draw(root.querySelector("[data-board]"));
    var at = null; /* null = 판에 오르기 전 */
    var finishes = 0;

    function show(node) {
      var p = POINT[node === null ? 0 : node];
      piece.style.transform = "translate(" + p[0] + "px," + p[1] + "px)";
      piece.dataset.node = node === null ? "wait" : node;
      piece.dataset.x = p[0];
      piece.dataset.y = p[1];
      piece.classList.toggle("is-waiting", node === null);
    }

    function walk(path, done) {
      if (!path.length) return done();
      show(path[0]);
      setTimeout(function () { walk(path.slice(1), done); }, still ? 0 : 200);
    }

    function move(steps, done) {
      var ahead = route(at === null ? 0 : at);
      var finished = steps > ahead.length;
      var path = finished ? ahead.concat(0) : ahead.slice(0, steps);
      walk(path, function () {
        if (finished) {
          finishes++;
          grade.textContent = GRADES[finishes];
          at = null;
          show(at);
        } else {
          at = path[path.length - 1];
        }
        done(finished);
      });
    }

    show(at);

    button.addEventListener("click", function () {
      if (finishes === GRADES.length - 1) {
        finishes = 0;
        at = null;
        show(at);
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
        var text = STEPS[flats] + "칸" + (again ? ", 한 번 더!" : " 갑니다.");
        name.textContent = NAMES[flats];
        say.textContent = text;
        move(STEPS[flats], function (finished) {
          if (finishes === GRADES.length - 1) say.textContent = "졸업했습니다!";
          else if (finished) say.textContent = "날았습니다! 진급합니다.";
          else if (at === 5 || at === 10) say.textContent = text + " 모서리에 멈춰 다음엔 지름길!";
          else if (at === 22) say.textContent = text + " 가운데에 멈춰 다음엔 도착점 쪽으로!";
          button.disabled = false;
          button.textContent = finishes === GRADES.length - 1 ? "처음부터" : "윷 던지기";
        });
      }, still ? 0 : 900);
    });
  });
})();
