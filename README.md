# 🎓 EduFlow — Plataforma de Ensino Online (EAD)

EduFlow é uma plataforma de ensino a distância **100% estática** (HTML, CSS e JavaScript puro),
feita para funcionar tanto ao abrir o arquivo direto no navegador (`file://`) quanto hospedada
no **GitHub Pages** — sem servidor, sem build, sem dependências externas.

Todo o estado do aluno (aulas concluídas, resultado dos quizzes e nome de login) é salvo no
`localStorage` do navegador, então o progresso sobrevive ao recarregar a página.

---

## ✨ Recursos

- **Catálogo de cursos** com 6 cursos reais (Lógica de Programação, JavaScript do Zero, Design para Iniciantes, Marketing Digital, Excel Avançado e Inglês para o Trabalho), cada um com **foto de capa**, categoria, nível, duração, **retrato do instrutor** e barra de progresso.
- **Filtro por categoria e busca por texto** (título, categoria, instrutor ou resumo).
- **Página de curso** com a lista de aulas/módulos; cada aula tem título, duração e status (assistida ou não). Ao marcar uma aula como concluída, a barra e o anel de progresso atualizam e **persistem** no `localStorage`.
- **Player de aula simulado**: área de "vídeo" com a foto de capa do curso como pôster e botão de play sobreposto, barra de controles funcional (play/pause e barra de tempo animada), descrição da aula, botão **Marcar como concluída** e navegação **anterior / próxima**.
- **Quiz final** por curso: 5 perguntas de múltipla escolha, correção com feedback imediato, nota final e, ao atingir **≥ 70%**, liberação do certificado.
- **Certificado imprimível**: tela de certificado com o nome do aluno, curso, carga horária, nota e código de validação — pronto para imprimir ou salvar em PDF via `window.print()`.
- **Meu Painel**: estatísticas e lista dos cursos em andamento/concluídos com a % de conclusão, tudo lido do `localStorage`.
- **Login fake** (apenas visual/local, deixado explícito no código e na interface): guarda o nome do aluno para personalizar o painel e o certificado.
- **Tema claro/escuro** respeitando `prefers-color-scheme`, com botão para alternar manualmente (a escolha é salva).
- **Responsivo** (mobile e desktop) e com **acessibilidade básica** (labels, `aria`, bom contraste, navegação por teclado).

---

## 🚀 Como rodar

Não é necessário instalar nada.

1. Baixe ou clone este repositório.
2. Abra o arquivo **`index.html`** com um duplo clique — ele funciona direto no navegador (`file://`).

> Dica: para hospedar no **GitHub Pages**, envie os arquivos para um repositório e ative o Pages
> apontando para a branch principal (raiz `/`). O `index.html` já é o ponto de entrada.

---

## 🗂️ Estrutura do projeto

```
eduflow-plataforma-ensino/
├── index.html            # Página inicial + catálogo
├── curso.html            # Detalhe do curso e lista de aulas
├── aula.html             # Player de aula simulado
├── quiz.html             # Quiz final do curso
├── certificado.html      # Certificado imprimível
├── painel.html           # Meu Painel (progresso)
├── login.html            # Login fake (local)
├── assets/
│   └── img/              # Fotos locais: capas dos cursos, retratos e destaques
│       ├── cursos/       # Capa de cada curso (logica, javascript, design...)
│       └── pessoas/      # Retratos usados nos avatares de instrutor
├── css/
│   └── style.css         # Estilos, temas claro/escuro e responsividade
├── js/
│   ├── data.js           # Base de dados dos cursos, aulas e quizzes
│   ├── storage.js        # Camada de persistência (localStorage)
│   ├── common.js         # Cabeçalho, rodapé, tema e utilidades compartilhadas
│   ├── app.js            # Catálogo (filtros e busca)
│   ├── curso.js          # Página de curso
│   ├── aula.js           # Player de aula
│   ├── quiz.js           # Lógica do quiz
│   ├── certificado.js    # Geração do certificado
│   ├── painel.js         # Painel do aluno
│   └── login.js          # Login local
└── README.md
```

---

## 🛠️ Tecnologias

- **HTML5** semântico
- **CSS3** com variáveis (custom properties), Grid, Flexbox e `@media (prefers-color-scheme)`
- **JavaScript (Vanilla)** — sem frameworks, sem bundlers, sem `npm`
- **localStorage** para persistência de dados
- **Sem dependências externas**: fontes usam a _system-font stack_; as fotos ficam em `assets/img/` (arquivos locais) e os ícones restantes são SVG inline — apenas controles (play, busca, tema, menu, setas, check). Nada é carregado de CDN ou de fora do repositório.

---

## ♿ Acessibilidade

- Inputs com `label` associado.
- Uso de `aria-label`, `aria-pressed` e `aria-live` onde faz sentido.
- Navegação por teclado e foco visível.
- Contraste adequado em ambos os temas.

---

## 📌 Observações

- O **login** e o **backend** são simulados. Nenhum dado sai do seu navegador; tudo fica no `localStorage`.
- Para limpar todo o progresso, basta apagar os dados do site no seu navegador (ou usar o botão "Sair da conta" para remover apenas o login).

---

## 👤 Feito por Joiciano Gomes

Projeto de demonstração de uma plataforma EAD moderna, construído com foco em código limpo,
boa experiência de uso e funcionamento sem qualquer dependência externa.
