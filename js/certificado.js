/*
 * certificado.js — Geração do certificado.
 * Só libera se o aluno foi aprovado no quiz do curso (>=70%).
 * O nome vem do login (localStorage) e pode ser editado antes de imprimir.
 */
(function () {
  EduUI.init(null);

  var curso = buscarCurso(EduUI.param("curso"));
  if (!curso) {
    document.getElementById("cert-container").innerHTML =
      '<div class="empty-state"><div class="emoji">' + EduIcons.svg("alert-circle", 46) + '</div><h3>Curso não encontrado</h3>' +
      '<a class="btn btn-primary" href="index.html">Voltar ao catálogo</a></div>';
    document.querySelector(".cert-toolbar").classList.add("hidden");
    return;
  }

  document.title = "Certificado — " + curso.titulo;
  var quiz = EduStore.getQuiz(curso.id);

  // Bloqueio: sem aprovação no quiz, não mostra o certificado
  if (!quiz || !quiz.aprovado) {
    document.getElementById("cert-container").classList.add("hidden");
    document.querySelector(".cert-toolbar").classList.add("hidden");
    var bloqueio = document.getElementById("bloqueio");
    bloqueio.classList.remove("hidden");
    document.getElementById("link-quiz").href = "quiz.html?id=" + curso.id;
    return;
  }

  /* ---------- Preenche os dados fixos ---------- */
  document.getElementById("cert-curso").textContent = curso.titulo;
  document.getElementById("cert-carga").textContent = curso.duracao;
  document.getElementById("cert-nota").textContent = quiz.nota + "%";
  document.getElementById("cert-instrutor").textContent = curso.instrutor;

  // Código de validação simples e determinístico (demonstração)
  var codigo = gerarCodigo(curso.id, quiz.data || Date.now());
  document.getElementById("cert-codigo").textContent = "Código de validação: " + codigo;

  /* ---------- Nome do aluno ---------- */
  var inputNome = document.getElementById("nome-aluno");
  var user = EduStore.getUser();
  var nomeInicial = user && user.nome ? user.nome : "";
  inputNome.value = nomeInicial;
  aplicarNome(nomeInicial);

  function aplicarNome(nome) {
    var limpo = (nome || "").trim();
    document.getElementById("cert-nome").textContent = limpo || "Aluno(a) EduFlow";
  }

  document.getElementById("cert-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = inputNome.value.trim();
    aplicarNome(nome);
    if (nome) { EduStore.setUser(nome); } // guarda para reutilizar no painel/login
    EduUI.toast("Nome atualizado ✓");
  });

  // Atualização ao vivo enquanto digita
  inputNome.addEventListener("input", function () { aplicarNome(inputNome.value); });

  /* ---------- Imprimir ---------- */
  document.getElementById("btn-imprimir").addEventListener("click", function () {
    if (!inputNome.value.trim()) {
      EduUI.toast("Digite seu nome antes de imprimir");
      inputNome.focus();
      return;
    }
    window.print();
  });

  // Gera um código tipo EDU-XXXX-XXXX a partir do curso e da data
  function gerarCodigo(id, data) {
    var base = (id + "-" + data).toUpperCase();
    var hash = 0;
    for (var i = 0; i < base.length; i++) { hash = (hash * 31 + base.charCodeAt(i)) >>> 0; }
    var hex = hash.toString(16).toUpperCase().padStart(8, "0");
    return "EDU-" + hex.slice(0, 4) + "-" + hex.slice(4, 8);
  }
})();
