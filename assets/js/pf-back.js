// 글 위 경로의 "포트폴리오" 링크를, 사이트 안에서 이동해 온 경우 "이전 페이지"로 바꾼다.
// 검색이나 공유 링크로 바로 들어와 돌아갈 곳이 없으면 원래대로 홈으로 간다.
(function () {
  var link = document.querySelector('#breadcrumb a[href="/"]');
  if (!link || !window.navigation || !navigation.currentEntry) return;

  // 같은 페이지 안의 바로가기(#...) 기록은 건너뛰고, 직전에 본 다른 페이지를 찾는다.
  function previousPage() {
    return navigation.entries()
      .slice(0, navigation.currentEntry.index)
      .reverse()
      .find(function (entry) {
        return entry.url && new URL(entry.url).pathname !== location.pathname;
      });
  }

  if (!previousPage()) return;
  link.textContent = '이전 페이지';
  link.addEventListener('click', function (event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var previous = previousPage();
    if (!previous) return;
    event.preventDefault();
    navigation.traverseTo(previous.key);
  });
})();
