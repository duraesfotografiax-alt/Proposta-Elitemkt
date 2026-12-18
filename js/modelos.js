/* ===========================================================
   ELITE — SEGMENTOS E PACOTES PADRÃO
   - SEGMENTOS: muda fotos e frases da proposta.
   - PACOTES: o ponto de partida de cada tipo de proposta.
     Em cada proposta vocês podem mudar tudo antes de gerar o link.
   Nos itens, uma linha começando com # vira o título de um grupo.
   Vídeos: nomes exatos dos arquivos da pasta videos/ (maiúsculas e minúsculas contam).
   =========================================================== */
(function () {
  var TRAFEGO = ["# Tráfego pago", "Estratégia para atrair clientes e dar visibilidade à página e ao estabelecimento, com impacto nas vendas e nos seguidores"];
  var OBS = "Saldo dos anúncios por conta do contratante (opcional). Recomendação: a partir de R$ 400,00 por mês.";

  function planos(comCardapio) {
    var card = comCardapio ? ["# Cardápio", "Cardápio digital e físico"] : [];
    return [
      { nome: "Plano Standard", valor: "1.498,90", sufixo: "/mês", destaque: false, obs: OBS,
        itens: ["# Gestão de Instagram e Facebook", "Análise de perfil", "3 a 5 posts por semana", "3 a 5 artes por semana", "Artes e artes animadas", "Configuração das páginas"].concat(TRAFEGO) },
      { nome: "Plano Premium", valor: "1.598,90", sufixo: "/mês", destaque: false, obs: OBS,
        itens: ["# Fotografia e filmagem", "Vídeos no dia", "Fotografias no dia", "Disponibilidade 1x por semana",
                "# Gestão de Instagram e Facebook", "Análise de perfil", "3 a 7 posts por semana", "3 a 7 artes por semana", "Artes e artes animadas", "Configuração do WhatsApp Business", "Configuração das páginas"].concat(TRAFEGO, card) },
      { nome: "Plano Elite", valor: "1.998,98", sufixo: "/mês", destaque: true, obs: OBS,
        itens: ["# Fotografia e filmagem", "Vídeos no dia", "Fotografias no dia", "Disponibilidade até 3x por semana",
                "# Gestão de Instagram e Facebook", "Análise de perfil", "4 a 7 posts por semana", "4 a 7 artes por semana", "Artes e artes animadas", "Configuração das páginas"].concat(TRAFEGO, card) }
    ];
  }

  window.TIPOS = {
    mensal: {
      nome: "Planos mensais",
      titulo: "Planos mensais",
      subtitulo: "Escolha o plano ideal para o momento do seu negócio.",
      nota: "Os planos são mensais. O saldo dos anúncios é pago à parte, direto na plataforma, e definimos juntos o valor ideal para o seu negócio."
    },
    personalizado: {
      nome: "Serviço personalizado",
      titulo: "Serviço personalizado",
      subtitulo: "Um trabalho pontual, pensado sob medida para você.",
      nota: "Serviço com pagamento único. Combinamos juntos a data, o local e todos os detalhes da produção."
    },
    renovacao: {
      nome: "Renovação / reajuste",
      titulo: "Renovação de contrato",
      subtitulo: "Obrigado pela parceria. Veja as condições para continuarmos juntos no próximo período.",
      nota: "Os valores já consideram o reajuste do período. O saldo dos anúncios continua sendo pago à parte, direto na plataforma."
    },
    digital: {
      nome: "Sites e aplicativos",
      titulo: "Sites e aplicativos",
      subtitulo: "Seu negócio com site próprio, pronto para vender e receber clientes dos anúncios.",
      nota: "A implantação é paga uma vez. A mensalidade cobre hospedagem, segurança, suporte e pequenas atualizações."
    },
    app: {
      nome: "App por assinatura",
      titulo: "Planos do aplicativo",
      subtitulo: "Seu app próprio, com a sua marca, sem pagar porcentagem por inscrição ou venda.",
      nota: "A implantação é paga uma vez. A assinatura cobre hospedagem, banco de dados, segurança, suporte e atualizações, com fidelidade de 12 meses. As taxas do Pix e do cartão são cobradas direto pelo banco em cada pagamento."
    },
    sistema: {
      nome: "Sistema completo (restaurante)",
      titulo: "Sistema do seu restaurante",
      subtitulo: "Cardápio online, balcão com balança, caixa, cozinha, garçom e entregas com motoboy: tudo num sistema só, com a sua marca.",
      nota: "A implantação é paga uma vez e inclui instalação na loja, treinamento da equipe e cadastro do cardápio. A mensalidade cobre hospedagem, banco de dados, modo sem internet, segurança, suporte e atualizações. Serviços de terceiros (WhatsApp 360dialog, mensagens da Meta, emissor de nota, certificado digital e chip 4G reserva) são pagos à parte, com valor de custo, sem margem."
    },
    parceria: {
      nome: "App com parceria (catálogo e ofertas)",
      titulo: "Planos do aplicativo",
      subtitulo: "Implantação zero para quem já é parceiro da Elite. Você escolhe quem atualiza as ofertas.",
      nota: "Implantação zerada na condição de parceria: case em vídeo do projeto, divulgação do app no conteúdo e indicações, com fidelidade de 12 meses. Se o contrato for encerrado antes, a implantação de R$ 1.500 é cobrada de forma proporcional. A mensalidade cobre domínio, hospedagem, banco de dados, segurança, suporte e ajustes de até 2 horas por mês.",
      comparativo: {
        titulo: "Plataforma pronta ou app da Elite?",
        sub: "O que muda na prática para quem vende pelo WhatsApp.",
        colunas: ["Plataformas prontas (Goomer, Anota AI e similares)", "App da Elite"],
        linhas: [
          ["Mensalidade", "De R$ 59,94 a R$ 99,99", "R$ 99,90, ou R$ 199,90 com as ofertas atualizadas por nós"],
          ["Implantação", "Zero", "Zero na parceria"],
          ["Quem cadastra produto, foto, preço e oferta", "A sua equipe", "A Elite, no Plano Parceria, escrito no contrato"],
          ["Fotos dos produtos", "Você manda as fotos", "Feitas pela mesma equipe que faz o seu Instagram"],
          ["Visual e marca", "Layout da plataforma, igual ao de outras lojas", "App só seu, com a sua marca, as suas cores e o seu domínio"],
          ["Mudanças no app", "Só o que a plataforma já oferece", "Botão, seção ou ajuste quando você pedir (até 2 horas por mês)"],
          ["Suporte", "Chat ou central de ajuda", "Equipe que já está na sua loja para fotos e vídeos"],
          ["Marketing", "Separado da sua agência", "Cada post, story e anúncio leva o cliente direto para o app"],
          ["Pagamento online, cupom e relatórios", "Inclusos", "O pedido fecha no WhatsApp. Painel e relatórios no plano Completo"]
        ]
      }
    }
  };

  /* APP COM PARCERIA (catálogo e ofertas). Edite à vontade em cada proposta. */
  window.PACOTES_PARCERIA = [
    { nome: "Essencial", foto: "img/demos/barao/plano-1.jpg", valor: "0", sufixo: "implantação na parceria", mensal: "99,90", destaque: false, obs: "Quem troca preços e ofertas na planilha é a equipe da loja.",
      itens: ["# O que está incluso", "App com a sua marca e domínio próprio", "Ofertas da semana, categorias e busca", "Pedido montado vai pronto para o WhatsApp", "Preço e oferta trocados por uma planilha simples", "Hospedagem, segurança e suporte", "Ajustes pequenos de até 2 horas por mês"] },
    { nome: "Parceria", foto: "img/demos/barao/plano-2.jpg", valor: "0", sufixo: "implantação na parceria", mensal: "199,90", destaque: true, obs: "Mais de 20 produtos trocados na mesma semana: combinado à parte.",
      itens: ["# Tudo do Essencial, mais", "A Elite atualiza as ofertas toda semana (até 20 produtos)", "Fotos dos produtos novos feitas por nós", "Oferta do app igual à do jornal de ofertas e dos anúncios", "Atualização como responsabilidade da Elite, escrita no contrato"] },
    { nome: "Completo", foto: "img/demos/barao/plano-3.jpg", valor: "1.750", sufixo: "implantação", mensal: "249,90", destaque: false, obs: "Pode entrar depois, quando a loja quiser.",
      itens: ["# Tudo do Parceria, mais", "Painel com login para a loja", "Pausar itens esgotados na hora", "Taxa de entrega por bairro e retirada", "Painel de pedidos em tempo real", "Controle de estoque e caixa"] }
  ];

  /* SISTEMA COMPLETO DE RESTAURANTE (sugestão; edite à vontade em cada proposta) */
  window.PACOTES_SISTEMA = [
    { nome: "Sistema do restaurante", valor: "3.500", sufixo: "implantação", mensal: "600", destaque: false, obs: "Mensalidade = suporte e atualização, com o 1º mês grátis. Programas de terceiros (Focus NFe, Firebase, domínio, chip 4G etc.): cerca de R$ 320/mês, pagos à parte a preço de custo.",
      itens: ["# Cardápio e pedidos", "Cardápio online animado com a sua marca", "Monte sua marmitex passo a passo", "Prato do dia trocado pelo painel", "Cliente acompanha o pedido em tempo real",
              "# Loja", "Balcão com comanda e balança (lê o peso sozinho)", "App do garçom para bebidas", "Cozinha com impressão automática da comanda", "Caixa com abertura, sangria e fechamento", "4 computadores com PIN por pessoa",
              "# Entregas", "QR na comanda: motoboy escaneia e sai", "Rota com várias paradas no Google Maps", "Repasse de cada motoboy no fechamento",
              "# Segurança", "Funciona sem internet e sincroniza quando volta", "Impressora com IP fixo configurada"] },
    { nome: "Sistema + atendente IA no WhatsApp", valor: "3.500", sufixo: "implantação", mensal: "600", destaque: true, obs: "Mensalidade = suporte e atualização, com o 1º mês grátis. Programas de terceiros, incluindo WhatsApp (360dialog e mensagens da Meta) e IA: cerca de R$ 600/mês, pagos à parte a preço de custo.",
      itens: ["# Tudo do Sistema do restaurante, mais", "Atendente com IA no WhatsApp 24h", "IA tira o pedido e manda direto para a cozinha", "Responde cardápio, prato do dia, horário e taxa", "Passa para um atendente quando precisar"] },
    { nome: "Marketing mensal", valor: "1.600", sufixo: "por mês", mensal: "", destaque: false, obs: "Opcional, contratado à parte do sistema. Visita semanal para produzir conteúdo.",
      itens: ["# O que está incluso", "Gestão de redes sociais", "Tráfego pago (anúncios)", "Filmagem e fotos do restaurante", "Visita toda semana para produzir conteúdo"] },
    { nome: "Nota fiscal (NFC-e e NF-e)", valor: "600", sufixo: "implantação", mensal: "99", destaque: false, obs: "Adicional a qualquer plano. Emissor (Focus NFe) e certificado digital pagos à parte.",
      itens: ["# O que está incluso", "Nota só quando o cliente pedir, direto no caixa", "Envio automático dos XML para o contador", "Contingência quando a internet cai", "Configuração com o seu contador"] }
  ];

  /* APP POR ASSINATURA (ex.: inscrições de igreja, retiros e eventos). Edite à vontade em cada proposta. */
  window.PACOTES_APP = [
    { nome: "Essencial", foto: "img/demos/filhosnafe/plano-1.jpg", valor: "800", sufixo: "implantação", mensal: "149", destaque: false, obs: "",
      itens: ["# O que está incluso", "App com a marca e as cores do cliente", "1 evento ativo por vez", "Pagamento por Pix e cartão com confirmação automática", "Ingresso com QR Code", "Painel com inscritos e valores", "Suporte pelo WhatsApp"] },
    { nome: "Completo", foto: "img/demos/filhosnafe/plano-2.jpg", valor: "1.200", sufixo: "implantação", mensal: "249", destaque: true, obs: "Retiros, congressos, cursos e cantina no mesmo app.",
      itens: ["# Tudo do Essencial, mais", "Eventos ilimitados", "Check-in na chegada pela câmera do celular", "Lembretes automáticos no WhatsApp", "Relatórios e lista para planilha", "Ajustes mensais no app"] },
    { nome: "Completo anual", foto: "img/demos/filhosnafe/plano-3.jpg", valor: "2.490", sufixo: "por ano, à vista", mensal: "", destaque: false, obs: "2 meses grátis em relação ao plano mensal. Implantação de R$ 1.200 cobrada uma vez.",
      itens: ["# O que está incluso", "Tudo do plano Completo", "12 meses pagando 10", "Sem fidelidade mensal para controlar"] }
  ];

  /* SITES E APLICATIVOS: valores padrão por segmento (edite à vontade em cada proposta).
     valor = implantação (pagamento único) · mensal = mensalidade */
  function d(nome, valor, mensal, itens, extra) {
    return Object.assign({ nome: nome, valor: valor, sufixo: "implantação", mensal: mensal, destaque: false, obs: "", itens: itens }, extra || {});
  }
  window.DIGITAL = {
    automotivo: [
      d("Landing page catálogo", "1.200 a 1.800", "99 a 149", ["# O que está incluso", "Página de catálogo com fotos, preço e ficha de cada carro", "Botão de WhatsApp em cada veículo", "Feita para receber os anúncios", "Estoque atualizado por nós quando a loja pedir"]),
      d("Landing page com painel", "2.000 a 2.800", "179 a 229", ["# O que está incluso", "Tudo da landing page catálogo", "Painel para a loja cadastrar e tirar carros sozinha", "Fotos, preço e ficha editáveis pelo celular"]),
      d("Combo site + landing + painel", "3.500", "249", ["# O que está incluso", "Site completo da loja", "Landing page para os anúncios dentro do site", "Painel de estoque para a loja", "Botão de WhatsApp em cada veículo"], { destaque: true, obs: "Opção recomendada: tudo integrado, com um único painel." }),
      d("Site + Central de Estoque", "4.000 a 6.000", "349 a 499", ["# O que está incluso", "Site completo com painel de estoque", "Central de Estoque: cadastra uma vez e publica em todos", "Catálogo integrado ao Meta (anúncios do Facebook e Instagram)", "Integração com o Mercado Livre"])
    ],
    alimentacao: [
      d("Cardápio digital", "900 a 1.200", "79 a 99", ["# O que está incluso", "Cardápio online com fotos e preços", "Pedido vai pronto para o WhatsApp", "Link para a bio e para os anúncios"]),
      d("Cardápio com painel", "1.800 a 2.500", "149 a 199", ["# O que está incluso", "Tudo do cardápio digital", "Painel para o restaurante editar pratos, preços e horários", "Pausar itens esgotados na hora"], { destaque: true }),
      d("Delivery próprio", "3.500 a 5.000", "299 a 399", ["# O que está incluso", "App de pedidos com a marca do restaurante", "Carrinho, taxa de entrega por bairro e retirada", "Painel de pedidos em tempo real", "Sem comissão por pedido"])
    ],
    comercio: [
      d("Agendamento simples", "900 a 1.200", "79 a 99", ["# O que está incluso", "Página de agendamento com serviços e horários", "Pedido vai pronto para o WhatsApp", "A loja confirma o horário na mão"]),
      d("Agendamento completo", "1.800 a 2.500", "149 a 199", ["# O que está incluso", "Painel da loja com a agenda", "Horários ocupados bloqueados de verdade", "Lembrete para o cliente"], { destaque: true, obs: "Lembretes 100% automáticos no WhatsApp: custo das mensagens repassado." }),
      d("Landing page para anúncios", "1.200 a 1.800", "99 a 149", ["# O que está incluso", "Página de vendas feita para os anúncios", "Botão de WhatsApp e formulário", "Pronta para medir resultados (Pixel)"]),
      d("Site institucional", "2.000 a 3.000", "149 a 199", ["# O que está incluso", "Site completo com as páginas da empresa", "Galeria, serviços, contato e mapa", "Painel para atualizar textos e fotos"])
    ]
  };

  window.PACOTES_PERSONALIZADO = [
    { nome: "Vídeo profissional", valor: "", sufixo: "pagamento único", destaque: false, obs: "",
      itens: ["# O que está incluso", "Gravação no local combinado", "Roteiro criativo com chamada para ação (CTA)", "Edição pronta para Reels, Stories e anúncios"] }
  ];

  window.MODELOS = {
    alimentacao: {
      nome: "Alimentação",
      exemplo: "restaurantes, pizzarias, açaí, bares",
      frase: "Comida boa merece ser vista. A gente transforma os seus pratos em conteúdo que dá fome e traz cliente para a mesa.",
      galeria: ["f_pizza", "f_bar", "f_nutella", "f_vinhos", "f_pizza2", "f_adega", "f_tacas"],
      fotoFinal: "f_bar",
      videos: ["pizzaria-2.mp4", "restobar-1.mp4", "nogrill-1.mp4", "haru-1.mp4", "barao-express-1.mp4", "pizzaria-3.mp4", "restobar-2.mp4", "nogrill-2.mp4", "barao-express-2.mp4", "barao-express-3.mp4"],
      fotosPacotes: ["f_pizza", "f_nutella", "f_vinhos"],
      pacotes: planos(true)
    },
    automotivo: {
      nome: "Automotivo",
      exemplo: "lojas de veículos, estética automotiva, oficinas",
      frase: "Carro bem fotografado vende mais rápido. A gente mostra cada detalhe do seu estoque com a qualidade que ele merece.",
      galeria: ["a_bmw", "a_grade", "a_interior", "a_lanterna"],
      fotoFinal: "a_bmw",
      videos: ["loja-carros-1.mp4", "loja-carros-2.mp4", "loja-carros-3.mp4", "loja-carros-4.mp4"],
      fotosPacotes: ["a_grade", "a_interior", "a_lanterna"],
      pacotes: planos(false)
    },
    comercio: {
      nome: "Comércio e serviços",
      exemplo: "lojas, salões, clínicas e outros negócios",
      frase: "O seu negócio com a imagem que ele merece: conteúdo profissional para atrair, encantar e vender todos os dias.",
      galeria: ["c_lancha", "f_vinhos", "a_bmw", "c_rastro", "f_bar", "c_por_do_sol"],
      fotoFinal: "c_por_do_sol",
      videos: ["salao-1.mp4"],
      fotosPacotes: ["c_lancha", "f_vinhos", "c_rastro"],
      pacotes: planos(false)
    }
  };
})();
