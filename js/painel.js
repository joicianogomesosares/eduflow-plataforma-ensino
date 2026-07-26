/*
 * painel.js — "Meu Painel".
 * Lê o progresso do localStorage e monta os cartões de estatística
 * e a lista de cursos em andamento / concluídos.
 */
(function () {
  EduUI.init("painel");

  var user = EduStore.getUser();
  if (user && user.nome) {
    document.getElementById("saudacao").textContent = "Olá, " + EduUI.primeiroNome(user.nome) + "! 👋";
    document.getElementById("subtitulo").textContent = "Que bom te ver de volta. Continue de onde parou.";
  }

  // Reúne os cursos que já têm algum progresso
  var comProgresso = EDU_DATA.cursos.map(function (c) {
    var total = c.aulas.length;
    var feitas = EduStore.contarAulasFeitas(c.id, total);
    var pct = EduStore.getPercentual(c.id, total);
    var quiz = EduStore.getQuiz(c.id);
    return { curso: c, total: total, feitas: feitas, pct: pct, quiz: quiz };
  }).filter(function (x) { return x.feitas > 0 || (x.quiz && x.quiz.aprovado); });

  /* ---------- Estatísticas ---------- */
  var emAndamento = comProgresso.filter(function (x) { return x.pct < 100; }).length;
  var concluidos = comProgresso.filter(function (x) { return x.pct === 100; }).length;
  var certificados = comProgresso.filter(function (x) { return x.quiz && x.quiz.aprovado; }).length;
  var totalAulasFeitas = comProgresso.reduce(function (s, x) { return s + x.feitas; }, 0);

  document.getElementById("stats").innerHTML =
    statCard("book", comProgresso.length, "Cursos iniciados") +
    statCard("clock", emAndamento, "Em andamento") +
    statCard("check", concluidos, "Concluídos") +
    statCard("award", certificados, "Certificados");

  function statCard(ic, valor, label) {
    return '<div class="stat-card"><div class="ic">' + EduIcons.svg(ic, 24) + '</div><b>' + valor + '</b><span>' + label + '</span></div>';
  }

  /* ---------- Lista de cursos ---------- */
  var lista = document.getElementById("lista");
  var vazio = document.getElementById("vazio");

  if (comProgresso.length === 0) {
    lista.classList.add("hidden");
    vazio.classList.remove("hidden");
    document.getElementById("titulo-lista").classList.add("hidden");
    return;
  }

  // Ordena: em andamento primeiro, depois por maior progresso
  comProgresso.sort(function (a, b) {
    if ((a.pct === 100) !== (b.pct === 100)) return a.pct === 100 ? 1 : -1;
    return b.pct - a.pct;
  });

  lista.innerHTML = comProgresso.map(function (x) {
    var c = x.curso;
    var selo = "";
    if (x.pct === 100) selo = '<span class="badge badge-ok">' + EduIcons.svg("check", 13) + ' Concluído</span>';
    if (x.quiz && x.quiz.aprovado) selo += ' <span class="badge badge-nivel">' + EduIcons.svg("award", 13) + ' Certificado</span>';

    return '' +
      '<a class="painel-item" href="curso.html?id=' + c.id + '">' +
        '<span class="cap">' +
          '<img src="' + c.capa + '" alt="' + EduUI.escapar(c.capaAlt) + '" loading="lazy" width="800" height="533" />' +
        '</span>' +
        '<div class="info">' +
          '<h3>' + EduUI.escapar(c.titulo) + '</h3>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
            '<span class="badge">' + c.categoria + '</span>' + selo +
          '</div>' +
          '<div class="progress"><div class="progress-head"><span>' + x.feitas + ' de ' + x.total + ' aulas</span><span>' + x.pct + '%</span></div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + x.pct + '%"></div></div></div>' +
        '</div>' +
        '<span class="pct' + (x.pct === 100 ? ' done' : '') + '">' + x.pct + '%</span>' +
      '</a>';
  }).join("");

  // Anima as barras
  requestAnimationFrame(function () {
    Array.prototype.forEach.call(lista.querySelectorAll(".progress-fill"), function (el) {
      var w = el.style.width; el.style.width = "0%";
      requestAnimationFrame(function () { el.style.width = w; });
    });
  });
})();
