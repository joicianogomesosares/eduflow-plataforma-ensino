/*
 * aula.js — Player de aula simulado.
 * O "vídeo" é um placeholder por gradiente + barra de progresso animada
 * (não carrega mídia externa). Inclui marcar como concluída e navegação.
 */
(function () {
  EduUI.init(null);

  var curso = buscarCurso(EduUI.param("curso"));
  var idx = parseInt(EduUI.param("aula"), 10);
  if (isNaN(idx)) idx = 0;

  if (!curso || !curso.aulas[idx]) {
    document.querySelector(".section .container").innerHTML =
      '<div class="empty-state"><div class="emoji">' + EduIcons.svg("alert-circle", 46) + '</div><h3>Aula não encontrada</h3>' +
      '<a class="btn btn-primary" href="index.html">Voltar ao catálogo</a></div>';
    return;
  }

  var total = curso.aulas.length;
  var aula = curso.aulas[idx];
  document.title = aula.titulo + " — " + curso.titulo;

  /* ---------- Preenche o conteúdo ---------- */
  document.getElementById("crumbs").innerHTML =
    '<a href="index.html">Cursos</a> › <a href="curso.html?id=' + curso.id + '">' + EduUI.escapar(curso.titulo) + '</a> › Aula ' + (idx + 1);

  var area = document.getElementById("video-area");
  var tint = area.querySelector(".video-tint");
  if (tint) tint.style.background = curso.gradiente;

  // Poster do player: usa a foto de capa do próprio curso (o HTML já traz
  // uma foto padrão, então continua funcionando mesmo sem esta troca).
  var poster = area.querySelector(".poster");
  if (poster && curso.capa) {
    poster.src = curso.capa;
    poster.alt = "Prévia da aula — " + curso.capaAlt;
  }
  document.getElementById("video-caption").innerHTML =
    '<strong>' + EduUI.escapar(curso.titulo) + '</strong> · Aula ' + (idx + 1) + ' de ' + total;

  document.getElementById("aula-meta").innerHTML =
    '<span>' + EduIcons.svg("play-circle", 15) + 'Aula ' + (idx + 1) + '</span><span>·</span><span>' + EduIcons.svg("clock", 15) + aula.duracao + '</span><span>·</span><span>' + EduUI.escapar(curso.categoria) + '</span>';
  document.getElementById("aula-titulo").textContent = aula.titulo;
  document.getElementById("aula-descricao").textContent = aula.descricao;
  document.getElementById("btn-voltar-curso").href = "curso.html?id=" + curso.id;

  /* ---------- Navegação anterior / próxima ---------- */
  var btnAnterior = document.getElementById("btn-anterior");
  var btnProxima = document.getElementById("btn-proxima");
  if (idx > 0) btnAnterior.href = "aula.html?curso=" + curso.id + "&aula=" + (idx - 1);
  else { btnAnterior.classList.add("hidden"); }
  if (idx < total - 1) btnProxima.href = "aula.html?curso=" + curso.id + "&aula=" + (idx + 1);
  else { btnProxima.textContent = "Ir para o quiz →"; btnProxima.href = "quiz.html?id=" + curso.id; }

  /* ---------- Botão concluir ---------- */
  var btnConcluir = document.getElementById("btn-concluir");
  function atualizarBotao() {
    var done = EduStore.isAulaConcluida(curso.id, idx);
    btnConcluir.innerHTML = done ? (EduIcons.svg("check", 18) + " Concluída — desmarcar") : "Marcar como concluída";
    btnConcluir.classList.toggle("btn-primary", !done);
    btnConcluir.classList.toggle("btn-ghost", done);
    renderPlaylist();
  }
  btnConcluir.addEventListener("click", function () {
    var novo = EduStore.toggleAula(curso.id, idx);
    EduUI.toast(novo ? "Aula concluída ✓" : "Marcação removida");
    atualizarBotao();
    // Ao concluir, sugere avançar automaticamente
    if (novo && idx < total - 1) {
      setTimeout(function () { window.location.href = "aula.html?curso=" + curso.id + "&aula=" + (idx + 1); }, 700);
    }
  });

  /* ---------- Playlist lateral ---------- */
  document.getElementById("pl-curso").textContent = curso.titulo;
  var feitas = EduStore.contarAulasFeitas(curso.id, total);
  document.getElementById("pl-info").textContent = feitas + " de " + total + " aulas concluídas";
  var plEl = document.getElementById("playlist");

  function renderPlaylist() {
    var f = EduStore.contarAulasFeitas(curso.id, total);
    document.getElementById("pl-info").textContent = f + " de " + total + " aulas concluídas";
    plEl.innerHTML = curso.aulas.map(function (a, i) {
      var done = EduStore.isAulaConcluida(curso.id, i);
      var cur = i === idx;
      return '<li class="' + (done ? "done" : "") + '">' +
        '<a class="' + (cur ? "current" : "") + '" href="aula.html?curso=' + curso.id + '&aula=' + i + '">' +
          '<span class="n">' + (done ? EduIcons.svg("check", 15) : (i + 1)) + '</span>' +
          '<span class="t"><b>' + EduUI.escapar(a.titulo) + '</b><span>' + a.duracao + '</span></span>' +
          (cur ? '<span class="pl-now" aria-hidden="true">' + EduIcons.svg("play-solid", 13, { solid: true }) + '</span>' : '') +
        '</a></li>';
    }).join("");
  }

  /* ---------- Player simulado ---------- */
  // Converte "12 min" -> segundos aproximados só para animar a barra
  var minutos = parseInt((aula.duracao.match(/\d+/) || [12])[0], 10);
  var duracaoSeg = Math.max(30, minutos * 60);
  document.getElementById("tempo-total").textContent = formatar(duracaoSeg);

  var tocando = false;
  var progresso = 0; // 0..1
  var timer = null;
  var playBtn = document.getElementById("play-btn");
  var ctrlPlay = document.getElementById("ctrl-play");
  var played = document.getElementById("played");
  var tempoAtual = document.getElementById("tempo-atual");

  function formatar(seg) {
    var m = Math.floor(seg / 60), s = Math.floor(seg % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function tick() {
    // Avança rápido (a barra completa em ~10s para ser demonstrável)
    progresso += 1 / (10 * 10);
    if (progresso >= 1) {
      progresso = 1; pausar();
      // Ao "terminar", oferece concluir automaticamente se ainda não estiver
      if (!EduStore.isAulaConcluida(curso.id, idx)) {
        EduUI.toast("Aula assistida! Marque como concluída ✓");
      }
    }
    played.style.width = (progresso * 100) + "%";
    tempoAtual.textContent = formatar(progresso * duracaoSeg);
  }

  var ICON_PLAY_BIG = EduIcons.svg("play-solid", 34, { solid: true });
  var ICON_PAUSE_BIG = EduIcons.svg("pause-solid", 30, { solid: true });
  var ICON_PLAY_SM = EduIcons.svg("play-solid", 16, { solid: true });
  var ICON_PAUSE_SM = EduIcons.svg("pause-solid", 16, { solid: true });

  function tocar() {
    if (progresso >= 1) { progresso = 0; }
    tocando = true;
    playBtn.innerHTML = ICON_PAUSE_BIG; playBtn.classList.add("playing"); ctrlPlay.innerHTML = ICON_PAUSE_SM;
    timer = setInterval(tick, 100);
  }
  function pausar() {
    tocando = false;
    playBtn.innerHTML = ICON_PLAY_BIG; playBtn.classList.remove("playing"); ctrlPlay.innerHTML = ICON_PLAY_SM;
    clearInterval(timer);
  }
  function alternar() { tocando ? pausar() : tocar(); }

  playBtn.addEventListener("click", alternar);
  ctrlPlay.addEventListener("click", alternar);
  // Clicar na barra "salta" para uma posição
  document.getElementById("bar").addEventListener("click", function (e) {
    var rect = this.getBoundingClientRect();
    progresso = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    played.style.width = (progresso * 100) + "%";
    tempoAtual.textContent = formatar(progresso * duracaoSeg);
  });

  atualizarBotao();
})();
