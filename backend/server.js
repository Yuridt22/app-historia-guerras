const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors()); // Permite que o app acesse esse servidor
app.use(express.json()); // Permite que o servidor entenda dados em formato JSON

// Nossos dados das aulas de História (Simulando um Banco de Dados)
// Nossos dados das aulas de História (Atualizado com vídeos livres de bloqueio)
const modulos = [
  {
    id: 1,
    titulo: "Primeira Guerra Mundial (1914-1918)",
    descricao: "O conflito que mudou o mapa da Europa e do mundo.",
    aulas: [
      {
        id: "1-1",
        titulo: "O Estopim da Guerra (Resumo)",
        videoUrl: "https://www.youtube.com/watch?v=mEa3wP71iN4", // Vídeo da Débora Aladim
        texto: "A Primeira Guerra Mundial começou após o assassinato do Arquiduque Franz Ferdinand da Áustria em Sarajevo. Esse evento desencadeou uma reação em cadeia de alianças militares..."
      },
      {
        id: "1-2",
        titulo: "A Guerra de Trincheiras",
        videoUrl: "https://www.youtube.com/watch?v=p9it9bC8FhU", // Vídeo do Nerdologia
        texto: "A maior parte da guerra na Frente Ocidental foi travada em trincheiras cavadas na terra. As condições eram terríveis, com lama, doenças e bombardeios constantes."
      }
    ]
  },
  {
    id: 2,
    titulo: "Segunda Guerra Mundial (1939-1945)",
    descricao: "O maior conflito armado da história da humanidade.",
    aulas: [
      {
        id: "2-1",
        titulo: "A Invasão da Polônia (Resumo)",
        videoUrl: "https://www.youtube.com/watch?v=1X3_V09kLNo", // Vídeo do Prof. Pedro Rennó
        texto: "Em 1 de setembro de 1939, a Alemanha nazista invadiu a Polônia utilizando a tática da Blitzkrieg (Guerra Relâmpago), dando início oficialmente à Segunda Guerra."
      },
      {
        id: "2-2",
        titulo: "O Dia D e o Fim da Guerra",
        videoUrl: "https://www.youtube.com/watch?v=SgBlyBPyFhI", // Vídeo do Nerdologia
        texto: "O Dia D marcou o desembarque das forças aliadas na Normandia, abrindo uma nova frente de batalha contra a Alemanha nazista e acelerando o fim do conflito na Europa."
      }
    ]
  }
];

// Rota para o aplicativo buscar todos os módulos e aulas
app.get('/modulos', (req, res) => {
  res.json(modulos);
});

// Liga o servidor na porta 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando com sucesso em: http://localhost:${PORT}`);
});