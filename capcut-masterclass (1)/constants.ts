import { Lesson } from './types';

export const LESSONS: Lesson[] = [
  {
    id: 'intro',
    title: 'Do Zero ao Primeiro Vídeo',
    shortTitle: 'Introdução',
    icon: 'Play',
    sections: [
      {
        type: 'heading',
        content: 'Do Zero ao Primeiro Vídeo'
      },
      {
        type: 'subheading',
        content: 'O Guia de Início Rápido para dominar o CapCut.'
      },
      {
        type: 'warning',
        title: 'O Problema Comum',
        content: [
          'A sensação de que o conteúdo não tem qualidade suficiente.',
          'O sentimento de intimidação ao abrir o CapCut pela primeira vez e ver "aquele monte de botões".'
        ]
      },
      {
        type: 'paragraph',
        content: 'A boa notícia: Não precisa de ser um "expert" em tecnologia. O segredo não é a complexidade. É a simplicidade bem feita.'
      },
      {
        type: 'gold_rule',
        title: 'Objetivo deste Guia',
        content: 'Sem teorias chatas. Apenas os botões que precisa de carregar para levar o seu vídeo do zero absoluto até pronto para partilhar.'
      }
    ],
    quiz: {
      question: "Qual é o segredo para começar a editar vídeos no CapCut segundo o guia?",
      correctOptionId: "c",
      successMessage: "Exato! Não precisamos complicar, o básico bem feito funciona.",
      options: [
        { id: "a", text: "Comprar a câmera mais cara do mercado." },
        { id: "b", text: "Aprender todos os botões do aplicativo antes de começar." },
        { id: "c", text: "A simplicidade bem feita." }
      ]
    }
  },
  {
    id: 'mindset',
    title: 'A Mentalidade Certa',
    shortTitle: 'Mentalidade',
    icon: 'Brain',
    sections: [
      {
        type: 'heading',
        content: 'Antes das ferramentas, a mentalidade.'
      },
      {
        type: 'paragraph',
        content: 'Pare de culpar a sua câmara. O CapCut transforma uma imagem "ok" num vídeo "uau".'
      },
      {
        type: 'gold_rule',
        title: 'Regra de Ouro',
        content: 'A melhor câmara é a que está no seu bolso agora.'
      },
      {
        type: 'subheading',
        content: 'Os 3 Pilares do Início:'
      },
      {
        type: 'list',
        content: [
          '☀️ Iluminação: Fique de frente para uma janela. A luz natural é de graça.',
          '🎙️ Áudio: Fale perto do telemóvel. O áudio ruim faz as pessoas desistirem.',
          '🪄 Edição: É aqui que o milagre acontece.'
        ]
      }
    ],
    quiz: {
      question: "Qual é a 'Regra de Ouro' sobre câmeras?",
      correctOptionId: "b",
      successMessage: "Isso mesmo! Comece com o que você tem.",
      options: [
        { id: "a", text: "Só use câmeras profissionais 4K." },
        { id: "b", text: "A melhor câmera é a que está no seu bolso agora." },
        { id: "c", text: "Você precisa comprar um iPhone 15 Pro Max." }
      ]
    }
  },
  {
    id: 'setup',
    title: 'Derrote o "Grande Vilão"',
    shortTitle: 'Configuração',
    icon: 'Settings',
    sections: [
      {
        type: 'heading',
        content: 'Preparando o Terreno'
      },
      {
        type: 'paragraph',
        content: 'O CapCut coloca uma logo dele no final de cada vídeo. Vamos remover isto para sempre.'
      },
      {
        type: 'ordered_list',
        content: [
          'Na tela inicial do app, clique na Engrenagem ⚙️ (canto superior direito).',
          'Desmarque a opção "Adicionar encerramento padrão".',
          'Clique em "Descartar".'
        ]
      },
      {
        type: 'tip',
        title: 'Por que fazer isso?',
        content: 'Isso economiza tempo em todas as edições futuras e deixa seu vídeo mais profissional.'
      }
    ],
    quiz: {
      question: "O que devemos desativar nas configurações do CapCut?",
      correctOptionId: "a",
      successMessage: "Perfeito! Ninguém quer ver a logo do editor no final do seu vídeo.",
      options: [
        { id: "a", text: "Adicionar encerramento padrão (a logo do final)." },
        { id: "b", text: "O salvamento automático." },
        { id: "c", text: "As notificações do aplicativo." }
      ]
    }
  },
  {
    id: 'quality',
    title: 'Garantindo a Qualidade',
    shortTitle: 'Qualidade',
    icon: 'Video',
    sections: [
      {
        type: 'heading',
        content: 'A configuração ideal'
      },
      {
        type: 'paragraph',
        content: 'Grave sempre os seus vídeos diretamente na câmara do telemóvel com estas definições:'
      },
      {
        type: 'list',
        content: [
          'HD: Resolução 1080p',
          'FPS: 30fps (ou 60fps para câmera lenta)'
        ]
      },
      {
        type: 'warning',
        title: 'Aviso Importante: Por que não 4K?',
        content: 'O Instagram e o TikTok comprimem o vídeo de qualquer forma, e o 1080p ocupa menos espaço e é mais fácil de editar.'
      }
    ],
    quiz: {
      question: "Qual a resolução recomendada para gravar seus vídeos?",
      correctOptionId: "b",
      successMessage: "Correto! 1080p é o padrão ideal para redes sociais.",
      options: [
        { id: "a", text: "720p (HD Simples)" },
        { id: "b", text: "1080p (Full HD)" },
        { id: "c", text: "4K (Ultra HD)" }
      ]
    }
  },
  {
    id: 'import',
    title: 'Mão na Massa: Importar',
    shortTitle: 'Importar',
    icon: 'PlusSquare',
    sections: [
      {
        type: 'heading',
        content: 'Importar e Enquadrar'
      },
      {
        type: 'subheading',
        content: 'Passo 1: Importar'
      },
      {
        type: 'list',
        content: [
          'Clique em + Novo Projeto.',
          'Selecione o seu vídeo da galeria.'
        ]
      },
      {
        type: 'subheading',
        content: 'Passo 2: A Proporção Mágica'
      },
      {
        type: 'list',
        content: [
          'No menu inferior, encontre e toque em Proporção.',
          'Selecione 9:16 (formato TikTok/Reels).'
        ]
      },
      {
        type: 'tip',
        title: 'Dica',
        content: 'Isso garante que o vídeo ocupa toda a tela do celular do espectador.'
      }
    ],
    quiz: {
      question: "Qual é a proporção correta para TikTok, Reels e Shorts?",
      correctOptionId: "c",
      successMessage: "Isso! 9:16 é o formato vertical que preenche a tela toda.",
      options: [
        { id: "a", text: "16:9 (Horizontal)" },
        { id: "b", text: "1:1 (Quadrado)" },
        { id: "c", text: "9:16 (Vertical)" }
      ]
    }
  },
  {
    id: 'editing',
    title: 'Sua Tesoura Mágica',
    shortTitle: 'Cortes (Jump Cut)',
    icon: 'Scissors',
    sections: [
      {
        type: 'heading',
        content: 'Como limpar o seu vídeo'
      },
      {
        type: 'paragraph',
        content: 'A edição é, basicamente, tirar o que não presta. Vamos remover pausas, erros e hesitações usando o "Jump Cut".'
      },
      {
        type: 'ordered_list',
        content: [
          'Marcar o Início do Erro: Pare a linha branca (agulha) e clique em Dividir.',
          'Marcar o Fim do Erro: Avance até ao final do erro e clique em Dividir novamente.',
          'Eliminar: Toque no "pedaço de erro" isolado e clique em Excluir.'
        ]
      },
      {
        type: 'gold_rule',
        title: 'Resultado',
        content: 'O CapCut junta as partes automaticamente, criando um corte rápido e dinâmico.'
      }
    ],
    quiz: {
      question: "O que é um 'Jump Cut'?",
      correctOptionId: "a",
      successMessage: "Exato! Isso deixa o vídeo mais dinâmico e profissional.",
      options: [
        { id: "a", text: "Um corte que remove pausas e erros, juntando as partes boas." },
        { id: "b", text: "Um efeito de transição onde o vídeo pula." },
        { id: "c", text: "Um filtro que melhora a iluminação." }
      ]
    }
  },
  {
    id: 'captions',
    title: 'O Salvador de Vidas',
    shortTitle: 'Legendas',
    icon: 'Type',
    sections: [
      {
        type: 'heading',
        content: 'Legendas Automáticas'
      },
      {
        type: 'warning',
        title: 'Dado Importante',
        content: 'Vídeo sem legenda é vídeo mudo para 40% das pessoas que assistem sem som.'
      },
      {
        type: 'ordered_list',
        content: [
          'No menu principal, clique em Texto.',
          'Selecione Legendas Automáticas.',
          'Verifique se o idioma está em Português e clique em Iniciar.'
        ]
      }
    ],
    quiz: {
      question: "Por que as legendas são essenciais?",
      correctOptionId: "b",
      successMessage: "Correto! Muitas pessoas assistem no mudo (no ônibus, trabalho, etc).",
      options: [
        { id: "a", text: "Porque fica mais bonito." },
        { id: "b", text: "Porque 40% das pessoas assistem sem som." },
        { id: "c", text: "Porque o algoritmo exige." }
      ]
    }
  },
  {
    id: 'style',
    title: 'Toque Profissional',
    shortTitle: 'Estilo',
    icon: 'Palette',
    sections: [
      {
        type: 'heading',
        content: 'Estilize as suas legendas'
      },
      {
        type: 'paragraph',
        content: 'A legenda padrão é feia e pouco legível. Siga estes passos:'
      },
      {
        type: 'ordered_list',
        content: [
          'Clique na legenda gerada.',
          'Vá a Estilo.',
          'Fonte: Escolha uma grossa (Ex: "The Bold Font", "Rubik").',
          'Sombra: Adicione uma sombra preta para contraste.',
          'Tamanho: Ajuste com os dedos.'
        ]
      }
    ],
    quiz: {
      question: "O que melhora a leitura da legenda?",
      correctOptionId: "c",
      successMessage: "Boa! O contraste é fundamental para leitura em cima do vídeo.",
      options: [
        { id: "a", text: "Usar letras cursivas e finas." },
        { id: "b", text: "Deixar a legenda branca sem fundo ou sombra." },
        { id: "c", text: "Usar fontes grossas e adicionar sombra/contraste." }
      ]
    }
  },
  {
    id: 'music',
    title: 'Dando Vida com Música',
    shortTitle: 'Música',
    icon: 'Music',
    sections: [
      {
        type: 'heading',
        content: 'Música de Fundo 🎵'
      },
      {
        type: 'list',
        content: [
          'Clique em Áudio > Sons.',
          'Escolha uma música que se adeque ao tema (ex: "Vlog", "Pop").'
        ]
      },
      {
        type: 'gold_rule',
        title: 'A Regra de Ouro do Volume',
        content: 'Toque na faixa de áudio > Vá a Volume > Defina para 5 a 10. Nunca deixe a música brigar com a sua voz!'
      }
    ],
    quiz: {
      question: "Qual o volume ideal para música de fundo quando você está falando?",
      correctOptionId: "a",
      successMessage: "Isso! A música deve ser um 'tapete', não o foco principal.",
      options: [
        { id: "a", text: "Entre 5 e 10." },
        { id: "b", text: "Entre 50 e 60." },
        { id: "c", text: "100 (Máximo)." }
      ]
    }
  },
  {
    id: 'export',
    title: 'Hora de Brilhar',
    shortTitle: 'Exportar',
    icon: 'Upload',
    sections: [
      {
        type: 'heading',
        content: 'Exportar o seu vídeo ✨'
      },
      {
        type: 'ordered_list',
        content: [
          'Verifique a Qualidade: Confirme que está selecionado 1080P.',
          'Exporte: Clique na Setinha para Cima 🚀.'
        ]
      },
      {
        type: 'warning',
        title: 'AVISO CRÍTICO',
        content: 'NÃO FECHE A APLICAÇÃO enquanto o vídeo está a ser exportado. Espere até chegar aos 100%.'
      }
    ],
    quiz: {
      question: "O que você NÃO deve fazer enquanto exporta?",
      correctOptionId: "b",
      successMessage: "Muito importante! Se fechar, perde a exportação.",
      options: [
        { id: "a", text: "Aumentar o brilho da tela." },
        { id: "b", text: "Fechar o aplicativo ou bloquear a tela." },
        { id: "c", text: "Respirar fundo." }
      ]
    }
  },
  {
    id: 'share',
    title: 'Dica Bônus',
    shortTitle: 'Capa',
    icon: 'Image',
    sections: [
      {
        type: 'heading',
        content: 'Selecionar Capa'
      },
      {
        type: 'paragraph',
        content: 'Ao publicar no Instagram ou TikTok, não se esqueça de escolher uma Capa.'
      },
      {
        type: 'tip',
        title: 'Onde clicar?',
        content: 'Selecione um frame onde está a sorrir ou a fazer uma expressão interessante.'
      },
      {
        type: 'paragraph',
        content: 'Nunca deixe o seu vídeo começar com uma tela preta ou com uma cara de sono.'
      }
    ],
    quiz: {
      question: "Qual o melhor frame para escolher como capa?",
      correctOptionId: "a",
      successMessage: "Exato! A capa é a primeira impressão no feed.",
      options: [
        { id: "a", text: "Um momento onde você está sorrindo ou expressivo." },
        { id: "b", text: "Uma tela preta." },
        { id: "c", text: "Uma imagem desfocada." }
      ]
    }
  },
  {
    id: 'final',
    title: 'Missão Cumprida',
    shortTitle: 'Conclusão',
    icon: 'CheckCircle',
    sections: [
      {
        type: 'heading',
        content: 'De Consumidor a Criador.'
      },
      {
        type: 'paragraph',
        content: 'Você não aprendeu apenas a usar uma aplicação. Você aprendeu a dar vida às suas ideias. O primeiro vídeo é apenas o começo da sua jornada.'
      },
      {
        type: 'gold_rule',
        title: 'Mantra',
        content: 'CONTINUE A GRAVAR. CONTINUE A EDITAR. CONTINUE A PARTILHAR.'
      }
    ],
    quiz: {
      question: "Qual é o mantra final para ter sucesso?",
      correctOptionId: "c",
      successMessage: "Parabéns! Você completou o curso.",
      options: [
        { id: "a", text: "Espere ficar perfeito para postar." },
        { id: "b", text: "Só poste se tiver certeza que vai viralizar." },
        { id: "c", text: "Continue a gravar. Continue a editar. Continue a partilhar." }
      ]
    }
  }
];