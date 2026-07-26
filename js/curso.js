/*
 * curso.js — Página de detalhe do curso.
 * Lista as aulas, permite marcar como concluída e atualiza o progresso
 * (barra/anel) persistindo tudo no localStorage.
 */
(function () {
  EduUI.init(null);

  var curso = buscarCurso(EduUI.param("id"));

  // Curso inexistente: volta para o catálogo
  if (!curso) {
    document.querySelector(".section .container").innerHTML =
      '<div class="empty-state"><div class="emoji">' + EduIcons.svg("alert-circle", 46) + '</div><h3>Curso não encontrado</h3>' +
      '<p>Ele pode ter sido removido.</p><a class="btn btn-primary" href="index.html">Voltar ao catálogo</a></div>';
    document.getElementById("course-hero").style.display = "none";
    return;
  }

  document.title = curso.titulo + " — EduFlow";
  var total = curso.aulas.length;

  /* ---------- Capa (foto real do curso + tinta da marca por cima) ---------- */
  var overlay = document.getElementById("course-overlay");
  overlay.style.backgroundImage = 'url("' + curso.capa + '")';
  overlay.innerHTML = '<span class="course-hero-tint" aria-hidden="true" style="background:' + curso.gradiente + '"></span>';

  document.getElementById("course-hero-inner").innerHTML =
    '<div class="crumbs"><a href="index.html">Cursos</a> › ' + EduUI.escapar(curso.categoria) + '</div>' +
    '<div class="course-hero-thumb">' +
      '<img src="' + curso.capa + '" alt="' + EduUI.escapar(curso.capaAlt) + '" loading="lazy" width="800" height="533" />' +
    '</div>' +
    '<h1>' + EduUI.escapar(curso.titulo) + '</h1>' +
    '<div class="meta-row">' +
      '<span class="badge">' + curso.nivel + '</span>' +
      '<span class="badge">' + EduIcons.svg("clock", 14) + curso.duracao + '</span>' +
      '<span class="badge">' + EduIcons.svg("play-circle", 14) + total + ' aulas</span>' +
      '<span class="badge badge-instrutor">' +
        '<img class="badge-avatar" src="' + curso.instrutorFoto + '" alt="' + EduUI.escapar(curso.instrutorAlt) + '" loading="lazy" width="44" height="44" />' +
        EduUI.escapar(curso.instrutor) +
      '</span>' +
    '</div>' +
    '<p>' + EduUI.escapar(curso.resumo) + '</p>';

  /* ---------- Descrição e fatos ---------- */
  document.getElementById("course-desc").textContent = curso.descricao;
  document.getElementById("aulas-resumo").textContent = total + " aulas • " + curso.duracao + " de conteúdo";
  document.getElementById("fact-nivel").textContent = curso.nivel;
  document.getElementById("fact-duracao").textContent = curso.duracao;
  document.getElementById("fact-categoria").textContent = curso.categoria;
  document.getElementById("fact-instrutor").textContent = curso.instrutor;

  /* ---------- Lista de aulas ---------- */
  var modulosEl = document.getElementById("modulos");

  function itemHTML(aula, i) {
    var done = EduStore.isAulaConcluida(curso.id, i);
    return '' +
      '<div class="modulo' + (done ? ' done' : '') + '" data-idx="' + i + '">' +
        '<span class="num">' + (done ? EduIcons.svg("check", 18) : (i + 1)) + '</span>' +
        '<a class="info" href="aula.html?curso=' + curso.id + '&aula=' + i + '" style="color:inherit">' +
          '<h4>' + EduUI.escapar(aula.titulo) + '</h4>' +
          '<span class="sub">Aula ' + (i + 1) + ' • ' + aula.duracao + '</span>' +
        '</a>' +
        '<button class="btn btn-ghost btn-toggle" data-idx="' + i + '" style="padding:8px 14px" ' +
          'aria-pressed="' + done + '">' + (done ? 'Concluída' : 'Marcar') + '</button>' +
        '<a class="chevron" href="aula.html?curso=' + curso.id + '&aula=' + i + '" aria-label="Abrir aula">' + EduIcons.svg("chevron-right", 20) + '</a>' +
      '</div>';
  }

  function renderAulas() {
    modulosEl.innerHTML = curso.aulas.map(itemHTML).join("");
    // Botões de alternar conclusão
    Array.prototype.forEach.call(modulosEl.querySelectorAll(".btn-toggle"), function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var i = parseInt(btn.getAttribute("data-idx"), 10);
        var novo = EduStore.toggleAula(curso.id, i);
        EduUI.toast(novo ? "Aula marcada como concluída ✓" : "Aula desmarcada");
        renderAulas();
        atualizarProgresso();
      });
    });
  }

  /* ---------- Anel de progresso ---------- */
  function atualizarProgresso() {
    var pct = EduStore.getPercentual(curso.id, total);
    var feitas = EduStore.contarAulasFeitas(curso.id, total);
    var ring = document.getElementById("ring");
    ring.style.setProperty("--p", pct);
    document.getElementById("ring-pct").textContent = pct + "%";
    document.getElementById("ring-feitas").textContent = feitas + " de " + total + " aulas";

    var status = "Você ainda não começou";
    if (pct === 100) status = "Curso concluído! 🎉";
    else if (pct > 0) status = "Continue de onde parou";
    document.getElementById("ring-status").textContent = status;

    // Habilita o quiz quando o aluno concluiu tudo (mas deixa sempre acessível)
    var btnQuiz = document.getElementById("btn-quiz");
    if (pct === 100) btnQuiz.classList.remove("btn-ghost"), btnQuiz.classList.add("btn-primary");
  }

  /* ---------- Ações laterais ---------- */
  document.getElementById("btn-comecar").addEventListener("click", function (e) {
    e.preventDefault();
    // Vai para a primeira aula ainda não concluída (ou a primeira)
    var proxima = 0;
    for (var i = 0; i < total; i++) { if (!EduStore.isAulaConcluida(curso.id, i)) { proxima = i; break; } }
    window.location.href = "aula.html?curso=" + curso.id + "&aula=" + proxima;
  });
  document.getElementById("btn-quiz").href = "quiz.html?id=" + curso.id;

  renderAulas();
  atualizarProgresso();
})();
