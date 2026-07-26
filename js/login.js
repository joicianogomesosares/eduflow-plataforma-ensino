/*
 * login.js — Login FAKE (somente visual/local, sem backend).
 * Guarda o nome do aluno no localStorage para personalizar painel/certificado.
 */
(function () {
  EduUI.init(null);

  var form = document.getElementById("login-form");
  var inputNome = document.getElementById("nome");
  var inputEmail = document.getElementById("email");
  var jaLogado = document.getElementById("ja-logado");

  // Se já existe usuário, mostra estado logado e permite sair
  var user = EduStore.getUser();
  if (user && user.nome) {
    document.getElementById("auth-titulo").textContent = "Olá de novo, " + EduUI.primeiroNome(user.nome) + "! 👋";
    document.getElementById("auth-sub").textContent = "Você já está conectado nesta demonstração.";
    inputNome.value = user.nome;
    jaLogado.classList.remove("hidden");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = inputNome.value.trim();
    if (nome.length < 2) {
      inputNome.focus();
      EduUI.toast("Digite seu nome para continuar");
      return;
    }
    EduStore.setUser(nome);
    EduUI.toast("Bem-vindo(a), " + EduUI.primeiroNome(nome) + "!");
    // Redireciona ao painel após um instante
    setTimeout(function () { window.location.href = "painel.html"; }, 600);
  });

  document.getElementById("btn-sair").addEventListener("click", function () {
    EduStore.clearUser();
    EduUI.toast("Você saiu da conta");
    setTimeout(function () { window.location.reload(); }, 500);
  });
})();
