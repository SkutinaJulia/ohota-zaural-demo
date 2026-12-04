(function () {
  // Выбранная точка и дорога от аэропорта подсвечиваются, ссылка ведет в Яндекс Карты
  var places = document.querySelectorAll('.place');
  var navi = document.getElementById('navi');
  var BASE = '55.95512,65.41468';
  var SITE = 'https://yandex.ru/maps/';
  var EN = document.documentElement.lang === 'en';
  var TEXT = EN
    ? { route: 'Open this route in Yandex Maps', point: 'Open this place in Yandex Maps', base: 'Open the lodge in Yandex Maps' }
    : { route: 'Открыть этот маршрут в Яндекс Картах', point: 'Открыть эту точку в Яндекс Картах', base: 'Открыть базу в Яндекс Картах' };
  places.forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.dataset.key;
      var byRoad = Boolean(b.dataset.from);
      places.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      document.querySelectorAll('.road').forEach(function (r) {
        var on = r.dataset.road === key;
        r.classList.toggle('on', on);
        if (on) r.parentNode.insertBefore(r, r.parentNode.querySelector('text'));
      });
      document.querySelectorAll('.mark').forEach(function (m) {
        m.classList.toggle('on', m.dataset.mark === key || (byRoad && m.dataset.mark === 'base'));
      });
      if (byRoad) {
        navi.href = SITE + '?rtext=' + encodeURIComponent(b.dataset.from + '~' + BASE) + '&rtt=auto';
        navi.textContent = TEXT.route;
      } else {
        var p = (b.dataset.point || BASE).split(',');
        var ll = encodeURIComponent(p[1] + ',' + p[0]);
        navi.href = SITE + '?z=11&ll=' + ll + '&pt=' + ll;
        navi.textContent = b.dataset.point ? TEXT.point : TEXT.base;
      }
    });
  });
})();
