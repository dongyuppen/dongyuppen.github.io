/* 배포 그림: 요청 점이 흐르는 동안 서버를 한 대씩(또는 한 대뿐인 서버를) 바꾼다.
   화면에 보일 때만 움직이고, 동작 줄이기 설정에서는 결과만 보여 준다. */
(function () {
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-sim]").forEach(setup);

  function setup(root) {
    var stage = root.querySelector("[data-stage]");
    var canvas = stage.querySelector("canvas");
    var ctx = canvas.getContext("2d");
    var button = root.querySelector("[data-deploy]");
    var stepText = root.querySelector("[data-step]");
    var out = {
      sent: root.querySelector("[data-sent]"),
      ok: root.querySelector("[data-ok]"),
      fail: root.querySelector("[data-fail]"),
    };
    var node = {};
    stage.querySelectorAll("[data-node]").forEach(function (el) { node[el.dataset.node] = el; });

    var mode = "rolling";
    var servers = [{ up: true, pooled: true }, { up: true, pooled: true }];
    var dots = [];
    var plan = null;
    var count = { sent: 0, ok: 0, fail: 0 };
    var turn = 0;
    var spawnIn = 0;
    var last = 0;
    var frame = 0;
    var visible = false;

    function set(i, kind, label, version) {
      var el = node["s" + i];
      el.dataset.kind = kind;
      el.querySelector("[data-state]").textContent = label;
      if (version) el.querySelector("[data-version]").textContent = version;
    }

    function reset() {
      plan = null;
      dots = [];
      count = { sent: 0, ok: 0, fail: 0 };
      [0, 1].forEach(function (i) {
        servers[i] = { up: true, pooled: true };
        set(i, "on", "응답 중", "이전 버전");
      });
      button.disabled = false;
      button.textContent = "배포 시작";
      stepText.textContent = "배포 시작을 눌러 보세요.";
      show();
    }

    function show() {
      out.sent.textContent = count.sent;
      out.ok.textContent = count.ok;
      out.fail.textContent = count.fail;
    }

    /* 각 단계는 [걸리는 시간(ms), 설명, 할 일] */
    function steps() {
      if (mode === "single") {
        return [
          [700, "실행 중인 컨테이너를 멈춥니다.", function () { servers[0].up = false; set(0, "off", "멈춤"); }],
          [1400, "새 이미지를 받습니다. 요청을 받을 서버가 없습니다.", function () { set(0, "work", "이미지 받는 중"); }],
          [3200, "Spring Boot가 켜지는 약 40초 동안 요청이 실패합니다.", function () { set(0, "work", "켜지는 중"); }],
          [1500, "새 버전이 응답하기 시작합니다.", function () { servers[0].up = true; set(0, "new", "응답 중", "새 버전"); }],
        ];
      }
      var list = [];
      [0, 1].forEach(function (i) {
        var name = "서버 " + (i + 1);
        list.push(
          [800, name + "을 타깃그룹에서 뺍니다. 새 요청은 다른 서버로 갑니다.", function () { servers[i].pooled = false; set(i, "out", "타깃그룹에서 제외"); }],
          [1400, "처리 중이던 요청이 끝나기를 20초 기다립니다.", function () { set(i, "out", "연결 비우는 중"); }],
          [1700, name + "에 새 버전을 배포합니다.", function () { servers[i].up = false; set(i, "work", "배포 중", "새 버전"); }],
          [900, "타깃그룹에 다시 넣고 헬스체크 통과를 기다립니다.", function () { set(i, "work", "헬스체크 중"); }],
          [900, "통과한 뒤에야 다음으로 넘어갑니다.", function () { servers[i].up = true; servers[i].pooled = true; set(i, "new", "응답 중"); }]
        );
      });
      return list;
    }

    function start() {
      reset();
      button.disabled = true;
      button.textContent = "배포 중";
      var list = steps();
      if (still) {
        list.forEach(function (s) { s[2](); });
        button.disabled = false;
        button.textContent = "다시 배포";
        stepText.textContent = mode === "single"
          ? "서버가 1대면 새 버전이 켜지는 동안 요청이 실패합니다."
          : "2대를 한 대씩 바꾸면 남은 한 대가 요청을 받아 실패가 없습니다.";
        return;
      }
      plan = { list: list, index: -1, left: 0, done: false };
      run();
    }

    function advance(dt) {
      if (!plan || plan.done) return;
      plan.left -= dt;
      while (plan.left <= 0) {
        plan.index++;
        if (plan.index >= plan.list.length) { plan.done = true; return; }
        var s = plan.list[plan.index];
        plan.left += s[0];
        stepText.textContent = s[1];
        s[2]();
      }
    }

    function finishIfDone() {
      if (!plan || !plan.done) return;
      if (dots.some(function (d) { return d.counted; })) return;
      plan = null;
      button.disabled = false;
      button.textContent = "다시 배포";
      stepText.textContent = count.fail
        ? "배포 끝. 요청 " + count.sent + "개 중 " + count.fail + "개가 실패했습니다."
        : "배포 끝. 요청 " + count.sent + "개가 모두 성공했습니다.";
    }

    function center(el) {
      var a = el.getBoundingClientRect();
      var b = stage.getBoundingClientRect();
      return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
    }

    function spawn() {
      var target = 0;
      if (mode === "rolling") {
        var pool = [0, 1].filter(function (i) { return servers[i].pooled; });
        target = pool[turn++ % pool.length];
      }
      var counted = !!(plan && !plan.done);
      if (counted) count.sent++;
      dots.push({ target: target, t: 0, back: false, good: true, counted: counted });
    }

    function position(d) {
      var path = [center(node.user)];
      if (mode === "rolling") path.push(center(node.lb));
      path.push(center(node["s" + d.target]));
      if (d.back) path.reverse();
      var seg = Math.min(path.length - 2, Math.floor(d.t * (path.length - 1)));
      var local = d.t * (path.length - 1) - seg;
      return {
        x: path[seg].x + (path[seg + 1].x - path[seg].x) * local,
        y: path[seg].y + (path[seg + 1].y - path[seg].y) * local,
      };
    }

    function draw() {
      var ratio = window.devicePixelRatio || 1;
      var w = stage.clientWidth;
      var h = stage.clientHeight;
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      var css = getComputedStyle(root);
      var color = function (name) { return css.getPropertyValue(name).trim(); };

      var from = center(node.user);
      ctx.strokeStyle = color("--line");
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (mode === "rolling") {
        var mid = center(node.lb);
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(mid.x, mid.y);
        [0, 1].forEach(function (i) {
          var to = center(node["s" + i]);
          ctx.moveTo(mid.x, mid.y);
          ctx.lineTo(to.x, to.y);
        });
      } else {
        var one = center(node.s0);
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(one.x, one.y);
      }
      ctx.stroke();

      dots.forEach(function (d) {
        var p = position(d);
        ctx.fillStyle = color(d.back ? (d.good ? "--ok" : "--bad") : "--cobalt");
        ctx.beginPath();
        ctx.arc(p.x, p.y, d.back && !d.good ? 7 : 5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function tick(now) {
      frame = 0;
      var dt = Math.min(50, now - (last || now));
      last = now;
      advance(dt);
      spawnIn -= dt;
      if (spawnIn <= 0) {
        spawn();
        spawnIn = plan && !plan.done ? 180 : 420;
      }
      dots.forEach(function (d) {
        d.t += dt / (d.back ? 700 : 1100);
        if (d.t < 1 || d.back) return;
        d.back = true;
        d.t = 0;
        d.good = servers[d.target].up;
        if (d.counted) count[d.good ? "ok" : "fail"]++;
      });
      dots = dots.filter(function (d) { return !(d.back && d.t >= 1); });
      show();
      finishIfDone();
      draw();
      run();
    }

    function run() {
      if (still || frame || !visible || document.hidden) return;
      frame = requestAnimationFrame(tick);
    }

    function pause() {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }

    root.querySelectorAll("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        mode = b.dataset.mode;
        stage.classList.toggle("is-single", mode === "single");
        root.querySelectorAll("[data-mode]").forEach(function (o) {
          o.setAttribute("aria-pressed", String(o === b));
        });
        reset();
        draw();
      });
    });
    button.addEventListener("click", start);
    document.addEventListener("visibilitychange", function () {
      pause();
      run();
    });
    window.addEventListener("resize", draw);
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) run();
      else pause();
    }).observe(stage);

    reset();
    draw();
  }
})();
