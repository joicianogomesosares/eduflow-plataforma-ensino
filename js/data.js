/*
 * data.js — Base de dados estática da plataforma EduFlow.
 * Todo o conteúdo (cursos, aulas e quizzes) fica aqui em memória.
 * Nada é buscado por fetch(), então funciona 100% abrindo em file://.
 */

const EDU_DATA = {
  // Categorias usadas nos filtros do catálogo
  categorias: ["Todas", "Programação", "Design", "Marketing", "Produtividade", "Idiomas"],

  cursos: [
    /* ---------------------------------------------------------------- */
    {
      id: "logica-programacao",
      titulo: "Lógica de Programação",
      categoria: "Programação",
      nivel: "Iniciante",
      duracao: "8h",
      instrutor: "Rafael Mendes",
      // Foto de capa real (arquivo local) + texto alternativo descritivo
      capa: "assets/img/cursos/logica.jpg",
      capaAlt: "Tela de notebook exibindo código-fonte colorido em um editor",
      // Retrato do instrutor (avatar circular)
      instrutorFoto: "assets/img/pessoas/p1.jpg",
      instrutorAlt: "Retrato de Rafael Mendes, instrutor do curso",
      // Gradiente mantido como tinta de marca sobre a foto (capa do curso e player)
      gradiente: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
      resumo:
        "Aprenda a pensar como uma pessoa programadora antes de decorar qualquer linguagem: algoritmos, variáveis, condições e repetição.",
      descricao:
        "Este curso constrói a base que todo desenvolvedor precisa. Você vai entender como quebrar um problema em passos, representar decisões com condicionais e automatizar tarefas com laços de repetição. Os exemplos usam pseudocódigo e situações do dia a dia, então você foca no raciocínio, não na sintaxe.",
      aulas: [
        { titulo: "O que é um algoritmo", duracao: "12 min", descricao: "Entenda o conceito de algoritmo com exemplos do cotidiano, como uma receita de bolo ou o trajeto até o trabalho. Você vai perceber que já pensa em passos lógicos todos os dias." },
        { titulo: "Variáveis e tipos de dados", duracao: "18 min", descricao: "Aprenda a guardar informações na memória: números, textos e valores lógicos. Veja por que dar bons nomes às variáveis torna o código legível." },
        { titulo: "Operadores e expressões", duracao: "15 min", descricao: "Some, compare e combine valores. Conheça os operadores aritméticos, relacionais e lógicos que sustentam qualquer decisão no código." },
        { titulo: "Estruturas condicionais (se / senão)", duracao: "22 min", descricao: "Faça o programa tomar decisões. Monte fluxos com se, senão e senão-se, e evite os erros mais comuns de lógica ao encadear condições." },
        { titulo: "Estruturas de repetição (laços)", duracao: "25 min", descricao: "Automatize tarefas repetitivas com enquanto e para. Entenda quando usar cada laço e como não cair em repetições infinitas." },
        { titulo: "Funções e organização do código", duracao: "20 min", descricao: "Divida um problema grande em pequenas funções reutilizáveis. Aprenda a passar parâmetros e retornar resultados de forma clara." }
      ],
      quiz: [
        { pergunta: "O que melhor descreve um algoritmo?", opcoes: ["Uma linguagem de programação", "Uma sequência finita de passos para resolver um problema", "Um tipo de computador", "Um erro no código"], correta: 1 },
        { pergunta: "Qual estrutura usamos para repetir um bloco de código várias vezes?", opcoes: ["Condicional", "Variável", "Laço de repetição", "Comentário"], correta: 2 },
        { pergunta: "Uma variável serve para:", opcoes: ["Guardar um valor na memória", "Apagar o programa", "Deixar o código mais lento", "Conectar à internet"], correta: 0 },
        { pergunta: "O operador lógico 'E' (AND) retorna verdadeiro quando:", opcoes: ["Pelo menos uma condição é verdadeira", "Todas as condições são verdadeiras", "Nenhuma condição é verdadeira", "O programa termina"], correta: 1 },
        { pergunta: "Para evitar repetir o mesmo trecho de código em vários lugares, usamos:", opcoes: ["Mais variáveis", "Funções", "Comentários", "Espaços em branco"], correta: 1 }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "javascript-do-zero",
      titulo: "JavaScript do Zero",
      categoria: "Programação",
      nivel: "Iniciante",
      duracao: "12h",
      instrutor: "Camila Ferreira",
      capa: "assets/img/cursos/javascript.jpg",
      capaAlt: "Monitor exibindo o código HTML de uma página web em um editor",
      instrutorFoto: "assets/img/pessoas/p2.jpg",
      instrutorAlt: "Retrato de Camila Ferreira, instrutora do curso",
      gradiente: "linear-gradient(135deg, #f59e0b 0%, #f43f5e 100%)",
      resumo:
        "A linguagem da web na prática: manipule páginas, responda a cliques e crie suas primeiras aplicações interativas.",
      descricao:
        "JavaScript é a linguagem que dá vida às páginas. Neste curso você sai do zero e chega a criar componentes interativos: valida formulários, reage a eventos do usuário e altera o conteúdo da tela em tempo real. Tudo com exemplos práticos que você pode testar direto no navegador.",
      aulas: [
        { titulo: "Como o JavaScript roda no navegador", duracao: "14 min", descricao: "Descubra onde o JavaScript vive, como incluí-lo em uma página HTML e como usar o console do navegador para testar seus primeiros comandos." },
        { titulo: "Variáveis, let e const", duracao: "17 min", descricao: "Entenda a diferença entre let e const, quando usar cada um e por que var caiu em desuso no código moderno." },
        { titulo: "Funções e arrow functions", duracao: "21 min", descricao: "Escreva funções tradicionais e a sintaxe enxuta das arrow functions. Veja como retornar valores e reaproveitar lógica." },
        { titulo: "Manipulando o DOM", duracao: "26 min", descricao: "Selecione elementos da página, mude textos, classes e estilos. Este é o superpoder que transforma dados em interface." },
        { titulo: "Eventos: cliques e formulários", duracao: "24 min", descricao: "Faça a página reagir ao usuário com addEventListener. Trate cliques, digitação e envio de formulários sem recarregar a tela." },
        { titulo: "Projeto: lista de tarefas interativa", duracao: "30 min", descricao: "Junte tudo em um projeto real: adicionar, concluir e remover tarefas, salvando o estado no localStorage do navegador." }
      ],
      quiz: [
        { pergunta: "Qual palavra-chave cria uma constante que não pode ser reatribuída?", opcoes: ["var", "let", "const", "static"], correta: 2 },
        { pergunta: "Qual método adiciona um ouvinte de evento a um elemento?", opcoes: ["element.onEvent()", "element.addEventListener()", "element.listen()", "element.click()"], correta: 1 },
        { pergunta: "O DOM representa:", opcoes: ["O banco de dados do site", "A estrutura da página que o JavaScript pode manipular", "Um tipo de variável", "O servidor"], correta: 1 },
        { pergunta: "Uma arrow function é escrita com:", opcoes: ["function =>", "=>", "-> ", "::"], correta: 1 },
        { pergunta: "Para guardar dados que sobrevivem ao recarregar a página, podemos usar:", opcoes: ["console.log", "localStorage", "alert", "prompt"], correta: 1 }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "design-para-iniciantes",
      titulo: "Design para Iniciantes",
      categoria: "Design",
      nivel: "Iniciante",
      duracao: "10h",
      instrutor: "Beatriz Nogueira",
      capa: "assets/img/cursos/design.jpg",
      capaAlt: "Mesa de design com notebook, cartela de cores, lápis e desenhos a grafite",
      instrutorFoto: "assets/img/pessoas/p3.jpg",
      instrutorAlt: "Retrato de Beatriz Nogueira, instrutora do curso",
      gradiente: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
      resumo:
        "Princípios visuais que fazem qualquer peça parecer profissional: cor, tipografia, alinhamento e espaço.",
      descricao:
        "Você não precisa ser artista para criar peças bonitas e claras. Este curso ensina os fundamentos do design visual e como aplicá-los em posts, apresentações e materiais do trabalho. Ao final, você terá um olhar treinado para hierarquia, contraste e composição.",
      aulas: [
        { titulo: "Os 4 princípios do design", duracao: "16 min", descricao: "Proximidade, alinhamento, repetição e contraste: as quatro regras que resolvem 80% dos problemas visuais de um layout." },
        { titulo: "Teoria das cores na prática", duracao: "20 min", descricao: "Monte paletas harmônicas, entenda cores quentes e frias e use o contraste a favor da legibilidade." },
        { titulo: "Tipografia que se lê", duracao: "19 min", descricao: "Escolha fontes, defina tamanhos e espaçamentos e combine no máximo duas famílias sem poluir a peça." },
        { titulo: "Composição e hierarquia visual", duracao: "23 min", descricao: "Guie o olhar do espectador. Aprenda a destacar o que importa e criar respiro com espaços em branco." },
        { titulo: "Do rascunho ao layout final", duracao: "25 min", descricao: "Transforme uma ideia solta em um layout organizado usando grid e uma checklist de revisão antes de publicar." }
      ],
      quiz: [
        { pergunta: "Qual NÃO é um dos quatro princípios básicos do design?", opcoes: ["Contraste", "Alinhamento", "Renderização", "Proximidade"], correta: 2 },
        { pergunta: "O contraste no design serve principalmente para:", opcoes: ["Deixar tudo colorido", "Criar destaque e guiar a atenção", "Aumentar o tamanho do arquivo", "Esconder informações"], correta: 1 },
        { pergunta: "Uma boa prática de tipografia é:", opcoes: ["Usar cinco fontes diferentes", "Limitar-se a uma ou duas famílias tipográficas", "Escrever tudo em maiúsculas", "Ignorar o espaçamento"], correta: 1 },
        { pergunta: "Espaços em branco (respiro) no layout servem para:", opcoes: ["Desperdiçar espaço", "Organizar e facilitar a leitura", "Deixar a peça incompleta", "Reduzir o contraste"], correta: 1 },
        { pergunta: "Hierarquia visual significa:", opcoes: ["Deixar todos os elementos com o mesmo peso", "Definir o que o olhar deve ver primeiro", "Usar apenas a cor preta", "Alinhar tudo à direita"], correta: 1 }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "marketing-digital",
      titulo: "Marketing Digital",
      categoria: "Marketing",
      nivel: "Intermediário",
      duracao: "9h",
      instrutor: "Lucas Andrade",
      capa: "assets/img/cursos/marketing.jpg",
      capaAlt: "Duas pessoas analisando relatórios com gráficos e um painel de dados na tela",
      instrutorFoto: "assets/img/pessoas/p5.jpg",
      instrutorAlt: "Retrato de Lucas Andrade, instrutor do curso",
      gradiente: "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
      resumo:
        "Atraia, converta e fidelize clientes na internet com estratégia, conteúdo e métricas que importam.",
      descricao:
        "Marketing digital vai muito além de postar nas redes. Neste curso você aprende a montar um funil, produzir conteúdo com propósito, entender métricas e planejar campanhas que geram resultado. Ideal para quem já tem noções básicas e quer estruturar a estratégia.",
      aulas: [
        { titulo: "O funil de marketing", duracao: "18 min", descricao: "Entenda as etapas de topo, meio e fundo de funil e como conteúdo diferente atende cada momento do cliente." },
        { titulo: "Redes sociais com estratégia", duracao: "22 min", descricao: "Escolha canais certos, defina uma linha editorial e crie um calendário de publicações sustentável." },
        { titulo: "SEO: aparecer no Google", duracao: "24 min", descricao: "Como funcionam os buscadores, o que são palavras-chave e as boas práticas para rankear conteúdo." },
        { titulo: "E-mail marketing e automação", duracao: "20 min", descricao: "Construa uma lista, escreva e-mails que são abertos e crie sequências automáticas de relacionamento." },
        { titulo: "Métricas e análise de resultados", duracao: "21 min", descricao: "Diferencie métricas de vaidade das que importam. Aprenda a ler CTR, conversão e custo por aquisição." }
      ],
      quiz: [
        { pergunta: "O topo do funil (ToFu) tem como objetivo principal:", opcoes: ["Fechar a venda", "Atrair e gerar reconhecimento", "Cobrar o cliente", "Cancelar assinaturas"], correta: 1 },
        { pergunta: "SEO é a prática de:", opcoes: ["Pagar por anúncios", "Otimizar conteúdo para aparecer melhor nos buscadores", "Enviar spam", "Criar logotipos"], correta: 1 },
        { pergunta: "Uma 'métrica de vaidade' é aquela que:", opcoes: ["Sempre indica lucro", "Impressiona mas diz pouco sobre resultado real", "Não pode ser medida", "É proibida por lei"], correta: 1 },
        { pergunta: "CTR significa:", opcoes: ["Custo Total de Rede", "Taxa de cliques (Click-Through Rate)", "Controle de Tráfego Reduzido", "Conversão Total Recorrente"], correta: 1 },
        { pergunta: "No e-mail marketing, uma boa lista é aquela:", opcoes: ["Comprada de terceiros", "Construída com pessoas que autorizaram o contato", "Cheia de e-mails inválidos", "Sem nenhuma segmentação"], correta: 1 }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "excel-avancado",
      titulo: "Excel Avançado",
      categoria: "Produtividade",
      nivel: "Avançado",
      duracao: "7h",
      instrutor: "Patrícia Souza",
      capa: "assets/img/cursos/excel.jpg",
      capaAlt: "Mão sobre o teclado de um notebook ao lado de uma folha cheia de gráficos",
      instrutorFoto: "assets/img/pessoas/p6.jpg",
      instrutorAlt: "Retrato de Patrícia Souza, instrutora do curso",
      gradiente: "linear-gradient(135deg, #22c55e 0%, #15803d 100%)",
      resumo:
        "Domine fórmulas poderosas, tabelas dinâmicas e automação para transformar planilhas em ferramentas de decisão.",
      descricao:
        "Se você já usa o Excel no dia a dia, este curso eleva seu nível. Você vai dominar funções de busca, condicionais avançadas, tabelas dinâmicas e uma introdução a macros. O foco é resolver problemas reais de análise de dados com agilidade.",
      aulas: [
        { titulo: "PROCV, PROCX e busca de dados", duracao: "23 min", descricao: "Encontre informações em grandes bases automaticamente. Compare PROCV com o mais moderno PROCX e evite erros comuns." },
        { titulo: "Funções condicionais avançadas", duracao: "22 min", descricao: "Combine SE, E, OU, SOMASE e CONT.SE para criar cálculos inteligentes baseados em critérios." },
        { titulo: "Tabelas dinâmicas", duracao: "26 min", descricao: "Resuma milhares de linhas em segundos. Agrupe, filtre e cruze dados para extrair insights sem fórmulas complexas." },
        { titulo: "Gráficos que comunicam", duracao: "18 min", descricao: "Escolha o gráfico certo para cada dado e formate visuais limpos para relatórios e apresentações." },
        { titulo: "Introdução a macros e automação", duracao: "27 min", descricao: "Grave sua primeira macro e entenda como automatizar tarefas repetitivas, economizando horas de trabalho." }
      ],
      quiz: [
        { pergunta: "A função PROCX foi criada para:", opcoes: ["Somar valores", "Buscar dados de forma mais flexível que o PROCV", "Criar gráficos", "Formatar células"], correta: 1 },
        { pergunta: "A função SOMASE soma valores:", opcoes: ["De todas as células sempre", "Apenas quando um critério é atendido", "Somente números negativos", "De outra planilha aberta"], correta: 1 },
        { pergunta: "Uma tabela dinâmica serve para:", opcoes: ["Apagar dados", "Resumir e cruzar grandes volumes de dados rapidamente", "Proteger a planilha com senha", "Imprimir automaticamente"], correta: 1 },
        { pergunta: "Uma macro é usada para:", opcoes: ["Deixar o Excel mais lento", "Automatizar tarefas repetitivas", "Trocar o idioma do programa", "Criar contas de e-mail"], correta: 1 },
        { pergunta: "Para comparar duas condições e exigir que AMBAS sejam verdadeiras, usamos:", opcoes: ["A função OU", "A função E", "A função SOMA", "A função MÉDIA"], correta: 1 }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "ingles-para-trabalho",
      titulo: "Inglês para o Trabalho",
      categoria: "Idiomas",
      nivel: "Intermediário",
      duracao: "15h",
      instrutor: "Daniel Oliveira",
      capa: "assets/img/cursos/ingles.jpg",
      capaAlt: "Pessoa conversando com dois colegas em uma videochamada pelo notebook",
      instrutorFoto: "assets/img/pessoas/p4.jpg",
      instrutorAlt: "Retrato de Daniel Oliveira, instrutor do curso",
      gradiente: "linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)",
      resumo:
        "Comunique-se com confiança em reuniões, e-mails e apresentações profissionais em inglês.",
      descricao:
        "Este curso foca no inglês que você realmente usa no trabalho. Você vai praticar vocabulário de reuniões, escrever e-mails claros, participar de calls e apresentar ideias. As aulas trazem frases prontas e situações reais do ambiente corporativo.",
      aulas: [
        { titulo: "Apresentando-se profissionalmente", duracao: "17 min", descricao: "Fale sobre você, sua função e sua empresa com naturalidade. Frases prontas para quebrar o gelo em qualquer contexto." },
        { titulo: "E-mails claros e educados", duracao: "24 min", descricao: "Estruture e-mails do assunto à despedida. Aprenda expressões formais e informais e evite mal-entendidos culturais." },
        { titulo: "Participando de reuniões", duracao: "26 min", descricao: "Concorde, discorde, peça esclarecimentos e interrompa com educação. Vocabulário essencial para não ficar mudo na call." },
        { titulo: "Apresentações e pitches", duracao: "28 min", descricao: "Abra, desenvolva e feche uma apresentação em inglês com conectores que dão fluidez ao seu discurso." },
        { titulo: "Small talk e networking", duracao: "22 min", descricao: "Converse antes e depois das reuniões. Temas seguros, perguntas naturais e como manter o contato depois." }
      ],
      quiz: [
        { pergunta: "Qual é uma abertura formal adequada para um e-mail?", opcoes: ["Hey you,", "Dear Mr. Silva,", "What's up,", "Yo,"], correta: 1 },
        { pergunta: "Para pedir que alguém repita em uma reunião, você pode dizer:", opcoes: ["Could you repeat that, please?", "Go away.", "I don't care.", "That is wrong."], correta: 0 },
        { pergunta: "'Small talk' é:", opcoes: ["Uma reclamação formal", "Uma conversa leve para criar conexão", "Um relatório financeiro", "Um tipo de contrato"], correta: 1 },
        { pergunta: "Para discordar educadamente, uma boa frase é:", opcoes: ["You are completely wrong.", "I see your point, but I think...", "No.", "Stop talking."], correta: 1 },
        { pergunta: "Um bom fechamento de e-mail profissional é:", opcoes: ["Bye bye", "Best regards,", "Whatever", "See ya"], correta: 1 }
      ]
    }
  ]
};

// Helper global para buscar um curso pelo id
function buscarCurso(id) {
  return EDU_DATA.cursos.find(function (c) { return c.id === id; }) || null;
}
