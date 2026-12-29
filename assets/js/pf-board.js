/* 첫 화면의 기록판. 한 칸은 실제로 센 것 하나다(헬스체크 1회, SQL 1개, 데이터 1건).
   수치의 출처: rolling-deploy-zero-downtime, jpa-onetoone-eager-n-plus-one, migration-data-outliers 글. */
(function () {
  var board = document.querySelector("[data-board]");
  if (!board) return;
  var canvas = board.querySelector("[data-grid]");
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  /* 각 묶음은 [색 이름, 칸 수, 설명]. "none"은 빈 칸이다. */
  var CASES = {
    deploy: {
      total: 500,
      href: "/posts/rolling-deploy-zero-downtime/",
      more: "어떻게 확인했는지 읽기",
      before: {
        value: "배포마다 약 40초 중단",
        runs: [["idle", 230], ["fail", 40, "요청을 받을 서버가 없는 약 40초"], ["idle", 230]],
        note: "한 칸은 1초입니다. 40초라는 길이를 그린 것이며 빨간 칸의 위치는 임의입니다.",
      },
      after: {
        value: "500회 호출, 실패 0건",
        runs: [["pass", 500, "200 응답"]],
        note: "배포하는 동안 헬스체크를 1초 간격으로 500회 이상 호출했습니다. 한 칸이 호출 1번입니다.",
      },
    },
    sql: {
      total: 223,
      href: "/posts/jpa-onetoone-eager-n-plus-one/",
      more: "2중 N+1을 찾은 과정 읽기",
      before: {
        value: "SQL 223회",
        runs: [["a", 101, "일정·설정·공항 101"], ["b", 60, "비행 정보 60"], ["c", 40, "공항 좌표 40"], ["d", 20, "친구 정보 20"], ["e", 2, "목록·항공사 2"]],
        note: "친구 20명 테스트 조건에서 친구 목록 API가 보낸 SQL입니다. 한 칸이 1번입니다.",
      },
      after: {
        value: "SQL 68회",
        runs: [["a", 6, "일정·설정·공항 6"], ["none", 95], ["none", 60], ["c", 40, "공항 좌표 40"], ["d", 20, "친구 정보 20"], ["e", 2, "목록·항공사 2"]],
        note: "빈 칸이 줄어든 155회입니다. 응답 시간은 재지 않았습니다.",
      },
    },
    data: {
      total: 2245,
      href: "/posts/migration-data-outliers/",
      more: "복구 기준을 정한 과정 읽기",
      before: {
        value: "비정상 비행시간 2,245건",
        runs: [["fail", 2245, "도착이 출발과 같거나 이르거나, 20시간 초과"]],
        note: "항공편 198,404건 중 1.13%입니다. 한 칸이 1건입니다.",
      },
      after: {
        value: "2,020건 복구",
        runs: [["a", 2020, "같은 편명·구간의 중앙값으로 복구 2,020"], ["idle", 225, "일정만 생성 225"]],
        note: "복구한 값은 실제 비행시간이 아닌 추정치입니다.",
      },
    },
  };

  var el = {
    value: board.querySelector("[data-value]"),
    legend: board.querySelector("[data-legend]"),
    note: board.querySelector("[data-note]"),
    more: board.querySelector("[data-more]"),
  };
  var now = { key: "deploy", state: "after" };
  var colors = [];
  var frame = 0;
  var settle = 0;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function css(name) {
    return getComputedStyle(board).getPropertyValue("--board-" + name).trim();
  }

  function cells(key, state) {
    var out = [];
    CASES[key][state].runs.forEach(function (run) {
      for (var i = 0; i < run[1]; i++) out.push(run[0]);
    });
    return out;
  }

  /* 칸 n개가 영역을 가장 크게 채우는 칸 크기 */
  function layout(n, width, height) {
    var size = Math.floor(Math.sqrt((width * height) / n));
    while (size > 2 && Math.floor(width / size) * Math.floor(height / size) < n) size--;
    return { size: size, cols: Math.floor(width / size) };
  }

  var pointer = null;
  var waves = [];
  var waving = 0;
  var tip = board.querySelector("[data-tip]");

  function draw(list, progress, previous) {
    var ratio = window.devicePixelRatio || 1;
    var width = canvas.clientWidth;
    var height = canvas.clientHeight;
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    var grid = layout(list.length, width, height);
    var gap = grid.size > 8 ? 2 : 1;
    var side = grid.size - gap;
    var palette = {};
    ["pass", "fail", "idle", "a", "b", "c", "d", "e", "none"].forEach(function (name) {
      palette[name] = css(name);
    });
    var now_ = performance.now();
    var reach = Math.max(36, grid.size * 4);
    var lifted = [];

    function square(x, y, scale, color) {
      var s = side * scale;
      ctx.fillStyle = color;
      ctx.fillRect(x + (side - s) / 2, y + (side - s) / 2, s, s);
    }

    for (var i = 0; i < list.length; i++) {
      var x = (i % grid.cols) * grid.size;
      var y = Math.floor(i / grid.cols) * grid.size;
      var scale = 1;
      var name = list[i];
      if (previous && progress < 1) {
        var local = Math.max(0, Math.min(1, (progress * 1.5 - i / list.length) / 0.5));
        if (local < 1) square(x, y, 1, palette[previous[i]]);
        if (!local) continue;
        /* 살짝 넘쳤다가 제자리로 */
        scale = 1 + 2.7 * Math.pow(local - 1, 3) + 1.7 * Math.pow(local - 1, 2);
      }
      for (var w = 0; w < waves.length; w++) {
        var ring = (now_ - waves[w].at) * 0.45;
        var off = Math.abs(Math.hypot(x - waves[w].x, y - waves[w].y) - ring);
        if (off < 30) scale -= 0.75 * (1 - off / 30) * Math.max(0, 1 - ring / 620);
      }
      if (pointer) {
        var d = Math.hypot(x + side / 2 - pointer.x, y + side / 2 - pointer.y);
        var under = pointer.x >= x && pointer.x < x + grid.size && pointer.y >= y && pointer.y < y + grid.size;
        if (under) scale = 1.9;
        else if (d < reach) scale -= 0.5 * (1 - d / reach);
      }
      if (scale > 1.01) lifted.push([x, y, scale, palette[name]]);
      else square(x, y, scale, palette[name]);
    }
    lifted.forEach(function (c) { square(c[0], c[1], c[2], c[3]); });
  }

  /* 화면에 올린 칸이 무엇을 센 것인지 */
  function describe(index) {
    var runs = CASES[now.key][now.state].runs;
    var seen = 0;
    for (var i = 0; i < runs.length; i++) {
      seen += runs[i][1];
      if (index < seen) {
        var what = runs[i][2] || (runs[i][0] === "none" ? "줄어든 SQL" : "정상 응답(그림)");
        return (index + 1).toLocaleString() + "번째 칸 · " + what;
      }
    }
    return "";
  }

  function point(event) {
    var box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }

  canvas.addEventListener("pointermove", function (event) {
    if (still) return;
    pointer = point(event);
    var grid = layout(colors.length, canvas.clientWidth, canvas.clientHeight);
    var col = Math.floor(pointer.x / grid.size);
    var index = Math.floor(pointer.y / grid.size) * grid.cols + col;
    var on = col < grid.cols && index >= 0 && index < colors.length;
    tip.hidden = !on;
    if (on) {
      tip.textContent = describe(index);
      tip.style.left = Math.min(pointer.x, canvas.clientWidth - tip.offsetWidth - 4) + "px";
      tip.style.top = pointer.y + "px";
    }
    if (!waving) draw(colors, 1);
  });
  canvas.addEventListener("pointerleave", function () {
    pointer = null;
    tip.hidden = true;
    if (!waving) draw(colors, 1);
  });
  canvas.addEventListener("pointerdown", function (event) {
    if (still) return;
    var p = point(event);
    waves.push({ x: p.x, y: p.y, at: performance.now() });
    if (waving) return;
    waving = requestAnimationFrame(function ripple(time) {
      waves = waves.filter(function (w) { return time - w.at < 1400; });
      draw(colors, 1);
      waving = waves.length ? requestAnimationFrame(ripple) : 0;
    });
  });

  /* 큰 숫자는 0에서부터 센다 */
  function countUp(text, progress) {
    return text.replace(/[\d,]+/, function (number) {
      var goal = Number(number.replace(/,/g, ""));
      return Math.round(goal * progress).toLocaleString("en-US");
    });
  }

  function render(animate) {
    var data = CASES[now.key];
    var view = data[now.state];
    var next = cells(now.key, now.state);
    var previous = colors.length === next.length ? colors : null;
    colors = next;
    el.value.textContent = view.value;
    el.note.textContent = view.note;
    el.more.textContent = data.more;
    el.more.setAttribute("href", data.href);
    canvas.setAttribute("aria-label", view.value + ". " + view.note);
    el.legend.textContent = "";
    view.runs.forEach(function (run) {
      if (!run[2]) return;
      var li = document.createElement("li");
      var dot = document.createElement("i");
      dot.style.background = css(run[0]);
      li.appendChild(dot);
      li.appendChild(document.createTextNode(run[2]));
      el.legend.appendChild(li);
    });
    board.querySelectorAll("[data-case]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.case === now.key));
    });
    board.querySelectorAll("[data-state]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.state === now.state));
    });

    tip.hidden = true;
    cancelAnimationFrame(frame);
    clearTimeout(settle);
    if (still || !animate || document.hidden) return draw(colors, 1);
    var start = null;
    var from = previous || colors.map(function () { return "none"; });
    frame = requestAnimationFrame(function step(time) {
      if (start === null) start = time;
      var progress = Math.min(1, (time - start) / 900);
      draw(colors, progress, from);
      el.value.textContent = countUp(view.value, progress);
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    /* 화면이 가려져 애니메이션이 멈춰도 마지막 모습은 남긴다 */
    settle = setTimeout(function () {
      cancelAnimationFrame(frame);
      el.value.textContent = view.value;
      draw(colors, 1);
    }, 1100);
  }

  var touched = false;
  board.querySelectorAll("button").forEach(function (button) {
    button.addEventListener("click", function () {
      touched = true;
      if (button.dataset.case) now = { key: button.dataset.case, state: "after" };
      else now.state = button.dataset.state;
      render(true);
    });
  });

  /* 처음에는 고치기 전을 보여 주고 한 번만 고친 뒤로 넘긴다. */
  if (!still) {
    now.state = "before";
    render(false);
    setTimeout(function () {
      if (touched) return;
      now.state = "after";
      render(true);
    }, 1800);
  } else render(false);

  var redraw = function () { draw(colors, 1); };
  window.addEventListener("resize", redraw);
  window.addEventListener("message", function (event) {
    if (event.data && event.data.id === "theme-updated") render(false);
  });
  new MutationObserver(function () { render(false); }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-bs-theme"],
  });
})();
