/*
 * storage.js — Camada de persistência com localStorage.
 * Guarda: nome do aluno, aulas concluídas e resultado dos quizzes.
 * Tudo é local no navegador (demonstração, sem backend).
 */

const EduStore = (function () {
  var K_USER = "eduflow_user";
  var K_PROGRESS = "eduflow_progress";
  var K_THEME = "eduflow_theme";

  // Leitura segura de JSON no localStorage
  function ler(chave, padrao) {
    try {
      var raw = localStorage.getItem(chave);
      return raw ? JSON.parse(raw) : padrao;
    } catch (e) {
      return padrao;
    }
  }
  function gravar(chave, valor) {
    try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) {}
  }

  /* ---------- Usuário ---------- */
  function getUser() { return ler(K_USER, null); }
  function setUser(nome) { gravar(K_USER, { nome: nome, desde: Date.now() }); }
  function clearUser() { try { localStorage.removeItem(K_USER); } catch (e) {} }

  /* ---------- Progresso ---------- */
  // Estrutura: { cursoId: { aulas: [indices], quiz: {nota, aprovado} } }
  function getProgress() { return ler(K_PROGRESS, {}); }

  function getCurso(cursoId) {
    var p = getProgress();
    if (!p[cursoId]) p[cursoId] = { aulas: [], quiz: null };
    if (!Array.isArray(p[cursoId].aulas)) p[cursoId].aulas = [];
    return p[cursoId];
  }

  function isAulaConcluida(cursoId, idx) {
    return getCurso(cursoId).aulas.indexOf(idx) !== -1;
  }

  // Alterna o estado de uma aula (concluída / não). Retorna o novo estado.
  function toggleAula(cursoId, idx) {
    var p = getProgress();
    if (!p[cursoId]) p[cursoId] = { aulas: [], quiz: null };
    var lista = p[cursoId].aulas;
    var pos = lista.indexOf(idx);
    var novoEstado;
    if (pos === -1) { lista.push(idx); novoEstado = true; }
    else { lista.splice(pos, 1); novoEstado = false; }
    gravar(K_PROGRESS, p);
    return novoEstado;
  }

  function marcarAula(cursoId, idx, concluida) {
    var p = getProgress();
    if (!p[cursoId]) p[cursoId] = { aulas: [], quiz: null };
    var lista = p[cursoId].aulas;
    var pos = lista.indexOf(idx);
    if (concluida && pos === -1) lista.push(idx);
    if (!concluida && pos !== -1) lista.splice(pos, 1);
    gravar(K_PROGRESS, p);
  }

  // Percentual de conclusão (0-100) considerando o total de aulas do curso
  function getPercentual(cursoId, totalAulas) {
    if (!totalAulas) return 0;
    var feitas = getCurso(cursoId).aulas.filter(function (i) { return i < totalAulas; });
    return Math.round((feitas.length / totalAulas) * 100);
  }

  function contarAulasFeitas(cursoId, totalAulas) {
    return getCurso(cursoId).aulas.filter(function (i) { return i < totalAulas; }).length;
  }

  /* ---------- Quiz ---------- */
  function setQuiz(cursoId, nota, aprovado) {
    var p = getProgress();
    if (!p[cursoId]) p[cursoId] = { aulas: [], quiz: null };
    p[cursoId].quiz = { nota: nota, aprovado: aprovado, data: Date.now() };
    gravar(K_PROGRESS, p);
  }
  function getQuiz(cursoId) { return getCurso(cursoId).quiz; }

  /* ---------- Tema ---------- */
  function getTheme() { return ler(K_THEME, null); } // null = seguir o sistema
  function setTheme(t) {
    if (t) gravar(K_THEME, t);
    else { try { localStorage.removeItem(K_THEME); } catch (e) {} }
  }

  return {
    getUser: getUser, setUser: setUser, clearUser: clearUser,
    getProgress: getProgress, getCurso: getCurso,
    isAulaConcluida: isAulaConcluida, toggleAula: toggleAula, marcarAula: marcarAula,
    getPercentual: getPercentual, contarAulasFeitas: contarAulasFeitas,
    setQuiz: setQuiz, getQuiz: getQuiz,
    getTheme: getTheme, setTheme: setTheme
  };
})();

/* Aplica o tema salvo o quanto antes para evitar "flash" ao carregar. */
(function aplicarTemaInicial() {
  var t = EduStore.getTheme();
  if (t) document.documentElement.setAttribute("data-theme", t);
})();
