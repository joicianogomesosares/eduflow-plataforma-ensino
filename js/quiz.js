/*
 * quiz.js — Quiz final do curso.
 * 5 perguntas de múltipla escolha, feedback imediato, nota final e,
 * se aprovado (>=70%), libera o link para o certificado.
 */
(function () {
  EduUI.init(null);

  var curso = buscarCurso(EduUI.param("id"));
  if (!curso || !curso.quiz || !curso.quiz.length) {
    document.getElementById("quiz-area").innerHTML =
      '<div class="empty-state"><div class="emoji">' + EduIcons.svg("alert-circle", 46) + '</div><h3>Quiz indisponível</h3>' +
      '<a class="btn btn-primary" href="index.html">Voltar ao catálogo</a></div>';
    return;
  }

  document.title = "Quiz — " + curso.titulo;
  document.getElementById("crumbs").innerHTML =
    '<a href="index.html">Cursos</a> › <a href="curso.html?id=' + curso.id + '">' + EduUI.escapar(curso.titulo) + '</a> › Quiz final';

  var perguntas = curso.quiz;
  var atual = 0;
  var acertos = 0;
  var respondida = false;
  var LETRAS = ["A", "B", "C", "D", "E"];

  var elPergunta = document.getElementById("q-pergunta");
  var elOpcoes = document.getElementById("q-opcoes");
  var elCount = document.getElementById("q-count");
  var elFill = document.getElementById("q-fill");
  var elFeedback = document.getElementById("q-feedback");
  var elProxima = document.getElementById("q-proxima");

  function render() {
    respondida = false;
    var q = perguntas[atual];
    elCount.textContent = "Pergunta " + (atual + 1) + " de " + perguntas.length;
    elFill.style.width = ((atual) / perguntas.length * 100) + "%";
    elPergunta.textContent = q.pergunta;
    elFeedback.textContent = "";
    elFeedback.className = "quiz-feedback";
    elProxima.disabled = true;
    elProxima.textContent = (atual === perguntas.length - 1) ? "Finalizar quiz" : "Próxima pergunta";

    elOpcoes.innerHTML = q.opcoes.map(function (op, i) {
      return '<button class="opcao" data-i="' + i + '">' +
        '<span class="letra">' + LETRAS[i] + '</span>' +
        '<span>' + EduUI.escapar(op) + '</span></button>';
    }).join("");

    Array.prototype.forEach.call(elOpcoes.querySelectorAll(".opcao"), function (btn) {
      btn.addEventListener("click", function () { escolher(parseInt(btn.getAttribute("data-i"), 10)); });
    });
  }

  function escolher(i) {
    if (respondida) return;
    respondida = true;
    var q = perguntas[atual];
    var botoes = elOpcoes.querySelectorAll(".opcao");

    Array.prototype.forEach.call(botoes, function (b, bi) {
      b.disabled = true;
      if (bi === q.correta) b.classList.add("correct");
      if (bi === i && i !== q.correta) b.classList.add("wrong");
      if (bi === i) b.classList.add("selected");
    });

    if (i === q.correta) {
      acertos++;
      elFeedback.innerHTML = EduIcons.svg("check", 18) + " Resposta correta!";
      elFeedback.className = "quiz-feedback ok";
    } else {
      elFeedback.innerHTML = EduIcons.svg("x", 18) + " A resposta certa era " + LETRAS[q.correta] + ".";
      elFeedback.className = "quiz-feedback no";
    }
    elProxima.disabled = false;
  }

  elProxima.addEventListener("click", function () {
    if (!respondida) return;
    if (atual < perguntas.length - 1) { atual++; render(); }
    else finalizar();
  });

  function finalizar() {
    var nota = Math.round((acertos / perguntas.length) * 100);
    var aprovado = nota >= 70;
    EduStore.setQuiz(curso.id, nota, aprovado);

    document.getElementById("quiz-area").classList.add("hidden");
    var res = document.getElementById("resultado");
    res.classList.remove("hidden");

    var cor = aprovado ? "var(--success)" : "var(--danger)";
    var user = EduStore.getUser();
    var ola = user ? (", " + EduUI.escapar(EduUI.primeiroNome(user.nome))) : "";

    res.innerHTML =
      '<div class="score-ring" style="background:conic-gradient(' + cor + ' ' + nota + '%, var(--surface-2) 0)">' +
        '<div class="val"><b style="color:' + cor + '">' + nota + '%</b><span>' + acertos + '/' + perguntas.length + ' acertos</span></div>' +
      '</div>' +
      '<h2>' + (aprovado ? ('Parabéns' + ola + '! 🎉') : 'Quase lá! 💪') + '</h2>' +
      '<p style="color:var(--text-soft)">' +
        (aprovado
          ? 'Você foi aprovado no quiz de <strong>' + EduUI.escapar(curso.titulo) + '</strong> e liberou o seu certificado.'
          : 'A nota mínima para aprovação é 70%. Revise o conteúdo e tente novamente — você consegue!') +
      '</p>' +
      '<div class="acoes">' +
        (aprovado
          ? '<a class="btn btn-primary btn-lg" href="certificado.html?curso=' + curso.id + '">' + EduIcons.svg("award", 18) + ' Gerar certificado</a>'
          : '<button class="btn btn-primary btn-lg" id="btn-refazer">Refazer o quiz</button>') +
        '<a class="btn btn-ghost btn-lg" href="curso.html?id=' + curso.id + '">Voltar ao curso</a>' +
      '</div>';

    if (!aprovado) {
      document.getElementById("btn-refazer").addEventListener("click", function () {
        atual = 0; acertos = 0;
        res.classList.add("hidden");
        document.getElementById("quiz-area").classList.remove("hidden");
        render();
      });
    }
  }

  render();
})();
