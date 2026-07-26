/*
 * app.js — Lógica da página inicial: catálogo, filtros e busca.
 */
(function () {
  EduUI.init("catalogo");

  var grid = document.getElementById("grid-cursos");
  var empty = document.getElementById("empty");
  var inputBusca = document.getElementById("busca");
  var filtrosEl = document.getElementById("filtros");

  var categoriaAtiva = "Todas";
  var termo = "";

  // Monta os chips de categoria
  EDU_DATA.categorias.forEach(function (cat) {
    var b = document.createElement("button");
    b.className = "chip" + (cat === "Todas" ? " active" : "");
    b.textContent = cat;
    b.setAttribute("aria-pressed", cat === "Todas" ? "true" : "false");
    b.addEventListener("click", function () {
      categoriaAtiva = cat;
      Array.prototype.forEach.call(filtrosEl.children, function (c) {
        var on = c === b;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", on ? "true" : "false");
      });
      render();
    });
    filtrosEl.appendChild(b);
  });

  // Filtro combinando categoria + termo de busca
  function filtrar() {
    var t = termo.trim().toLowerCase();
    return EDU_DATA.cursos.filter(function (c) {
      var okCat = categoriaAtiva === "Todas" || c.categoria === categoriaAtiva;
      var okBusca = !t ||
        c.titulo.toLowerCase().indexOf(t) !== -1 ||
        c.categoria.toLowerCase().indexOf(t) !== -1 ||
        c.instrutor.toLowerCase().indexOf(t) !== -1 ||
        c.resumo.toLowerCase().indexOf(t) !== -1;
      return okCat && okBusca;
    });
  }

  // Cria o HTML de um card de curso
  function cardHTML(c) {
    var total = c.aulas.length;
    var pct = EduStore.getPercentual(c.id, total);
    var feitas = EduStore.contarAulasFeitas(c.id, total);
    return '' +
      '<article class="card-curso">' +
        '<a href="curso.html?id=' + c.id + '" class="card-capa" aria-label="Abrir curso ' + EduUI.escapar(c.titulo) + '">' +
          '<img class="capa-img" src="' + c.capa + '" alt="' + EduUI.escapar(c.capaAlt) + '" loading="lazy" width="800" height="533" />' +
          '<span class="cat-tag">' + c.categoria + '</span>' +
        '</a>' +
        '<div class="card-body">' +
          '<div class="card-meta">' +
            '<span class="badge badge-nivel">' + c.nivel + '</span>' +
            '<span class="badge">' + EduIcons.svg("clock", 14) + c.duracao + '</span>' +
          '</div>' +
          '<h3><a href="curso.html?id=' + c.id + '">' + EduUI.escapar(c.titulo) + '</a></h3>' +
          '<p class="resumo">' + EduUI.escapar(c.resumo) + '</p>' +
          '<div class="card-instrutor">' +
            '<span class="avatar-sm">' +
              '<img src="' + c.instrutorFoto + '" alt="' + EduUI.escapar(c.instrutorAlt) + '" loading="lazy" width="60" height="60" />' +
            '</span>' +
            'Por ' + EduUI.escapar(c.instrutor) +
          '</div>' +
          (pct > 0
            ? '<div class="progress"><div class="progress-head"><span>' + feitas + ' de ' + total + ' aulas</span><span>' + pct + '%</span></div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div></div>'
            : '') +
          '<div class="card-actions">' +
            '<a class="btn ' + (pct > 0 ? 'btn-primary' : 'btn-ghost') + ' btn-block" href="curso.html?id=' + c.id + '">' +
              (pct > 0 ? 'Continuar curso' : 'Começar agora') +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function render() {
    var lista = filtrar();
    if (lista.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");
    grid.innerHTML = lista.map(cardHTML).join("");
    // Anima as barras de progresso ao entrar
    requestAnimationFrame(function () {
      Array.prototype.forEach.call(grid.querySelectorAll(".progress-fill"), function (el) {
        var w = el.style.width; el.style.width = "0%";
        requestAnimationFrame(function () { el.style.width = w; });
      });
    });
  }

  // Busca com pequeno atraso (debounce) para não renderizar a cada tecla
  var t;
  inputBusca.addEventListener("input", function (e) {
    termo = e.target.value;
    clearTimeout(t);
    t = setTimeout(render, 120);
  });

  render();
})();
