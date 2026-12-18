window.DEMOS = {
  piso: {nome:"Sistema da Pisô Store", titulo:"Veja o seu sistema funcionando", sub:"O sistema da Pisô Store, feito com a sua marca. Navegue e teste como o seu cliente faria.", passos:[], app:"demos/piso/index.html", live:"Mexa no sistema como o seu cliente faria. É uma demonstração: nada é enviado nem cobrado.", match:/pis[oô]/i},

  nogrill: {nome:"Sistema do N'O Grill", titulo:"Veja o seu sistema funcionando", sub:"Este é o sistema do N'O Grill, feito com a marca da hamburgueria. Cardápio, pedidos e painel de verdade, para você testar agora.", passos:[], app:"demos/nogrill/index.html", live:"Faça um pedido, acompanhe no painel e veja como a equipe recebe. É uma demonstração: nada é enviado nem cobrado.", match:/n.?o\s*grill/i},
  lari: {nome:"Sistema da Lari Lanches", titulo:"Veja o seu sistema funcionando", sub:"Pedidos e delivery da Lari Lanches, com a sua marca. Monte um pedido como o seu cliente faria.", passos:[], app:"demos/lari/index.html", live:"Escolha os lanches, monte o pedido e veja como ele chega até você. É uma demonstração: nada é enviado nem cobrado.", match:/\blari\b/i},
  alcir: {nome:"Sistema do Alcir Restaurante", titulo:"Veja o seu sistema funcionando", sub:"O sistema do Alcir Restaurante com a sua marca: cardápio com prato do dia, balcão com balança, caixa, cozinha e motoboy com QR.", passos:[], app:"demos/alcir/index.html", live:"Monte uma marmitex e faça um pedido de teste. Para ver a equipe, toque em Área da equipe (PIN 1234). É uma demonstração: nada é enviado nem cobrado.", match:/alcir/i},
  eva: {nome:"Agendamento da Eva Esmalteria", titulo:"Veja o seu agendamento funcionando", sub:"O sistema de agendamento da Eva Esmalteria. A cliente escolhe o serviço, o dia e o horário.", passos:[], app:"demos/eva/index.html", live:"Escolha um serviço e agende um horário como a sua cliente faria. É uma demonstração: nada é enviado.", match:/\beva\b/i},
  amopets: {nome:"Site da AmoPets", titulo:"Veja o seu site funcionando", sub:"O site da AmoPets com serviços, preços e agendamento de banho e tosa pelo WhatsApp.", passos:[], app:"demos/amopets/index.html", live:"Navegue pelo site e teste o agendamento. É uma demonstração: nada é enviado.", match:/amo\s*pets/i},
  topclean: {nome:"Agendamento da Top Clean", titulo:"Veja o seu agendamento funcionando", sub:"O sistema de agendamento da Top Clean, com os serviços e horários da sua empresa.", passos:[], app:"demos/topclean/index.html", live:"Escolha o serviço e o horário, como o seu cliente faria. É uma demonstração: nada é enviado.", match:/top\s*clean/i},

  barao: {
    nome: "App de ofertas do Barão Express",
    titulo: "Veja como o seu app vai funcionar",
    sub: "Um exemplo real, feito para o Barão Express. O cliente escolhe, monta o pedido e envia direto no seu WhatsApp.",
    passos: [
      ["1.jpg", "Jornal de ofertas", "Banner com as ofertas da semana, horário de funcionamento e busca de produtos."],
      ["2.jpg", "Preço baixo em destaque", "Produtos em oferta com desconto, preço antigo riscado e botão Adicionar."],
      ["3.jpg", "Categorias organizadas", "Cervejas, refrigerantes, destilados e mais, com o preço de cada item."],
      ["4.jpg", "Pedido pelo WhatsApp", "Produtos sem preço fixo viram Pôr no pedido e o cliente fecha a compra no seu Zap."]
    ],
    // Fotos dos planos quando esta demonstração aparece na proposta (no lugar das fotos do segmento)
    fotosPlanos: ["img/demos/barao/plano-1.jpg", "img/demos/barao/plano-2.jpg", "img/demos/barao/plano-3.jpg"]
  },
  filhosnafe: {
    nome: "App de inscrições da Filhos na Fé (retiros e eventos)",
    titulo: "Veja como o app de inscrições funciona",
    sub: "Um exemplo feito para a Comunidade Filhos na Fé Church: inscrição da família toda, pagamento por Pix ou cartão, ingresso com QR Code e painel para a igreja.",
    passos: [
      ["1.jpg", "Escolha da data", "Contagem regressiva, valor do lote atual e vagas restantes em cada data."],
      ["2.jpg", "Família inteira de uma vez", "Meia para crianças, isenção até 5 anos, responsável para menores e cupom de desconto."],
      ["3.jpg", "Ingresso com QR Code", "Pagou no Pix ou no cartão, recebe o ingresso na hora e o comprovante no WhatsApp."],
      ["4.jpg", "Painel da igreja", "Inscritos, valor arrecadado, ocupação, camisetas e check-in na chegada."]
    ],
    app: "demos/filhosnafe/index.html"
  }
};
window.demosDe = function (d) {
  var r = (d.demos || []).slice();
  if (!d.demoOff && /bar[aã]o/i.test(d.cliente || "") && r.indexOf("barao") < 0) r.push("barao");
  Object.keys(window.DEMOS).forEach(function (k) {
    var D = window.DEMOS[k];
    if (D.match && !d.demoOff && D.match.test(d.cliente || "") && r.indexOf(k) < 0) r.push(k);
  });
  return r;
};
