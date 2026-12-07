/* Compass background: 3 big compasses + small scattered ones in each section.
   Needs assets/images/compass-big.png and assets/images/compass-small.png. */
(function () {
var BIG = 'assets/images/compass-big.png', SMALL = 'assets/images/compass-small.png';
  var style = document.createElement('style');
   
  style.textContent =
    'section{isolation:isolate}' +
    'section>.cmp-layer{position:absolute!important;top:0;right:0;bottom:0;left:0;' +
      'margin:0;padding:0;overflow:hidden;pointer-events:none;z-index:-1!important}' +
    '.cmp-layer img{position:absolute;height:auto}' +
    '.cmp-big{opacity:.16}' +      /* visibility of the 3 big ones */
    '.cmp-small{opacity:.24}' +    /* visibility of the little ones */
    '.cmp-big.b1{width:520px;top:30px;right:-160px}' +
    '.cmp-big.b2{width:440px;top:calc(50% - 220px);left:-220px}' +
    '.cmp-big.b3{width:380px;bottom:-90px;right:-110px}' +
    '@media (max-width:1100px){.cmp-small{opacity:.14}}' +
    '@media (max-width:700px){.cmp-big{opacity:.1}.cmp-big.b1{width:300px;right:-130px}' +
      '.cmp-big.b2{width:260px;left:-140px}.cmp-big.b3{width:240px}}';

  /* little compass pattern: [distance from the side in %, size in px, tilt] */
  var SPOTS = [[3,70,-12],[9,38,20],[14,52,8],[2,30,-25],[7,90,15],[16,28,-6],[4,46,30],[11,62,-18]];

  function img(src, cls) {
    var el = document.createElement('img');
    el.src = src; el.alt = ''; el.className = cls;
    return el;
  }

  function scatter(section, layer) {
    layer.querySelectorAll('.cmp-small').forEach(function (el) { el.remove(); });
    var count = Math.max(6, Math.round(section.offsetHeight / 130));
    var step = (section.offsetHeight - 120) / count;
    for (var i = 0; i < count; i++) {
      var s = SPOTS[(i * 3) % SPOTS.length];
      var el = img(SMALL, 'cmp-small');
      el.style.width = s[1] + 'px';
      el.style.top = Math.round(60 + i * step) + 'px';
      el.style[i % 2 ? 'left' : 'right'] = s[0] + '%';
      el.style.transform = 'rotate(' + s[2] + 'deg)';
      layer.appendChild(el);
    }
  }

  function add() {
    document.head.appendChild(style);
    document.querySelectorAll('section').forEach(function (section) {
      if (section.querySelector(':scope > .cmp-layer')) return;
      if (getComputedStyle(section).position === 'static') section.style.position = 'relative';
      var layer = document.createElement('div');
      layer.className = 'cmp-layer';
      layer.setAttribute('aria-hidden', 'true');
      for (var n = 1; n <= 3; n++) layer.appendChild(img(BIG, 'cmp-big b' + n));
      section.insertBefore(layer, section.firstChild);
      scatter(section, layer);
      if (window.ResizeObserver) {
        new ResizeObserver(function () { scatter(section, layer); }).observe(section);
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
  else add();
})();
