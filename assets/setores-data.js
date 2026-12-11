// Dados do mock clicável do CoreOS por setor. Empresas, pessoas e números são fictícios.
// Comex, contabilidade, advocacia, consultoria, marketing e recrutamento vêm das demos em
// os-core-demos/<setor>-demo (mock/). Transporte não tem demo: dados montados a partir da descrição.
window.SETORES = [
  {
    id: 'comex', nome: 'Comércio exterior', app: 'CoreOS · Comércio exterior',
    opNome: 'Processos',
    painel: {
      kpis: [
        { l: 'Processos em andamento', v: '24', s: 'Camila, Thiago, Larissa e Bianca', tone: '' },
        { l: 'Cargas em risco de armazenagem', v: '2', s: 'R$ 2.300 por dia se o free time passar', tone: 'alert' },
        { l: 'Custos não repassados', v: 'R$ 11,8 mil', s: 'Frete revisado sem aprovação do cliente', tone: 'warn' },
        { l: 'Previsão de honorários do mês', v: 'R$ 67.300', s: 'Processos com fechamento previsto', tone: 'ok' }
      ],
      alerta: {
        titulo: 'IMP-0412: free time no BTP acaba em 11/12',
        detalhe: 'Tecelagem Brisa Norte. O certificado de origem não chegou e o peso do CE Mercante diverge do packing list. Sem os dois, a DI não registra. Se passar, são R$ 1.380 por dia.'
      },
      lista: {
        titulo: 'Outros alertas',
        itens: [
          { t: 'IMP-0398 em canal amarelo', m: 'Nortepeças, exigência sem resposta', tone: 'alert' },
          { t: 'Frete revisado', m: 'Casa Lumière, USD 2.850 para 3.420', tone: 'warn' },
          { t: 'NCM alterada exige LI', m: 'Vetra, anuência da ANVISA não pedida', tone: 'alert' },
          { t: 'Numerário abaixo do custo', m: 'Agrotec Sul, 14 adições contra 11', tone: 'warn' }
        ]
      }
    },
    comercial: {
      colunas: [
        { nome: 'Lead', cards: [
          { t: 'Agromáquinas Paraná', v: 'R$ 16.200', m: 'entrou há 1 dia' },
          { t: 'Cosmética Flor de Lis', v: 'R$ 8.900', m: 'parado há 12 dias' }
        ] },
        { nome: 'Estudo de custo', cards: [
          { t: 'Químicos Paulista', v: 'R$ 18.000', m: '6 dias na etapa' },
          { t: 'Lumina Decor', v: 'R$ 9.600', m: '4 dias na etapa' },
          { t: 'Cervejaria Lúpulo Norte', v: 'R$ 6.800', m: '3 dias na etapa' }
        ] },
        { nome: 'Proposta', cards: [
          { t: 'Solaris Bike', v: 'R$ 28.000', m: 'parado há 14 dias' },
          { t: 'Pneus Rodovia Importadora', v: 'R$ 22.400', m: 'enviada há 5 dias' },
          { t: 'Brinquedos Arco-Íris', v: 'R$ 11.300', m: 'enviada há 2 dias' }
        ] },
        { nome: 'Negociação', cards: [
          { t: 'Ferragens Atlas', v: 'R$ 14.800', m: 'pediu desconto acima de 6 por mês' },
          { t: 'Mobília Nórdica', v: 'R$ 13.600', m: 'parado há 12 dias' },
          { t: 'Têxtil Vale Verde', v: 'R$ 12.900', m: '7 dias na etapa' }
        ] }
      ]
    },
    financeiro: {
      kpis: [
        { l: 'A receber no mês', v: 'R$ 187 mil' },
        { l: 'A pagar', v: 'R$ 274 mil' },
        { l: 'Saldo previsto', v: 'R$ 464 mil' }
      ],
      linhas: [
        { t: 'Numerário IMP-0417 · Casa Lumière', d: '07/12', v: 'R$ 61.300', st: 'pago' },
        { t: 'Honorários · Nortepeças', d: '05/12', v: 'R$ 10.200', st: 'atrasado' },
        { t: 'Numerário da próxima DI · Agrotec Sul', d: '10/12', v: 'R$ 58.400', st: 'aberto' },
        { t: 'Armazenagem extra IMP-0412 · Brisa Norte', d: '14/12', v: 'R$ 16.560', st: 'aberto' },
        { t: 'Taxa de implantação · Eletro Sul', d: '15/12', v: 'R$ 9.500', st: 'aberto' }
      ]
    },
    operacao: {
      titulo: 'Processos em andamento',
      colunas: ['Processo', 'Cliente', 'Etapa', 'Status'],
      linhas: [
        ['IMP-0412', 'Tecelagem Brisa Norte', 'Conferência', { txt: 'Free time em 2 dias', tone: 'alert' }],
        ['IMP-0398', 'Nortepeças', 'Canal amarelo', { txt: 'Exigência aberta', tone: 'alert' }],
        ['IMP-0421', 'Vetra Equip. Médicos', 'Instrução', { txt: 'LI não pedida', tone: 'alert' }],
        ['IMP-0405', 'Casa Lumière', 'Instrução', { txt: 'Custo não repassado', tone: 'warn' }],
        ['IMP-0388', 'Solarys Energia', 'Desembaraço', { txt: 'Em dia', tone: 'ok' }],
        ['EXP-0072', 'Alvorada Cafés', 'Registro', { txt: 'Em dia', tone: 'ok' }]
      ]
    },
    assistente: {
      pergunta: 'O que falta para liberar a IMP-0412?',
      resposta: [
        'Dois documentos travam a DI: o certificado de origem, que o exportador ainda não enviou, e o CE Mercante com peso divergente do packing list.',
        'O free time no BTP acaba em 11/12. Se passar, são R$ 1.380 por dia.'
      ],
      tarefa: { titulo: 'Tarefa: cobrar o certificado de origem do exportador', quem: 'Camila' }
    }
  },
  {
    id: 'transporte', nome: 'Transporte', app: 'CoreOS · Transporte',
    opNome: 'Frota',
    painel: {
      kpis: [
        { l: 'Cotações em aberto', v: '14', s: '5 sem retorno há mais de 3 dias', tone: 'warn' },
        { l: 'Viagens na semana', v: '23', s: '6 caminhões rodando hoje', tone: '' },
        { l: 'Margem média do frete', v: '18,4%', s: 'Meta de 22%', tone: 'warn' },
        { l: 'Documentos vencendo', v: '3', s: 'Nos próximos 15 dias', tone: 'alert' }
      ],
      alerta: {
        titulo: 'Licença sanitária do IXA-4B21 vence em 13/12',
        detalhe: 'O baú frigorífico está escalado para a viagem de 14/12 a Cuiabá. Sem a licença renovada, a carga não embarca no cliente.'
      },
      lista: {
        titulo: 'Outros avisos',
        itens: [
          { t: 'Cotação parada há 5 dias', m: 'Frigorífico Serra Azul, R$ 9.800', tone: 'warn' },
          { t: 'CNH do Ademir vence 18/12', m: 'Escalado para 3 viagens até lá', tone: 'alert' },
          { t: 'Rota Mato Grosso a 11%', m: 'Diesel subiu 6% no mês', tone: 'warn' },
          { t: 'Revisão do IXB-7C34', m: 'Faltam 800 km, agendar antes de sexta', tone: 'warn' }
        ]
      }
    },
    comercial: {
      colunas: [
        { nome: 'Cotação recebida', cards: [
          { t: 'Laticínios Bela Serra', v: 'R$ 6.400', m: 'SP a Goiânia, pelo WhatsApp' },
          { t: 'Frutas do Vale Comércio', v: 'R$ 4.200', m: 'pelo site, há 2 horas' }
        ] },
        { nome: 'Cotação enviada', cards: [
          { t: 'Frigorífico Serra Azul', v: 'R$ 9.800', m: 'parado há 5 dias, lembrete hoje' },
          { t: 'Pescados Costa Norte', v: 'R$ 7.600', m: 'enviada ontem' },
          { t: 'Sorvetes Polar', v: 'R$ 3.900', m: 'parado há 4 dias' }
        ] },
        { nome: 'Negociação', cards: [
          { t: 'Carnes Pampa Sul', v: 'R$ 18.500', m: 'contrato mensal, 8 viagens' },
          { t: 'Hortifrúti Cinturão Verde', v: 'R$ 5.300', m: 'pediu prazo de 30 dias' }
        ] },
        { nome: 'Fechado', cards: [
          { t: 'Laticínios Vale Manso', v: 'R$ 12.400', m: 'primeira viagem em 11/12' },
          { t: 'Distribuidora Fria Sul', v: 'R$ 8.700', m: 'fechado ontem' }
        ] }
      ]
    },
    financeiro: {
      kpis: [
        { l: 'A receber no mês', v: 'R$ 486 mil' },
        { l: 'A pagar', v: 'R$ 391 mil' },
        { l: 'Saldo previsto', v: 'R$ 212 mil' }
      ],
      linhas: [
        { t: 'Frete Cuiabá · Carnes Pampa Sul', d: '05/12', v: 'R$ 18.500', st: 'atrasado' },
        { t: 'Pedágios de novembro', d: '08/12', v: 'R$ 9.640', st: 'pago' },
        { t: 'Diesel · Posto Rodovia 40', d: '10/12', v: 'R$ 42.800', st: 'aberto' },
        { t: 'Seguro da frota, parcela 9 de 12', d: '12/12', v: 'R$ 7.300', st: 'aberto' },
        { t: 'Frete Goiânia · Laticínios Vale Manso', d: '15/12', v: 'R$ 12.400', st: 'aberto' }
      ]
    },
    operacao: {
      titulo: 'Frota e documentos',
      colunas: ['Veículo', 'Tipo', 'Próximo vencimento', 'Status'],
      linhas: [
        ['IXA-4B21', 'Baú frigorífico', 'Licença sanitária 13/12', { txt: 'Vence em 4 dias', tone: 'alert' }],
        ['IXD-1F62', 'Truck refrigerado', 'CNH do motorista 18/12', { txt: 'Vence em 9 dias', tone: 'alert' }],
        ['IXB-7C34', 'Cavalo mecânico', 'Revisão em 800 km', { txt: 'Agendar', tone: 'warn' }],
        ['QHT-2E58', 'Truck refrigerado', 'Seguro 28/12', { txt: 'Renovação em cotação', tone: 'warn' }],
        ['RKP-9A17', 'Cavalo mecânico', 'Tacógrafo 03/02', { txt: 'Em dia', tone: 'ok' }],
        ['IXC-5D40', 'Semirreboque frigo', 'Manutenção 20/01', { txt: 'Em dia', tone: 'ok' }]
      ]
    },
    assistente: {
      pergunta: 'Quanto rendeu a rota de Mato Grosso este mês?',
      resposta: [
        'Foram 9 viagens a Cuiabá e Rondonópolis: R$ 148.600 de frete e R$ 16.300 de lucro depois de diesel, pedágio e manutenção. Margem de 11%.',
        'Dois fretes da Carnes Pampa Sul saíram com a tabela antiga.'
      ],
      tarefa: { titulo: 'Tarefa: reajustar a tabela da rota Mato Grosso', quem: 'Comercial' }
    }
  },
  {
    id: 'contabilidade', nome: 'Contabilidade', app: 'CoreOS · Contabilidade',
    opNome: 'Trabalhos',
    painel: {
      kpis: [
        { l: 'Trabalhos em andamento', v: '21', s: 'Auditorias, tributário e mensais', tone: '' },
        { l: 'Horas não cobradas', v: '120h', s: 'Projeção da auditoria da Távola', tone: 'alert' },
        { l: 'Clientes com honorário defasado', v: '3', s: 'Brenner, Vivace e Mirante', tone: 'warn' },
        { l: 'Pedidos fora do contrato', v: '2', s: 'Pedra Lisa e Quadrante', tone: 'warn' }
      ],
      alerta: {
        titulo: 'Auditoria da Távola vai fechar em 300h',
        detalhe: 'Orçadas 180h, já são 210h com 70% feito. O inventário de Sorocaba e Jundiaí ficou fora do contrato, que previa só Campinas: cabe um aditivo de 56h agora.'
      },
      lista: {
        titulo: 'Outros avisos',
        itens: [
          { t: 'Brenner abaixo da margem', m: '71h por mês contra 52h orçadas', tone: 'warn' },
          { t: 'Pedido fora do contrato', m: 'Pedra Lisa, relatório de obras', tone: 'warn' },
          { t: 'Lei do Bem na Quadrante', m: 'Propor como trabalho separado', tone: 'warn' },
          { t: 'Granja Boa Vista', m: 'Fechamento em 7 dias, faltam as notas', tone: 'alert' }
        ]
      }
    },
    comercial: {
      colunas: [
        { nome: 'Lead', cards: [
          { t: 'Têxtil Paineiras', v: 'R$ 72.000', m: 'entrou há 1 dia' },
          { t: 'Laticínios Serra Verde', v: 'R$ 36.000', m: '2 dias na etapa' }
        ] },
        { nome: 'Reunião', cards: [
          { t: 'Transportes Cometa Sul', v: 'R$ 18.000', m: '8 dias na etapa' },
          { t: 'Odonto Sorriso Pleno', v: 'R$ 4.800', m: 'parado há 15 dias' }
        ] },
        { nome: 'Proposta', cards: [
          { t: 'Agro Cerrado Grãos', v: 'R$ 84.000', m: 'enviada há 7 dias' },
          { t: 'Óticas Visão Clara', v: 'R$ 22.000', m: 'parado há 11 dias' },
          { t: 'Mecânica Pesada Gaúcha', v: 'R$ 16.200', m: 'enviada há 2 dias' }
        ] },
        { nome: 'Negociação', cards: [
          { t: 'Grupo Nobre Alimentos', v: 'R$ 148.000', m: '4 dias na etapa' },
          { t: 'Rede Farmavida', v: 'R$ 64.000', m: 'parado há 13 dias' },
          { t: 'Fortec Embalagens', v: 'R$ 11.800', m: '6 dias na etapa' }
        ] }
      ]
    },
    financeiro: {
      kpis: [
        { l: 'A receber no mês', v: 'R$ 243 mil' },
        { l: 'A pagar', v: 'R$ 302 mil' },
        { l: 'Saldo previsto', v: 'R$ 298 mil' }
      ],
      linhas: [
        { t: 'Revisão limitada · Metalfix', d: '30/11', v: 'R$ 24.000', st: 'pago' },
        { t: 'Honorário mensal · Brenner', d: '03/12', v: 'R$ 18.400', st: 'pago' },
        { t: 'Honorário mensal · Casa Mirante', d: '06/12', v: 'R$ 9.800', st: 'atrasado' },
        { t: 'Due diligence, parcela final · Rodaserra', d: '12/12', v: 'R$ 46.000', st: 'aberto' },
        { t: 'Honorário mensal · Clínicas Vivace', d: '14/12', v: 'R$ 14.200', st: 'aberto' }
      ]
    },
    operacao: {
      titulo: 'Trabalhos',
      colunas: ['Cliente', 'Trabalho', 'Horas', 'Status'],
      linhas: [
        ['Távola', 'Auditoria 2025', '210 de 180h', { txt: 'Acima do orçado', tone: 'alert' }],
        ['Rodaserra', 'Due diligence', '118 de 120h', { txt: 'Aguarda cliente', tone: 'warn' }],
        ['Brenner', 'Contábil mensal', '71 de 52h', { txt: 'Honorário defasado', tone: 'warn' }],
        ['Vivace', 'Contábil mensal', '56 de 40h', { txt: 'Honorário defasado', tone: 'warn' }],
        ['Metalfix', 'Revisão semestral', '118 de 150h', { txt: 'Em revisão', tone: 'ok' }],
        ['Santa Edwiges', 'Auditoria da safra', '88 de 200h', { txt: 'No orçamento', tone: 'ok' }]
      ]
    },
    assistente: {
      pergunta: 'Por que a auditoria da Távola estourou?',
      resposta: [
        'O cliente pediu inventário em Sorocaba e Jundiaí, e o contrato prevê só Campinas: são 56h. O razão chegou refeito e a conciliação bancária foi de 12h para 46h.',
        'Projeção: 300h contra 180h orçadas.'
      ],
      tarefa: { titulo: 'Tarefa: propor aditivo de 56h à Távola', quem: 'Renato' }
    }
  },
  {
    id: 'advocacia', nome: 'Advocacia', app: 'CoreOS · Advocacia',
    opNome: 'Processos',
    painel: {
      kpis: [
        { l: 'Prazos em 5 dias úteis', v: '12', s: '3 audiências e 1 perícia', tone: 'warn' },
        { l: 'Horas acima do contrato', v: '93h', s: 'Rota Sul, no trimestre', tone: 'alert' },
        { l: 'Valor real da hora', v: 'R$ 254', s: 'Contratada a R$ 450', tone: 'warn' },
        { l: 'Inadimplência', v: 'R$ 20.460', s: 'Costa Dourada e Bordados Vale', tone: 'alert' }
      ],
      alerta: {
        titulo: 'Rota Sul consome 71h por mês e paga 40h',
        detalhe: 'O mensal de R$ 18.000 cobre até 6 processos ativos e hoje são 12. O excedente de 31h por mês, a R$ 420 a hora pela cláusula 4.2, nunca foi cobrado.'
      },
      lista: {
        titulo: 'Prazos e avisos',
        itens: [
          { t: 'Contrarrazões à apelação', m: 'Agroleste, 11/12, minuta não iniciada', tone: 'alert' },
          { t: 'Audiência de instrução', m: 'Rota Sul, 10/12 às 09:30', tone: 'warn' },
          { t: 'Contestação no PJe', m: 'Costa Dourada, faltam cartões de ponto', tone: 'alert' },
          { t: 'Manifestação sobre laudo', m: 'Alvorada, prazo em 14/12', tone: 'warn' }
        ]
      }
    },
    comercial: {
      colunas: [
        { nome: 'Contato', cards: [
          { t: 'Logística Vale do Itajaí', v: 'R$ 12.000', m: 'entrou ontem' },
          { t: 'Construtora Pedra Branca', v: 'R$ 18.000', m: '3 dias na etapa' },
          { t: 'Academias FitSul', v: 'R$ 8.500', m: '6 dias na etapa' }
        ] },
        { nome: 'Reunião', cards: [
          { t: 'Laticínios Planalto', v: 'R$ 43.200', m: '8 dias na etapa' },
          { t: 'Malharia Rio Bonito', v: 'R$ 26.000', m: 'parado há 15 dias' }
        ] },
        { nome: 'Proposta de honorários', cards: [
          { t: 'Cerealista Oeste', v: 'R$ 145.000', m: 'enviada há 3 dias' },
          { t: 'Payflow Tecnologia', v: 'R$ 31.200', m: '5 dias na etapa' },
          { t: 'Grupo Médico Vida Plena', v: 'R$ 11.000', m: '6 dias na etapa' }
        ] },
        { nome: 'Contrato assinado', cards: [
          { t: 'Distrib. Litoral Norte', v: 'R$ 84.000', m: 'assinado há 10 dias' },
          { t: 'Móveis Serra Alta', v: 'R$ 13.500', m: 'assinado há 4 dias' }
        ] }
      ]
    },
    financeiro: {
      kpis: [
        { l: 'A receber no mês', v: 'R$ 176 mil' },
        { l: 'A pagar', v: 'R$ 131 mil' },
        { l: 'Saldo previsto', v: 'R$ 290 mil' }
      ],
      linhas: [
        { t: 'Partido mensal · Costa Dourada', d: '10/11', v: 'R$ 7.500', st: 'atrasado' },
        { t: 'Fatura de horas · Bordados Vale', d: '27/11', v: 'R$ 5.460', st: 'atrasado' },
        { t: 'Partido mensal · Campo Real', d: '05/12', v: 'R$ 15.000', st: 'pago' },
        { t: 'Partido mensal · Rota Sul', d: '10/12', v: 'R$ 18.000', st: 'aberto' },
        { t: 'Partido mensal · Supermercados Alvorada', d: '10/12', v: 'R$ 12.500', st: 'aberto' }
      ]
    },
    operacao: {
      titulo: 'Prazos da semana',
      colunas: ['Prazo', 'Cliente', 'Data', 'Status'],
      linhas: [
        ['Audiência de instrução', 'Rota Sul', '10/12', { txt: 'Em revisão', tone: 'warn' }],
        ['Contrarrazões', 'Agroleste', '11/12', { txt: 'Sem minuta', tone: 'alert' }],
        ['Contestação', 'Rota Sul', '12/12', { txt: 'Em revisão', tone: 'warn' }],
        ['Réplica à contestação', 'Vitta', '12/12', { txt: 'Em revisão', tone: 'warn' }],
        ['Especificação de provas', 'Santa Rita', '13/12', { txt: 'Em elaboração', tone: 'ok' }],
        ['Contestação no PJe', 'Costa Dourada', '14/12', { txt: 'Falta documento', tone: 'alert' }]
      ]
    },
    assistente: {
      pergunta: 'Por que a Rota Sul está dando prejuízo?',
      resposta: [
        'Foi de 5 para 12 processos desde agosto e passou a pedir 41 revisões de rescisão por mês pelo WhatsApp. São 71h por mês contra 40h cobertas.',
        'Pela cláusula 4.2, cabem R$ 13.020 de excedente por mês. Nenhum foi cobrado.'
      ],
      tarefa: { titulo: 'Tarefa: propor novo mensal à Rota Sul', quem: 'Helena' }
    }
  },
  {
    id: 'consultoria', nome: 'Consultoria', app: 'CoreOS · Consultoria',
    opNome: 'Projetos',
    painel: {
      kpis: [
        { l: 'Projetos em andamento', v: '11', s: '3 terminam nos próximos 30 dias', tone: '' },
        { l: 'Combinados sem responsável', v: '3', s: 'Pedidos de cliente sem tarefa', tone: 'alert' },
        { l: 'Horas acima do orçado', v: '91h', s: 'Ponte Alta, projeção ao fim', tone: 'warn' },
        { l: 'Renovação em jogo', v: 'R$ 252 mil', s: '3 projetos sem continuidade', tone: 'warn' }
      ],
      alerta: {
        titulo: '3 combinados da Ponte Alta sem responsável',
        detalhe: 'Na reunião de segunda, a Renata pediu o comparativo de lead time dos 3 CDs. É o que ela leva ao comitê para aprovar a fase 2, de R$ 186 mil.'
      },
      lista: {
        titulo: 'Outros avisos',
        itens: [
          { t: 'Alçada acima de R$ 50 mil', m: 'Ponte Alta, sugestão: Camila até 10/12', tone: 'warn' },
          { t: 'Treinar compradores', m: 'Ponte Alta, CD de Ponta Grossa', tone: 'warn' },
          { t: 'Campo Firme acaba 21/12', m: 'Sem proposta de continuidade', tone: 'alert' },
          { t: 'Guaporé acaba 18/12', m: 'Compliance, renovação de R$ 84 mil', tone: 'warn' }
        ]
      }
    },
    comercial: {
      colunas: [
        { nome: 'Contato', cards: [
          { t: 'Supermercados Vila Nova', v: 'R$ 60.000', m: '4 dias na etapa' },
          { t: 'Frigorífico Vale Bonito', v: 'R$ 48.000', m: '2 dias na etapa' }
        ] },
        { nome: 'Diagnóstico', cards: [
          { t: 'Distribuidora Ponte Alta', v: 'R$ 186.000', m: 'fase 2, depende do comitê' },
          { t: 'Transportes Serra Nevada', v: 'R$ 96.000', m: '5 dias na etapa' },
          { t: 'Escola Técnica Futura', v: 'R$ 52.000', m: '8 dias na etapa' }
        ] },
        { nome: 'Proposta', cards: [
          { t: 'Usina Solar Campos Gerais', v: 'R$ 132.000', m: 'enviada há 6 dias' },
          { t: 'Vinícola Casa Bertolini', v: 'R$ 88.000', m: '9 dias na etapa' },
          { t: 'Nortefarma Distribuidora', v: 'R$ 79.000', m: 'parado há 13 dias' }
        ] },
        { nome: 'Contrato', cards: [
          { t: 'Móveis Lunardi', v: 'R$ 82.000', m: 'assinado há 4 dias' },
          { t: 'Laboratório Analítica Sul', v: 'R$ 54.000', m: '11 dias na etapa' }
        ] }
      ]
    },
    financeiro: {
      kpis: [
        { l: 'A receber no mês', v: 'R$ 225 mil' },
        { l: 'A pagar', v: 'R$ 197 mil' },
        { l: 'Saldo previsto', v: 'R$ 263 mil' }
      ],
      linhas: [
        { t: 'Parcela 4 de 6 · Ponte Alta', d: '27/11', v: 'R$ 24.600', st: 'pago' },
        { t: 'Parcela 3 de 4 · Hotéis Maré Alta', d: '05/12', v: 'R$ 16.000', st: 'atrasado' },
        { t: 'Parcela 5 de 6 · Metalúrgica Fornari', d: '07/12', v: 'R$ 12.000', st: 'pago' },
        { t: 'Parcela 3 de 4 · Expresso Guaporé', d: '12/12', v: 'R$ 21.000', st: 'aberto' },
        { t: 'Marco 3 · Cerâmica Três Pinheiros', d: '14/12', v: 'R$ 29.500', st: 'aberto' }
      ]
    },
    operacao: {
      titulo: 'Projetos',
      colunas: ['Cliente', 'Projeto', 'Horas', 'Status'],
      linhas: [
        ['Ponte Alta', 'Compras e estoque', '512 de 640h', { txt: 'Acima do orçado', tone: 'warn' }],
        ['Vitalis', 'Adequação à LGPD', '241 de 380h', { txt: 'No orçamento', tone: 'ok' }],
        ['Três Pinheiros', 'Licenciamento ambiental', '298 de 460h', { txt: 'No orçamento', tone: 'ok' }],
        ['Campo Firme', 'Planejamento 2027-29', '338 de 360h', { txt: 'Sem continuidade', tone: 'alert' }],
        ['Guaporé', 'Programa de compliance', '309 de 320h', { txt: 'Sem continuidade', tone: 'alert' }],
        ['Fornari', 'ISO 9001', '291 de 300h', { txt: 'No limite', tone: 'warn' }]
      ]
    },
    assistente: {
      pergunta: 'O que ficou combinado na reunião com a Ponte Alta?',
      resposta: [
        'Quatro pedidos, e só o indicador de ruptura tem dono. Sem responsável: alçada acima de R$ 50 mil, comparativo de lead time dos 3 CDs e treino em Ponta Grossa.',
        'O comparativo decide a fase 2, de R$ 186 mil.'
      ],
      tarefa: { titulo: 'Tarefa: enviar o comparativo de lead time', quem: 'Rafael' }
    }
  },
  {
    id: 'marketing', nome: 'Marketing', app: 'CoreOS · Marketing',
    opNome: 'Clientes',
    painel: {
      kpis: [
        { l: 'Clientes ativos', v: '14', s: 'R$ 264,5 mil de fee por mês', tone: '' },
        { l: 'Clientes esfriando', v: '3', s: 'Fee em risco: R$ 738 mil por ano', tone: 'alert' },
        { l: 'Horas além do contrato', v: '38h', s: 'R$ 6.840 a faturar neste mês', tone: 'warn' },
        { l: 'Entregas no prazo', v: '89%', s: 'Últimos 30 dias, todas as contas', tone: 'ok' }
      ],
      alerta: {
        titulo: 'Altivo Sistemas está esfriando',
        detalhe: 'Aprovou 4 de 11 peças em 30 dias e passou a responder em 4,5 dias. Fee de R$ 28.000 por mês e renovação em 48 dias.'
      },
      lista: {
        titulo: 'Contas que pedem atenção',
        itens: [
          { t: 'Ferrox Automação', m: 'Questionou o custo por lead duas vezes', tone: 'alert' },
          { t: 'Nuvem Clara RH', m: 'Avalia montar time interno em 2027', tone: 'alert' },
          { t: 'Agrotrace: 86h de 60h', m: 'Cabe aditivo de 25h por mês', tone: 'warn' },
          { t: 'Polifort: 52h de 40h', m: 'Aditivo de 10h ou pacote do catálogo', tone: 'warn' }
        ]
      }
    },
    comercial: {
      colunas: [
        { nome: 'Lead', cards: [
          { t: 'Helix Biotech', v: 'R$ 20.000', m: 'entrou há 1 dia' },
          { t: 'Synapse Analytics', v: 'R$ 18.000', m: '4 dias na etapa' },
          { t: 'Tectum Construtech', v: 'R$ 12.000', m: 'parado há 11 dias' }
        ] },
        { nome: 'Reunião feita', cards: [
          { t: 'Kairo Robotics', v: 'R$ 31.000', m: 'parado há 15 dias' },
          { t: 'Nexo Seguros Digitais', v: 'R$ 24.000', m: '3 dias na etapa' }
        ] },
        { nome: 'Proposta enviada', cards: [
          { t: 'Cargora Logística Digital', v: 'R$ 68.000', m: 'parado há 13 dias' },
          { t: 'Vexa Pagamentos', v: 'R$ 26.000', m: 'enviada há 4 dias' },
          { t: 'Prisma Dados', v: 'R$ 19.000', m: 'enviada há 2 dias' }
        ] },
        { nome: 'Negociação', cards: [
          { t: 'Vortex Cloud Security', v: 'R$ 34.000', m: '3 dias na etapa' },
          { t: 'Lumen Health Tech', v: 'R$ 22.000', m: '6 dias na etapa' },
          { t: 'Aurum Agrotech', v: 'R$ 14.500', m: 'parado há 12 dias' }
        ] }
      ]
    },
    financeiro: {
      kpis: [
        { l: 'A receber no mês', v: 'R$ 229 mil' },
        { l: 'A pagar', v: 'R$ 191 mil' },
        { l: 'Saldo previsto', v: 'R$ 289 mil' }
      ],
      linhas: [
        { t: 'Fee mensal · Heliora Energia', d: '01/12', v: 'R$ 24.000', st: 'pago' },
        { t: 'Fee mensal · Ferrox Automação', d: '03/12', v: 'R$ 19.500', st: 'atrasado' },
        { t: 'Fee mensal · Orbis Telemetria', d: '07/12', v: 'R$ 38.000', st: 'pago' },
        { t: 'Repasse Google Ads · Ferrox', d: '13/12', v: 'R$ 12.900', st: 'aberto' },
        { t: 'Fee mensal · Altivo Sistemas', d: '14/12', v: 'R$ 28.000', st: 'aberto' }
      ]
    },
    operacao: {
      titulo: 'Clientes',
      colunas: ['Cliente', 'Fee mensal', 'Horas no mês', 'Status'],
      linhas: [
        ['Altivo Sistemas', 'R$ 28.000', '74 de 80h', { txt: 'Esfriando', tone: 'alert' }],
        ['Ferrox Automação', 'R$ 19.500', '47 de 50h', { txt: 'Esfriando', tone: 'alert' }],
        ['Nuvem Clara RH', 'R$ 14.000', '41 de 45h', { txt: 'Esfriando', tone: 'alert' }],
        ['Agrotrace Tecnologia', 'R$ 16.000', '86 de 60h', { txt: 'Acima do contrato', tone: 'warn' }],
        ['Orbis Telemetria', 'R$ 38.000', '104 de 110h', { txt: 'Saudável', tone: 'ok' }],
        ['Datavale Cloud', 'R$ 32.000', '88 de 90h', { txt: 'Saudável', tone: 'ok' }]
      ]
    },
    assistente: {
      pergunta: 'Por que a Altivo está esfriando?',
      resposta: [
        'A Marina achou os últimos carrosséis fora do tom da marca e pediu para cair de 5 para 3 posts por semana. Aprovou 4 de 11 peças em 30 dias.',
        'O novo diretor comercial quer ver oportunidades no funil, não alcance.'
      ],
      tarefa: { titulo: 'Tarefa: reunião de alinhamento com a Marina', quem: 'Camila' }
    }
  },
  {
    id: 'recrutamento', nome: 'Recrutamento', app: 'CoreOS · Recrutamento',
    opNome: 'Vagas',
    painel: {
      kpis: [
        { l: 'Vagas abertas', v: '20', s: 'Por vaga e na mensalidade', tone: '' },
        { l: 'Vagas paradas', v: '2', s: 'Mais de 30 dias sem finalista', tone: 'alert' },
        { l: 'Finalistas antigos no banco', v: '5', s: 'Com perfil para as vagas paradas', tone: 'ok' },
        { l: 'Reposições na garantia', v: '2', s: 'R$ 34.000 de fee em jogo', tone: 'warn' }
      ],
      alerta: {
        titulo: 'Gerente financeiro da Arvoredo parado há 38 dias',
        detalhe: 'Ninguém na final e 2 reprovados por falta de vivência em indústria. São R$ 29.400 da contratação parados, e o banco tem 3 finalistas antigos com o perfil.'
      },
      lista: {
        titulo: 'Outros avisos',
        itens: [
          { t: 'Proposta em risco', m: 'Kessler, contraproposta de 18% a mais', tone: 'alert' },
          { t: 'Oferta concorrente', m: 'Pontual, Júlia responde até 11/12', tone: 'warn' },
          { t: 'Coord. de transportes', m: 'Rota Viva, 34 dias sem finalista', tone: 'alert' },
          { t: 'Vira parada amanhã', m: 'Vale do Sol, gerente de faturamento', tone: 'warn' }
        ]
      }
    },
    comercial: {
      colunas: [
        { nome: 'Contato', cards: [
          { t: 'Bambu Móveis Planejados', v: 'R$ 46.000', m: 'entrou há 1 dia' },
          { t: 'Usina Santa Cecília', v: 'R$ 40.000', m: '2 dias na etapa' },
          { t: 'Nutrifarma Manipulação', v: 'R$ 9.500', m: 'parado há 9 dias' }
        ] },
        { nome: 'Reunião', cards: [
          { t: 'Tecnoponto Automação', v: 'R$ 72.000', m: '5 dias na etapa' },
          { t: 'Escola Vértice Bilíngue', v: 'R$ 38.000', m: '3 dias na etapa' }
        ] },
        { nome: 'Proposta', cards: [
          { t: 'Transportadora Pinhal', v: 'R$ 54.000', m: 'enviada há 4 dias' },
          { t: 'Química Ardósia', v: 'R$ 48.000', m: '6 dias na etapa' },
          { t: 'Grupo Médico Santa Luzia', v: 'R$ 18.000', m: 'parado há 13 dias' }
        ] },
        { nome: 'Contrato', cards: [
          { t: 'Cervejaria Vale Alto', v: 'R$ 64.000', m: 'assinado há 3 dias' },
          { t: 'Odonto Plena Clínicas', v: 'R$ 14.000', m: '8 dias na etapa' }
        ] }
      ]
    },
    financeiro: {
      kpis: [
        { l: 'A receber no mês', v: 'R$ 73 mil' },
        { l: 'A pagar', v: 'R$ 248 mil' },
        { l: 'Saldo previsto', v: 'R$ 110 mil' }
      ],
      linhas: [
        { t: 'Parcela de abertura · Lume, head comercial', d: '27/11', v: 'R$ 15.600', st: 'pago' },
        { t: 'Mensalidade · Lojas Bem Morar', d: '06/12', v: 'R$ 22.000', st: 'pago' },
        { t: 'Parcela de contratação · Pontual', d: '07/12', v: 'R$ 25.200', st: 'atrasado' },
        { t: 'Mensalidade · Hospital Vale do Sol', d: '14/12', v: 'R$ 16.500', st: 'aberto' },
        { t: 'Parcela de contratação · Rota Viva', d: '15/12', v: 'R$ 9.800', st: 'aberto' }
      ]
    },
    operacao: {
      titulo: 'Vagas abertas',
      colunas: ['Vaga', 'Cliente', 'Dias aberta', 'Status'],
      linhas: [
        ['Gerente financeiro', 'Arvoredo', '38', { txt: 'Parada', tone: 'alert' }],
        ['Gerente industrial', 'Kessler', '41', { txt: 'Proposta em risco', tone: 'alert' }],
        ['Coord. de transportes', 'Rota Viva', '34', { txt: 'Parada', tone: 'alert' }],
        ['Ger. de faturamento', 'Vale do Sol', '29', { txt: 'Vira parada amanhã', tone: 'warn' }],
        ['Tech lead (pagamentos)', 'Pontual', '24', { txt: 'Na final', tone: 'ok' }],
        ['Head comercial', 'Lume', '15', { txt: 'Entrevistas', tone: 'ok' }]
      ]
    },
    assistente: {
      pergunta: 'Tem alguém no banco para a vaga da Arvoredo?',
      resposta: [
        'Tem 3 finalistas antigos. A melhor é Renata Kowalski, 92% de aderência: 9 anos em laticínios, custos industriais e Lucro Real. Na Kessler perdeu só pelo alemão, que a Arvoredo não pede.',
        'Mora em Campinas, onde fica a fábrica.'
      ],
      tarefa: { titulo: 'Tarefa: apresentar a Renata à Sílvia', quem: 'Camila' }
    }
  }
];
