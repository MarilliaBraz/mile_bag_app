/** Página institucional (HU38): apresentação para empresas de entrega e companhias aéreas. Só o que o sistema faz. */
export const institucional = {
  marca: "Milebag",
  descritivoMarca: "Gestão e logística de bagagens",
  navegacao: "Navegação da página",
  entrar: "Entrar",
  pedirDemonstracao: "Pedir demonstração",
  whatsapp: "Falar no WhatsApp",
  mensagemWhatsapp: "Olá! Conheci o Milebag pela página e quero saber mais.",
  topo: {
    selo: "Software de gestão e logística de bagagens",
    titulo: "Bagagem extraviada da esteira à porta, em um só sistema.",
    subtitulo:
      "Painel web e aplicativo que ligam a companhia aérea que encontra a mala à empresa que a entrega: registro, BDO, rota, rastreio em tempo real, comprovante e fechamento.",
    produtosRotulo: "O que vem no Milebag",
    produtos: [
      "Painel web para companhias aéreas e empresas de entrega",
      "Aplicativo do motorista, que funciona sem internet",
      "Link de rastreio para o passageiro, sem baixar nada",
    ],
    rolar: "Role para seguir a mala",
    origem: "Esteira do aeroporto",
    destino: "Porta do passageiro",
  },
  problema: {
    titulo: "Hoje, a mala encontrada ainda viaja no improviso",
    itens: [
      {
        titulo: "Bagagem parada",
        texto: "A mala é encontrada, mas fica esperando alguém mandar os dados por e-mail ou por mensagem.",
      },
      {
        titulo: "BDO no papel e no e-mail",
        texto: "O motorista recebe o BDO por fora, digita o endereço e monta a rota por conta própria.",
      },
      {
        titulo: "Passageiro sem notícia",
        texto: "Quem espera a mala não sabe quando ela chega e liga para a companhia e para a empresa.",
      },
      {
        titulo: "Fechamento na mão",
        texto: "Quilômetros, pedágios e tentativas sem sucesso viram planilha no fim da quinzena.",
      },
    ],
  },
  jornada: {
    titulo: "Como o Milebag funciona",
    subtitulo: "Seis etapas, do registro ao fechamento. Cada parada é uma tela real do sistema.",
    paradas: {
      registrar: {
        titulo: "A companhia registra a mala",
        texto:
          "O funcionário fotografa a etiqueta e o sistema lê o número, o voo e o passageiro. Sem etiqueta, descreve a mala e imprime um código próprio.",
        alt: "Tela de registro da bagagem encontrada pela foto da etiqueta",
      },
      encaminhar: {
        titulo: "Encaminha para a empresa parceira",
        texto: "Com o número do processo e o endereço, a bagagem vai para a empresa de entrega parceira, que recebe o BDO já confirmado.",
        alt: "Ficha da bagagem encaminhada, com as etapas da entrega feita pelo parceiro",
      },
      motorista: {
        titulo: "O motorista recebe o aviso e assume",
        texto:
          "O celular avisa com som que chegou bagagem nova. O motorista assume a entrega, escolhe a rota com ou sem pedágio, segue pelo Waze e registra o caminho, mesmo sem internet.",
        alt: "BDOs disponíveis para assumir no celular do motorista",
      },
      acompanhar: {
        titulo: "O passageiro acompanha no mapa",
        texto: "Um link mostra a posição do motorista em tempo real até a chegada, sem precisar de conta nem de aplicativo.",
        alt: "Página de acompanhamento da bagagem com o mapa",
      },
      comprovante: {
        titulo: "Comprovante na porta",
        texto:
          "Foto da mala na porta, foto do BDO assinado e quem recebeu, com a posição do celular. Se não der para entregar, a ocorrência fica registrada e uma nova tentativa é combinada.",
        alt: "Tela de registro do comprovante de entrega",
      },
      fechamento: {
        titulo: "Fechamento quinzenal pronto",
        texto:
          "A empresa fecha a quinzena com quilômetros, pedágios e tarifas calculados, agenda o pagamento de cada motorista, e cada um confere o próprio relatório.",
        alt: "Relatório quinzenal do motorista, com viagens, quilômetros e valores",
      },
    },
    entregue: "Entregue",
  },
  publicos: {
    titulo: "Para companhias aéreas e empresas de entrega",
    abas: "Escolha o seu perfil",
    empresa: {
      titulo: "Empresa de entrega",
      itens: [
        "BDO recebido por e-mail, encaminhado pela companhia ou incluído no painel",
        "Início com prazo, exceções críticas e motoristas em viagem no mapa",
        "Rotas com alternativas, pedágios e trajeto real registrado",
        "Carona: malas do mesmo endereço na mesma viagem",
        "Aviso de bagagem nova e alerta de emergência",
        "Comprovante, ocorrências e reagendamento com o passageiro",
        "Tarifas, fechamento quinzenal e pagamento por motorista, com a sua marca",
      ],
    },
    companhia: {
      titulo: "Companhia aérea",
      itens: [
        "Início com o prazo da ANAC de cada processo e o que pede ação agora",
        "Registro da bagagem encontrada pela foto da etiqueta ou sem etiqueta",
        "Consulta, ficha em PDF e busca da etiqueta em todo o país",
        "Encaminhamento para a empresa parceira em poucos toques",
        "Etapa da entrega na ficha, do aguardando motorista ao entregue",
        "Passageiro avisado por e-mail e acompanhando pelo link",
        "Custos do processo e pesquisa de satisfação do passageiro",
      ],
    },
  },
  paineis: {
    titulo: "Painéis de gestão",
    subtitulo: "Cada perfil abre o sistema e vê, numa frase, como está a operação e o que pede ação agora.",
    empresa: {
      titulo: "Empresa de entrega",
      texto: "Entregas no prazo, tempo da base até a porta, custo por mala, exceções críticas e motoristas em viagem no mapa.",
      alt: "Início da empresa de entrega: operação no prazo, tempo médio da base até a porta, custo por mala e gráfico de entregas",
    },
    companhia: {
      titulo: "Companhia aérea",
      texto: "Prazo da ANAC de cada processo, quem está com a mala agora e a lista do que precisa de atenção primeiro.",
      alt: "Início da companhia aérea: processos no prazo da ANAC, em atenção e estourados, e a lista Agir agora",
    },
  },
  diferenciais: {
    titulo: "Pensado para a operação real",
    itens: [
      {
        titulo: "Funciona sem internet",
        texto: "O motorista continua trabalhando no subsolo ou na estrada; tudo sincroniza quando o sinal volta.",
      },
      {
        titulo: "Dados separados por empresa",
        texto: "Cada empresa e cada companhia vê só o que é dela, garantido no próprio banco de dados.",
      },
      { titulo: "Com a sua marca", texto: "Relatórios e fechamentos saem com o logotipo e as cores da sua empresa." },
      { titulo: "Para todo mundo", texto: "Português, espanhol e inglês, texto ampliado, alto contraste e tema escuro." },
    ],
  },
  comoComecar: {
    titulo: "Como começar",
    passos: [
      { titulo: "Peça a demonstração", texto: "Pelo formulário abaixo ou pelo WhatsApp." },
      { titulo: "Conheça na prática", texto: "Mostramos o sistema com a sua operação em mente e apresentamos os planos." },
      { titulo: "Comece a operar", texto: "Cadastramos a sua empresa e você convida a equipe." },
    ],
  },
  demonstracao: {
    titulo: "Peça uma demonstração",
    subtitulo: "Conte um pouco da sua operação. Respondemos pelo e-mail ou pelo telefone que você informar.",
    nome: "Nome",
    empresa: "Empresa",
    perfil: "Sua empresa é",
    perfilEmpresa: "Empresa de entrega",
    perfilCompanhia: "Companhia aérea",
    email: "E-mail",
    telefone: "Telefone ou WhatsApp (opcional)",
    mensagem: "Mensagem (opcional)",
    consentimento: "Autorizo o contato do Milebag sobre a demonstração.",
    enviar: "Pedir demonstração",
    enviando: "Enviando...",
    sucesso: "Pedido enviado! Em breve entramos em contato.",
    sucessoWhatsapp: "Se preferir, fale agora pelo WhatsApp.",
    limite: "Recebemos muitos pedidos deste endereço. Tente mais tarde ou fale pelo WhatsApp.",
    indisponivel: "O envio está indisponível no momento. Fale com a gente pelo WhatsApp.",
    falha: "Não foi possível enviar o pedido agora.",
    ou: "ou",
  },
  rodape: {
    lgpd: "Os dados do formulário são usados só para responder ao seu pedido de demonstração.",
    direitos: (ano: number) => `© ${ano} Milebag`,
  },
};
