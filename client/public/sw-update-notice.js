/* نافذة تنبيه تحديث بيانات التوثيق الوطني — صفحة تسجيل الدخول */
(function () {
  'use strict';

  var LOADER_MS = 3000;
  var REGISTER_URL = '/register';
  var busy = false;
  var observer = null;

  var CSS = [
    '#sw-un-loader{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.86);direction:rtl;font-family:"Janna LT","Tajawal",Arial,sans-serif}',
    '#sw-un-loader .sw-un-spin{width:66px;height:66px;border-radius:50%;border:5px solid rgba(138,21,56,.16);border-top-color:#8A1538;animation:sw-un-rot .8s linear infinite}',
    '@keyframes sw-un-rot{to{transform:rotate(360deg)}}',
    '#sw-un-overlay{position:fixed;inset:0;z-index:2147483001;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,20,20,.55);direction:rtl;font-family:"Janna LT","Tajawal",Arial,sans-serif;animation:sw-un-fade .18s ease-out}',
    '@keyframes sw-un-fade{from{opacity:0}to{opacity:1}}',
    '#sw-un-overlay .sw-un-box{width:100%;max-width:430px;background:#fff;border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.28);padding:28px 24px 22px;text-align:center;animation:sw-un-pop .22s ease-out}',
    '@keyframes sw-un-pop{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}',
    '#sw-un-overlay .sw-un-ico{width:62px;height:62px;margin:0 auto 16px;border-radius:50%;background:rgba(138,21,56,.1);display:flex;align-items:center;justify-content:center}',
    '#sw-un-overlay .sw-un-ico svg{width:32px;height:32px;fill:#8A1538}',
    '#sw-un-overlay .sw-un-text{margin:0 0 22px;font-size:19px;line-height:1.75;font-weight:700;color:#1f1f1f}',
    '#sw-un-overlay .sw-un-actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}',
    '#sw-un-overlay .sw-un-btn{min-width:132px;padding:12px 22px;border-radius:10px;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;transition:background .15s,color .15s,box-shadow .15s;border:1.5px solid #8A1538}',
    '#sw-un-overlay .sw-un-primary{background:#8A1538;color:#fff}',
    '#sw-un-overlay .sw-un-primary:hover{background:#6f1029}',
    '#sw-un-overlay .sw-un-ghost{background:#fff;color:#8A1538}',
    '#sw-un-overlay .sw-un-ghost:hover{background:#f7eef1}',
    '@media (max-width:480px){#sw-un-overlay .sw-un-box{padding:24px 18px 18px}#sw-un-overlay .sw-un-text{font-size:17px}#sw-un-overlay .sw-un-btn{flex:1 1 100%}}'
  ].join('');

  function injectCss() {
    if (document.getElementById('sw-un-style')) return;
    var st = document.createElement('style');
    st.id = 'sw-un-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function showLoader() {
    injectCss();
    if (document.getElementById('sw-un-loader')) return;
    var d = document.createElement('div');
    d.id = 'sw-un-loader';
    d.setAttribute('role', 'status');
    d.setAttribute('aria-label', 'جارٍ التحميل');
    d.innerHTML = '<div class="sw-un-spin"></div>';
    document.body.appendChild(d);
  }

  function hideLoader() {
    var d = document.getElementById('sw-un-loader');
    if (d && d.parentNode) d.parentNode.removeChild(d);
  }

  function closeModal() {
    var m = document.getElementById('sw-un-overlay');
    if (m && m.parentNode) m.parentNode.removeChild(m);
    busy = false;
  }

  function showModal() {
    injectCss();
    if (document.getElementById('sw-un-overlay')) return;
    var m = document.createElement('div');
    m.id = 'sw-un-overlay';
    m.innerHTML =
      '<div class="sw-un-box" role="dialog" aria-modal="true" aria-labelledby="sw-un-title">' +
        '<div class="sw-un-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg></div>' +
        '<p class="sw-un-text" id="sw-un-title">عليك تحديث معلوماتك في نظام التوثيق الوطني</p>' +
        '<div class="sw-un-actions">' +
          '<button type="button" class="sw-un-btn sw-un-primary" id="sw-un-continue">استمرار</button>' +
          '<button type="button" class="sw-un-btn sw-un-ghost" id="sw-un-cancel">إلغاء</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);

    var btnGo = document.getElementById('sw-un-continue');
    var btnNo = document.getElementById('sw-un-cancel');
    if (btnGo) btnGo.addEventListener('click', function () { window.location.href = REGISTER_URL; });
    if (btnNo) btnNo.addEventListener('click', closeModal);
    m.addEventListener('click', function (e) { if (e.target === m) closeModal(); });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { closeModal(); document.removeEventListener('keydown', esc); }
    });
    if (btnGo) btnGo.focus();
  }

  function start(e) {
    if (busy) return;
    if (e) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }
    busy = true;
    showLoader();
    setTimeout(function () {
      hideLoader();
      showModal();
    }, LOADER_MS);
  }

  /* ابحث عن زر "استمر" واربط المعالج به مباشرة */
  function findAndBind() {
    var btn = document.querySelector('a[aria-label="استمر"]');
    if (!btn) return false;

    /* إزالة الرابط الأصلي لمنع Wix من التنقل */
    btn.removeAttribute('href');
    btn.setAttribute('role', 'button');
    btn.style.cursor = 'pointer';

    /* ربط المعالج مباشرة بالزر — capture + bubble معاً */
    btn.addEventListener('click', start, true);
    btn.addEventListener('click', start, false);

    /* أيضاً اعتراض حدث mousedown لمنع Wix */
    btn.addEventListener('mousedown', function(e) {
      e.preventDefault();
      e.stopPropagation();
    }, true);

    return true;
  }

  /* المحاولة الأولى فوراً */
  if (findAndBind()) {
    /* نجح — لا حاجة للمراقب */
  } else {
    /* استخدم MutationObserver لانتظار ظهور الزر */
    observer = new MutationObserver(function () {
      if (findAndBind()) {
        observer.disconnect();
        observer = null;
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });

    /* أمان: توقف عن المراقبة بعد 30 ثانية */
    setTimeout(function () {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    }, 30000);
  }

  /* اعتراض النقر على مستوى document كخط دفاع أخير */
  document.addEventListener('click', function (e) {
    var target = e.target;
    // تجول لأعلى للبحث عن الزر
    while (target && target !== document) {
      if (target.tagName === 'A' && target.getAttribute('aria-label') === 'استمر') {
        start(e);
        return;
      }
      target = target.parentNode;
    }
  }, true);

})();