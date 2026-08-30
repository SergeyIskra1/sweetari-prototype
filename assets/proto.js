/* Панель прототипа + общая шапка/подвал сайта + режим «гость / авторизован». */
(function () {
  var PAGES = [
    { f: 'index.html',     t: 'Главная' },
    { f: 'catalog.html',   t: 'Каталог' },
    { f: 'product.html',   t: 'Карточка товара' },
    { f: 'looks.html',     t: 'Образы Sweetari' },
    { f: 'size.html',      t: 'Как выбрать размер' },
    { f: 'cart.html',      t: 'Корзина' },
    { f: 'checkout.html',  t: 'Оформление заказа' },
    { f: 'payment.html',   t: 'Оплата' },
    { f: 'thanks.html',    t: 'Заказ принят' },
    { f: 'account.html',   t: 'Личный кабинет' },
    { f: 'order.html',     t: 'Заказ и отслеживание' },
    { f: 'return.html',    t: 'Возврат и обмен' },
    { f: 'story.html',     t: 'Наша история' },
    { f: 'wholesale.html', t: 'Партнёрам / опт' },
    { f: 'logistics.html', t: 'Доставка и оплата' },
    { f: 'admin.html',     t: 'Панель управления' },
    { f: 'scheme.html',    t: '— Схема логистики (служебная)' }
  ];

  var here = (location.pathname.split('/').pop() || 'index.html');
  var LS = { mob: 'sw_mob', auth: 'sw_auth' };

  function get(k, d) {
    try { var v = localStorage.getItem(k); return v === null ? d : v === '1'; } catch (e) { return d; }
  }
  function set(k, v) { try { localStorage.setItem(k, v ? '1' : '0'); } catch (e) {} }

  var mobOn = get(LS.mob, false);
  var authOn = get(LS.auth, false);

  /* Режим можно задать ссылкой: ?mob=1&auth=1 */
  var q = new URLSearchParams(location.search);
  if (q.has('mob'))  { mobOn  = q.get('mob')  !== '0'; set(LS.mob, mobOn); }
  if (q.has('auth')) { authOn = q.get('auth') !== '0'; set(LS.auth, authOn); }

  function apply() {
    document.body.classList.toggle('mob', mobOn);
    document.body.classList.toggle('auth', authOn);
  }

  /* ---------- панель прототипа ---------- */
  var bar = document.createElement('div');
  bar.className = 'toolbar';
  bar.innerHTML =
    '<div class="toolbar__brand">SWEETARI <span>· прототип</span></div>' +
    '<select id="pgSel" title="Страница прототипа">' +
      PAGES.map(function (p) {
        return '<option value="' + p.f + '"' + (p.f === here ? ' selected' : '') + '>' + p.t + '</option>';
      }).join('') +
    '</select>' +
    '<label class="tgl"><input type="checkbox" id="tAuth"> Вошёл в аккаунт</label>' +
    '<label class="tgl"><input type="checkbox" id="tMob"> Телефон</label>' +
    '<div class="toolbar__spacer"></div>';
  document.body.insertBefore(bar, document.body.firstChild);

  var cbM = document.getElementById('tMob');
  var cbA = document.getElementById('tAuth');
  cbM.checked = mobOn;
  cbA.checked = authOn;
  cbM.addEventListener('change', function () { mobOn = cbM.checked; set(LS.mob, mobOn); apply(); });
  cbA.addEventListener('change', function () { authOn = cbA.checked; set(LS.auth, authOn); apply(); });
  document.getElementById('pgSel').addEventListener('change', function (e) {
    if (e.target.value !== here) location.href = e.target.value;
  });

  /* ---------- общая шапка сайта ---------- */
  var NAV = [
    { h: 'catalog.html',   t: 'Новинки',           k: 'new' },
    { h: 'catalog.html',   t: 'Каталог ▾',         k: 'catalog' },
    { h: 'looks.html',     t: 'Образы Sweetari',   k: 'looks' },
    { h: 'size.html',      t: 'Как выбрать размер', k: 'size' },
    { h: 'story.html',     t: 'Наша история',      k: 'story' },
    { h: 'logistics.html', t: 'Доставка и оплата', k: 'delivery' }
  ];
  var active = document.body.getAttribute('data-nav') || '';

  function header() {
    return '' +
    '<div class="sec" style="padding:0; border-bottom:0;">' +
      '<div class="topbar">' +
        '<span>Город: <b>Москва</b> ▾</span>' +
        '<span>Доставка в 83 000 пунктов выдачи Ozon</span>' +
        '<span class="topbar__spacer"></span>' +
        '<span>8 800 000-00-00</span>' +
        '<a href="order.html">Отследить заказ</a>' +
      '</div>' +
    '</div>' +
    '<div class="sec" style="padding:0; border-bottom:0;">' +
      '<div class="hdr">' +
        '<div class="hdr__row">' +
          '<div class="burger"></div>' +
          '<a class="logo" href="index.html">SWEETARI</a>' +
          '<div class="hdr__search"><div class="fld">Поиск: «джемпер», «бордовый», «размер 50» <span class="muted">🔍</span></div></div>' +
          '<div class="hdr__ico">' +
            '<a class="ico" href="account.html"><i>♡</i><span>Избранное</span></a>' +
            '<a class="ico only-guest" href="account.html"><i>◱</i><span>Войти</span></a>' +
            '<a class="ico only-auth" href="account.html"><i>◱</i><span>Юлия · 1 240 ₽</span></a>' +
            '<a class="ico" href="cart.html"><i>▤</i><span>Корзина · 2</span></a>' +
          '</div>' +
        '</div>' +
        '<div class="nav">' +
          NAV.map(function (n) {
            return '<a href="' + n.h + '"' + (n.k === active ? ' class="on"' : '') + '>' + n.t + '</a>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function footer() {
    return '' +
    '<div class="sec" style="padding:0;">' +
      '<div class="ftr">' +
        '<div class="ftr__cols">' +
          '<div><h4>Покупателям</h4><ul>' +
            '<li><a href="logistics.html">Доставка и оплата</a></li>' +
            '<li><a href="return.html">Возврат и обмен</a></li>' +
            '<li><a href="size.html">Как выбрать размер</a></li>' +
            '<li><a href="order.html">Отследить заказ</a></li>' +
            '<li><a href="logistics.html">Частые вопросы</a></li>' +
            '<li><a href="#">Подарочный сертификат</a></li>' +
          '</ul></div>' +
          '<div><h4>Бренд</h4><ul>' +
            '<li><a href="story.html">Наша история</a></li>' +
            '<li><a href="looks.html">Образы Sweetari</a></li>' +
            '<li><a href="size.html">Уход за трикотажем</a></li>' +
            '<li><a href="#">Контакты</a></li>' +
          '</ul></div>' +
          '<div><h4>Партнёрам</h4><ul>' +
            '<li><a href="wholesale.html"><b>Оптовым покупателям</b></a></li>' +
            '<li><a href="wholesale.html">Условия сотрудничества</a></li>' +
          '</ul>' +
          '<h4 class="mt16">Мы в соцсетях</h4>' +
          '<div class="row" style="gap:8px;"><span class="tag">VK</span><span class="tag">TG</span><span class="tag">Inst</span></div></div>' +
          '<div><h4>Личный кабинет</h4><ul>' +
            '<li class="only-guest"><a href="account.html">Войти или зарегистрироваться</a></li>' +
            '<li><a href="account.html">Мои заказы</a></li>' +
            '<li><a href="account.html">Мой клуб и бонусы</a></li>' +
            '<li><a href="account.html">Избранное</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="ftr__bot">' +
          '<span>ИП [реквизиты] · ИНН [номер] · ОГРНИП [номер]</span>' +
          '<span>Публичная оферта</span>' +
          '<span>Политика обработки персональных данных</span>' +
          '<span>© 2026 SWEETARI</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  var h = document.querySelector('[data-site-header]');
  if (h) h.outerHTML = header();
  var f = document.querySelector('[data-site-footer]');
  if (f) f.outerHTML = footer();

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (a && (a.getAttribute('href') === '#' || a.getAttribute('href') === '')) e.preventDefault();
  });

  apply();
})();
