(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Entrada por sección al hacer scroll
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  // Formulario de ideas: abre el correo con el problema ya escrito.
  var form = document.getElementById('idea-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = (form.querySelector('input') || {}).value || '';
      var body = encodeURIComponent('Ojalá existiera una app que ' + val.trim());
      window.location.href = 'mailto:hola@ucqh.app?subject=' +
        encodeURIComponent('Una app que falta') + '&body=' + body;
    });
  }

  // Firma de movimiento: el "blanco" juega con la respuesta y con el color, nunca la fija.
  var blank = document.getElementById('blank');
  if (blank && !reduce) {
    var slots = [
      { w: 'apps', bg: '#c6f23f', fg: '#141418' },
      { w: 'cosas', bg: '#2f4bff', fg: '#ffffff' },
      { w: 'preguntas', bg: '#c6f23f', fg: '#141418' },
      { w: 'lo que falta', bg: '#2f4bff', fg: '#ffffff' },
      { w: 'menos ruido', bg: '#c6f23f', fg: '#141418' }
    ], i = 0;
    setInterval(function () {
      i = (i + 1) % slots.length;
      blank.style.opacity = 0;
      setTimeout(function () {
        blank.textContent = slots[i].w;
        blank.style.background = slots[i].bg;
        blank.style.color = slots[i].fg;
        blank.style.opacity = 1;
      }, 200);
    }, 2200);
  }
})();
