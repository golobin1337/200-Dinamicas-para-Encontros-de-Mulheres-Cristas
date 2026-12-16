// ===== FAQ: fecha os demais itens ao abrir um (comportamento acordeão) =====
document.addEventListener('DOMContentLoaded', function () {
  var itens = document.querySelectorAll('.faq-item');
  itens.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        itens.forEach(function (outro) {
          if (outro !== item) outro.removeAttribute('open');
        });
      }
    });
  });
});
