/**
 * Banco de Questões - A Roda Gigante Travada
 * Estrutura modular editável e expansível contendo os 3 graus de dificuldade,
 * 3 blocos por grau e 8 questões por bloco (72 questões no total).
 */
const BANCO_QUESTOES = {
  facil: {
    nome: "FÁCIL",
    estrelas: 1,
    tipo: "direta",
    blocos: [
      // Bloco 1
      [
        { id: "facil-b1-q1", enunciado: "2 × 3 = ?", resposta: 6 },
        { id: "facil-b1-q2", enunciado: "1 × 7 = ?", resposta: 7 },
        { id: "facil-b1-q3", enunciado: "5 × 2 = ?", resposta: 10 },
        { id: "facil-b1-q4", enunciado: "0 × 8 = ?", resposta: 0 },
        { id: "facil-b1-q5", enunciado: "3 × 3 = ?", resposta: 9 },
        { id: "facil-b1-q6", enunciado: "2 × 4 = ?", resposta: 8 },
        { id: "facil-b1-q7", enunciado: "5 × 1 = ?", resposta: 5 },
        { id: "facil-b1-q8", enunciado: "3 × 2 = ?", resposta: 6 }
      ],
      // Bloco 2
      [
        { id: "facil-b2-q1", enunciado: "2 × 6 = ?", resposta: 12 },
        { id: "facil-b2-q2", enunciado: "5 × 4 = ?", resposta: 20 },
        { id: "facil-b2-q3", enunciado: "3 × 4 = ?", resposta: 12 },
        { id: "facil-b2-q4", enunciado: "1 × 9 = ?", resposta: 9 },
        { id: "facil-b2-q5", enunciado: "0 × 10 = ?", resposta: 0 },
        { id: "facil-b2-q6", enunciado: "2 × 8 = ?", resposta: 16 },
        { id: "facil-b2-q7", enunciado: "3 × 5 = ?", resposta: 15 },
        { id: "facil-b2-q8", enunciado: "5 × 5 = ?", resposta: 25 }
      ],
      // Bloco 3
      [
        { id: "facil-b3-q1", enunciado: "3 × 7 = ?", resposta: 21 },
        { id: "facil-b3-q2", enunciado: "5 × 8 = ?", resposta: 40 },
        { id: "facil-b3-q3", enunciado: "2 × 9 = ?", resposta: 18 },
        { id: "facil-b3-q4", enunciado: "3 × 9 = ?", resposta: 27 },
        { id: "facil-b3-q5", enunciado: "5 × 10 = ?", resposta: 50 },
        { id: "facil-b3-q6", enunciado: "1 × 10 = ?", resposta: 10 },
        { id: "facil-b3-q7", enunciado: "2 × 10 = ?", resposta: 20 },
        { id: "facil-b3-q8", enunciado: "3 × 8 = ?", resposta: 24 }
      ]
    ]
  },

  medio: {
    nome: "MÉDIO",
    estrelas: 2,
    tipo: "direta",
    blocos: [
      // Bloco 1
      [
        { id: "medio-b1-q1", enunciado: "4 × 3 = ?", resposta: 12 },
        { id: "medio-b1-q2", enunciado: "3 × 6 = ?", resposta: 18 },
        { id: "medio-b1-q3", enunciado: "5 × 7 = ?", resposta: 35 },
        { id: "medio-b1-q4", enunciado: "2 × 7 = ?", resposta: 14 },
        { id: "medio-b1-q5", enunciado: "4 × 4 = ?", resposta: 16 },
        { id: "medio-b1-q6", enunciado: "3 × 8 = ?", resposta: 24 },
        { id: "medio-b1-q7", enunciado: "5 × 6 = ?", resposta: 30 },
        { id: "medio-b1-q8", enunciado: "4 × 5 = ?", resposta: 20 }
      ],
      // Bloco 2
      [
        { id: "medio-b2-q1", enunciado: "4 × 6 = ?", resposta: 24 },
        { id: "medio-b2-q2", enunciado: "3 × 9 = ?", resposta: 27 },
        { id: "medio-b2-q3", enunciado: "5 × 9 = ?", resposta: 45 },
        { id: "medio-b2-q4", enunciado: "2 × 8 = ?", resposta: 16 },
        { id: "medio-b2-q5", enunciado: "4 × 7 = ?", resposta: 28 },
        { id: "medio-b2-q6", enunciado: "3 × 7 = ?", resposta: 21 },
        { id: "medio-b2-q7", enunciado: "5 × 8 = ?", resposta: 40 },
        { id: "medio-b2-q8", enunciado: "4 × 2 = ?", resposta: 8 }
      ],
      // Bloco 3
      [
        { id: "medio-b3-q1", enunciado: "4 × 8 = ?", resposta: 32 },
        { id: "medio-b3-q2", enunciado: "4 × 9 = ?", resposta: 36 },
        { id: "medio-b3-q3", enunciado: "3 × 10 = ?", resposta: 30 },
        { id: "medio-b3-q4", enunciado: "5 × 10 = ?", resposta: 50 },
        { id: "medio-b3-q5", enunciado: "2 × 9 = ?", resposta: 18 },
        { id: "medio-b3-q6", enunciado: "4 × 10 = ?", resposta: 40 },
        { id: "medio-b3-q7", enunciado: "3 × 5 = ?", resposta: 15 },
        { id: "medio-b3-q8", enunciado: "5 × 5 = ?", resposta: 25 }
      ]
    ]
  },

  dificil: {
    nome: "DIFÍCIL",
    estrelas: 3,
    tipo: "problema",
    blocos: [
      // Bloco 1
      [
        { id: "dificil-b1-q1", enunciado: "Em cada cabine da roda gigante cabem 4 pessoas. Quantas pessoas cabem em 3 cabines?", resposta: 12 },
        { id: "dificil-b1-q2", enunciado: "Caio comprou 3 saquinhos com 5 balas em cada um. Quantas balas ele comprou?", resposta: 15 },
        { id: "dificil-b1-q3", enunciado: "Uma barraca possui 4 prateleiras. Em cada prateleira há 5 ursinhos. Quantos ursinhos há na barraca?", resposta: 20 },
        { id: "dificil-b1-q4", enunciado: "Júlia ganhou 2 cartelas com 8 adesivos em cada uma. Quantos adesivos ela ganhou?", resposta: 16 },
        { id: "dificil-b1-q5", enunciado: "Cinco crianças compraram 1 sorvete cada uma. Quantos sorvetes foram comprados?", resposta: 5 },
        { id: "dificil-b1-q6", enunciado: "Há 4 cabines vazias na roda gigante. Quantas pessoas estão dentro dessas quatro cabines?", resposta: 0 },
        { id: "dificil-b1-q7", enunciado: "Um vendedor preparou 5 bandejas com 3 maçãs do amor em cada uma. Quantas maçãs do amor ele preparou?", resposta: 15 },
        { id: "dificil-b1-q8", enunciado: "Cada carrinho do parque possui 4 rodas. Quantas rodas há em 4 carrinhos?", resposta: 16 }
      ],
      // Bloco 2
      [
        { id: "dificil-b2-q1", enunciado: "Em uma barraca há 5 caixas com 6 brinquedos em cada uma. Quantos brinquedos há ao todo?", resposta: 30 },
        { id: "dificil-b2-q2", enunciado: "O carrossel possui 4 fileiras com 7 cavalinhos em cada uma. Quantos cavalinhos há no carrossel?", resposta: 28 },
        { id: "dificil-b2-q3", enunciado: "Três amigos compraram 8 fichas cada um. Quantas fichas eles compraram ao todo?", resposta: 24 },
        { id: "dificil-b2-q4", enunciado: "O ingresso para um brinquedo custa 5 reais. Quanto uma família gastará para comprar 4 ingressos?", resposta: 20 },
        { id: "dificil-b2-q5", enunciado: "Cada pacote contém 9 balões. Quantos balões há em 2 pacotes?", resposta: 18 },
        { id: "dificil-b2-q6", enunciado: "Um funcionário colocou 4 lâmpadas em cada uma de 6 cabines. Quantas lâmpadas ele colocou?", resposta: 24 },
        { id: "dificil-b2-q7", enunciado: "Em cada uma de 5 mesas há 8 copos de suco. Quantos copos de suco há ao todo?", resposta: 40 },
        { id: "dificil-b2-q8", enunciado: "Cada criança recebeu 3 ingressos. Quantos ingressos foram distribuídos para 7 crianças?", resposta: 21 }
      ],
      // Bloco 3
      [
        { id: "dificil-b3-q1", enunciado: "A roda gigante possui 9 cabines. Em cada cabine cabem 4 pessoas. Quantas pessoas cabem na roda gigante?", resposta: 36 },
        { id: "dificil-b3-q2", enunciado: "Uma barraca vendeu 10 pacotes com 5 pirulitos em cada um. Quantos pirulitos foram vendidos?", resposta: 50 },
        { id: "dificil-b3-q3", enunciado: "O funcionário organizou 8 caixas com 4 peças em cada uma. Quantas peças ele organizou?", resposta: 32 },
        { id: "dificil-b3-q4", enunciado: "Cada ingresso custa 3 reais. Quanto custam 9 ingressos?", resposta: 27 },
        { id: "dificil-b3-q5", enunciado: "Cinco cabines estão enfeitadas com 7 estrelas cada uma. Quantas estrelas foram utilizadas?", resposta: 35 },
        { id: "dificil-b3-q6", enunciado: "Dez crianças compraram 2 saquinhos de pipoca cada uma. Quantos saquinhos foram comprados?", resposta: 20 },
        { id: "dificil-b3-q7", enunciado: "Uma funcionária preparou 5 caixas com 9 brindes em cada uma. Quantos brindes ela preparou?", resposta: 45 },
        { id: "dificil-b3-q8", enunciado: "O parque possui 10 postes com 4 lâmpadas em cada um. Quantas lâmpadas há nesses postes?", resposta: 40 }
      ]
    ]
  }
};