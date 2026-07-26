/*
 * common.js — Elementos compartilhados por todas as páginas:
 * cabeçalho, rodapé, alternância de tema, saudação do usuário e toasts.
 * É injetado via JS para evitar repetir HTML em cada arquivo.
 */

var EduUI = (function () {

  // Iniciais para o avatar (ex.: "Joiciano Gomes" -> "JG")
  function iniciais(nome) {
    if (!nome) return "?";
    var partes = nome.trim().split(/\s+/);
    var i = partes[0].charAt(0);
    if (partes.length > 1) i += partes[partes.length - 1].charAt(0);
    return i.toUpperCase();
  }

  // Monta o cabeçalho. `ativo` = chave do link ativo ("catalogo", "painel"...)
  function montarHeader(ativo) {
    var user = EduStore.getUser();
    var host = document.getElementById("app-header");
    if (!host) return;

    var linkClasse = function (chave) { return ativo === chave ? "active" : ""; };

    var userBlock;
    if (user) {
      userBlock =
        '<a class="nav-user" href="painel.html" title="Ir para o painel">' +
          '<span class="avatar">' + iniciais(user.nome) + '</span>' +
          '<span class="uname">' + escapar(primeiroNome(user.nome)) + '</span>' +
        '</a>';
    } else {
      userBlock = '<a class="btn btn-primary" href="login.html">Entrar</a>';
    }

    host.className = "site-header";
    host.innerHTML =
      '<div class="container nav">' +
        '<a class="brand" href="index.html">' +
          '<span class="logo">🎓</span>' +
          '<span class="logo-text">Edu<b>Flow</b></span>' +
        '</a>' +
        '<nav class="nav-links" id="nav-links" aria-label="Navegação principal">' +
          '<a class="' + linkClasse("catalogo") + '" href="index.html">Cursos</a>' +
          '<a class="' + linkClasse("painel") + '" href="painel.html">Meu Painel</a>' +
          '<a class="' + linkClasse("sobre") + '" href="index.html#sobre">Sobre</a>' +
        '</nav>' +
        '<div class="nav-actions">' +
          '<button class="theme-toggle" id="theme-toggle" title="Alternar tema claro/escuro" aria-label="Alternar tema">🌙</button>' +
          userBlock +
          '<button class="nav-toggle" id="nav-toggle" aria-label="Abrir menu" aria-expanded="false">☰</button>' +
        '</div>' +
      '</div>';

    // Menu mobile
    var navToggle = document.getElementById("nav-toggle");
    var navLinks = document.getElementById("nav-links");
    navToggle.addEventListener("click", function () {
      var aberto = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", aberto ? "true" : "false");
    });

    configurarThemeToggle();
  }

  function primeiroNome(nome) { return (nome || "").trim().split(/\s+/)[0]; }

  // Escapa texto para inserir com segurança no HTML
  function escapar(txt) {
    var div = document.createElement("div");
    div.textContent = txt == null ? "" : String(txt);
    return div.innerHTML;
  }

  // Botão de tema: alterna claro/escuro e persiste
  function configurarThemeToggle() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function temaAtual() {
      var attr = document.documentElement.getAttribute("data-theme");
      if (attr) return attr;
      // Sem override: usa a preferência do sistema
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    function atualizarIcone() {
      btn.textContent = temaAtual() === "dark" ? "☀️" : "🌙";
    }
    atualizarIcone();

    btn.addEventListener("click", function () {
      var novo = temaAtual() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", novo);
      EduStore.setTheme(novo);
      atualizarIcone();
    });
  }

  // Rodapé compartilhado
  function montarFooter() {
    var host = document.getElementById("app-footer");
    if (!host) return;
    var ano = new Date().getFullYear();
    host.className = "site-footer";
    host.innerHTML =
      '<div class="container footer-inner">' +
        '<div>' +
          '<a class="brand" href="index.html"><span class="logo">🎓</span><span class="logo-text">Edu<b>Flow</b></span></a>' +
          '<p style="max-width:280px;color:var(--text-soft);margin-top:10px;font-size:0.92rem;">Aprenda no seu ritmo com cursos práticos de tecnologia, design, negócios e idiomas.</p>' +
        '</div>' +
        '<div class="footer-cols">' +
          '<div class="footer-col"><h4>Plataforma</h4>' +
            '<a href="index.html">Catálogo</a><a href="painel.html">Meu Painel</a><a href="login.html">Entrar</a></div>' +
          '<div class="footer-col"><h4>Categorias</h4>' +
            '<a href="index.html">Programação</a><a href="index.html">Design</a><a href="index.html">Marketing</a></div>' +
          '<div class="footer-col"><h4>Ajuda</h4>' +
            '<a href="index.html#sobre">Sobre</a><a href="index.html#sobre">Como funciona</a><a href="index.html#sobre">Certificados</a></div>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom">© ' + ano + ' EduFlow — Projeto de demonstração. Feito por <b>Joiciano Gomes</b>.</div>';
  }

  // Toast simples de feedback
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    // força reflow para reiniciar a animação
    void toastEl.offsetWidth;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  // Lê um parâmetro da URL (?id=...)
  function param(nome) {
    return new URLSearchParams(window.location.search).get(nome);
  }

  // Inicialização padrão de página
  function init(ativo) {
    montarHeader(ativo);
    montarFooter();
  }

  return {
    init: init, montarHeader: montarHeader, montarFooter: montarFooter,
    toast: toast, param: param, iniciais: iniciais, escapar: escapar, primeiroNome: primeiroNome
  };
})();
