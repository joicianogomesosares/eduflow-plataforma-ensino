/*
 * common.js — Elementos compartilhados por todas as páginas:
 * cabeçalho, rodapé, alternância de tema, saudação do usuário e toasts.
 * É injetado via JS para evitar repetir HTML em cada arquivo.
 */

/*
 * EduIcons — Biblioteca de ícones SVG (estilo Lucide, traço fino).
 * Substitui todos os emoji de interface por ícones vetoriais coerentes.
 * Uso: EduIcons.svg("book", 20)  ->  string com o <svg> pronto.
 */
var EduIcons = (function () {
  var ICONS = {
    "check": '<polyline points="20 6 9 17 4 12"/>',
    "x": '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    "arrow-right": '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    "arrow-left": '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    "chevron-right": '<polyline points="9 18 15 12 9 6"/>',
    "clock": '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    "calendar": '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    "star": '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    "user": '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    "users": '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    "search": '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    "plus": '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    "minus": '<line x1="5" y1="12" x2="19" y2="12"/>',
    "award": '<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>',
    "book": '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    "play": '<polygon points="5 3 19 12 5 21 5 3"/>',
    "play-solid": '<polygon points="6 4 20 12 6 20 6 4"/>',
    "pause-solid": '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    "play-circle": '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
    "sparkles": '<path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18l-1.9-5.4L4 10.7l6.1-1.9L12 3z"/>',
    "menu": '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    "bars-chart": '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    "palette": '<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.5-.7 1.5-1.5 0-.4-.15-.75-.4-1-.24-.25-.39-.6-.39-1 0-.8.67-1.5 1.5-1.5H16c3.3 0 6-2.7 6-6 0-4.96-4.5-9-10-9z"/>',
    "megaphone": '<path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    "table": '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/>',
    "globe": '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    "code": '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    "graduation-cap": '<path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><line x1="22" y1="10" x2="22" y2="15.5"/>',
    "moon": '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    "sun": '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    "printer": '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    "info": '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    "lock": '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    "alert-circle": '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    "volume": '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    "maximize": '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
    "target": '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'
  };

  // Gera o markup do ícone. `opts` aceita { cls, solid }.
  function svg(name, size, opts) {
    opts = opts || {};
    var inner = ICONS[name] || "";
    var s = size || 20;
    var solid = !!opts.solid;
    var cls = "ic" + (opts.cls ? " " + opts.cls : "");
    var paint = solid ? 'fill="currentColor" stroke="none"' : 'fill="none" stroke="currentColor"';
    return '<svg class="' + cls + '" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" ' +
      paint + ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      inner + '</svg>';
  }

  return { svg: svg, ICONS: ICONS };
})();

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
          '<span class="logo">' + EduIcons.svg("graduation-cap", 22) + '</span>' +
          '<span class="logo-text">Edu<b>Flow</b></span>' +
        '</a>' +
        '<nav class="nav-links" id="nav-links" aria-label="Navegação principal">' +
          '<a class="' + linkClasse("catalogo") + '" href="index.html">Cursos</a>' +
          '<a class="' + linkClasse("painel") + '" href="painel.html">Meu Painel</a>' +
          '<a class="' + linkClasse("sobre") + '" href="index.html#sobre">Sobre</a>' +
        '</nav>' +
        '<div class="nav-actions">' +
          '<button class="theme-toggle" id="theme-toggle" title="Alternar tema claro/escuro" aria-label="Alternar tema">' + EduIcons.svg("moon", 18) + '</button>' +
          userBlock +
          '<button class="nav-toggle" id="nav-toggle" aria-label="Abrir menu" aria-expanded="false">' + EduIcons.svg("menu", 22) + '</button>' +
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
      btn.innerHTML = temaAtual() === "dark" ? EduIcons.svg("sun", 18) : EduIcons.svg("moon", 18);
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
          '<a class="brand" href="index.html"><span class="logo">' + EduIcons.svg("graduation-cap", 22) + '</span><span class="logo-text">Edu<b>Flow</b></span></a>' +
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
