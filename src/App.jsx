import { useMemo, useState } from "react";

const content = {
  pt: {
    nav: {
      executive: "Análise executiva",
      adaptation: "Plano de adaptação",
      overview: "Visão geral",
      legal: "Leitura da lei",
      matrix: "Impacto da lei nas frentes do projeto",
      gaps: "Temas de maior sensibilidade regulatória",
      todo: "To-do list",
      checklist: "Recomendações práticas"
    },
    sidebar: {
      eyebrow: "ECA Digital",
      title: ["Expedição", "Roblox"],
      description:
        "Leitura prática da Lei nº 15.211/2025 aplicada ao desenho atual do projeto.",
      footer: "Base: descrição funcional do projeto + Lei nº 15.211/2025."
    },
    lang: {
      pt: "PT",
      en: "EN"
    },
    hero: {
      eyebrow: "Compliance analysis Expedição Roblox",
      title: "Aderência do projeto a Lei nº 15.211/2025.",
      description:
        "Esta é uma leitura preliminar de aderência regulatória baseada na descrição funcional do projeto, e não uma auditoria de implementação. A Expedição Roblox opera como programa educacional, produto digital, experiência gamificada, camada social, operação presencial e sistema de dados sobre jovens. Por isso, a análise destaca onde a lei claramente incide e onde a implementação precisará ser demonstrada.",
      badges: [
        "Enquadramento legal: claro",
        "Leitura preliminar: aderência conceitual positiva",
        "Implementação: depende de evidência operacional",
        "Maior sensibilidade: interações + dados + governança"
      ]
    },
    metrics: [
      {
        label: "Escopo",
        value: "10 frentes regulatórias",
        text: "Landing, jornada, plugin, Roblox, jams, comunidade, eventos, responsáveis, acompanhamento e parceiros."
      },
      {
        label: "Maior exposição",
        value: "Interação social",
        text: "Canais comunitários, visibilidade de projetos, jams e qualquer contato entre jovens, adultos e terceiros."
      },
      {
        label: "Tese central",
        value: "A implementação precisa ser evidenciada",
        text: "Mesmo quando parte da experiência ocorre no Roblox, o projeto mantém deveres próprios sob a lei brasileira."
      }
    ],
    legalSection: {
      title: "Leitura prática da lei",
      description:
        "A leitura foi aprofundada para sair do genérico e explicitar a lógica normativa que mais pesa sobre o desenho atual do projeto."
    },
    practicalRead: [
      {
        title: "Escopo e critério de incidência",
        text: "Arts. 1º a 3º. A lei não depende de o produto ser exclusivamente infantil. Basta ser direcionado a adolescentes ou ter acesso provável por eles. Como a Expedição tem aquisição própria, jornada digital, plugin, experiências em Roblox e camada social, o projeto inteiro entra no radar regulatório."
      },
      {
        title: "Melhor interesse como padrão de desenho",
        text: "Arts. 3º a 8º. A obrigação não é só evitar dano extremo. O projeto precisa demonstrar proteção prioritária, privacidade elevada, segurança e desenho compatível com desenvolvimento progressivo. Isso atinge UX, progressão, notificações, visibilidade de entregas, canais sociais e analytics."
      },
      {
        title: "Idade, elegibilidade e experiência adequada",
        text: "Arts. 9º a 15. A lei transforma idade em mecanismo operacional. Aviso textual não resolve sozinho. O projeto precisa saber quando basta classificação etária, quando precisa restringir acesso e quando precisa separar fluxos entre jovem, responsável, educador e equipe."
      },
      {
        title: "Supervisão parental como camada obrigatória",
        text: "Arts. 16 a 18. Responsáveis não entram só como comunicação institucional. A lei exige informação sobre riscos, medidas de segurança e ferramentas ou fluxos que viabilizem supervisão. Para este projeto, isso precisa aparecer na landing, na jornada e nas frentes de interação e evento."
      },
      {
        title: "Jogos, interação e criação dentro do Roblox",
        text: "Arts. 20 e 21. Sempre que a experiência envolver jogo, criação autoral, troca entre usuários, visibilidade pública de projetos, texto, áudio, vídeo ou canais paralelos, a exigência regulatória sobe. A lei pede proteção contra contato prejudicial, moderação e limitação das interações por padrão."
      },
      {
        title: "Dados, denúncia e governança",
        text: "Arts. 7º, 13, 16, 22, 26 e 27 a 35. O projeto precisa justificar cada dado, limitar uso secundário, evitar perfilamento comercial proibido e ter governança de denúncia, retirada, recurso, evidência e escalonamento. Onde há conteúdo e interação, a governança vira parte do produto."
      }
    ],
    pillarSection: {
      title: "Seis pilares jurídicos",
      description:
        "A lei fica mais clara quando lida como um conjunto de pilares regulatórios e não como uma lista solta de artigos."
    },
    legalPillars: [
      {
        title: "Pilar 1. Escopo e responsabilidade própria",
        articles: "Arts. 1º, 3º, 14 e 15",
        text: "Mesmo usando Roblox como infraestrutura, a Expedição não terceiriza a obrigação legal. A camada própria de aquisição, o plugin, a operação pedagógica, os canais sociais e o sistema de acompanhamento fazem o projeto responder por controles próprios."
      },
      {
        title: "Pilar 2. Prevenção de risco desde a concepção",
        articles: "Arts. 6º, 7º e 8º",
        text: "A lei exige que o produto seja desenhado para reduzir exposição a violência, assédio, conteúdo inadequado, exploração comercial e uso compulsivo. Isso é relevante porque a jornada combina gamificação, criação prática e comunidade."
      },
      {
        title: "Pilar 3. Idade e supervisão como arquitetura",
        articles: "Arts. 9º a 18",
        text: "O projeto precisa distinguir operacionalmente quem é adolescente, quem é responsável, quem é educador e quem é equipe. Aferição de idade, elegibilidade, consentimento quando aplicável e supervisão parental não podem ficar implícitos."
      },
      {
        title: "Pilar 4. Regime reforçado para jogos e interação social",
        articles: "Arts. 20 e 21",
        text: "Como o projeto gira em torno de Roblox Studio, experiências, jams e visibilidade de projetos, ele entra na parte da lei mais sensível para jogos com interação. Isso exige revisão específica de chats, trocas, publicação de criações e contato entre usuários."
      },
      {
        title: "Pilar 5. Dados de jovens não podem virar ativo comercial solto",
        articles: "Arts. 13, 22 e 26",
        text: "Dados de idade, progresso, comportamento e engajamento não podem ser reaproveitados sem lastro para fins comerciais ou perfilamento publicitário proibido. Esse ponto recai com força sobre landing, CRM, plugin e dashboards."
      },
      {
        title: "Pilar 6. Sem denúncia e moderação, não há conforto regulatório",
        articles: "Arts. 27 a 35",
        text: "Quando existe conteúdo, comunidade, showcase, entrega ou interação, o projeto precisa de canal de denúncia, critério de remoção, trilha de recurso, escalonamento e documentação. Isso não é acessório operacional; é dever legal."
      }
    ],
    matrixSection: {
      title: "Impacto da lei nas frentes do projeto",
      description:
        "Aplicação preliminar da lei ao que o projeto contém hoje, sem inferir frentes além da descrição fornecida e sem tratar a leitura como auditoria operacional."
    },
    initiativeLabels: {
      obligations: "Incidências legais centrais",
      risks: "Sensibilidades regulatórias",
      actions: "Evidência ou encaminhamento recomendado"
    },
    initiatives: [
      {
        title: "Landing e inscrição",
        status: "Depende de evidência operacional",
        tone: "medium",
        summary:
          "Página institucional, inscrição, coleta básica de informações e direcionamento para os próximos passos.",
        obligations: [
          "Privacidade por padrão",
          "Coleta mínima de dados",
          "Informação clara para jovens e responsáveis",
          "Idade e elegibilidade adequadas"
        ],
        risks: [
          "Autodeclaração etária como único controle",
          "Coleta excessiva",
          "Falta de transparência sobre uso dos dados",
          "Segmentação comercial indevida"
        ],
        actions: [
          "Mapear dados coletados",
          "Definir fluxo de idade e responsável",
          "Publicar aviso de privacidade específico"
        ]
      },
      {
        title: "Jornada de aprendizagem",
        status: "Depende de evidência operacional",
        tone: "medium",
        summary:
          "Trilha progressiva, aprendizado por execução, progressão individual e evidência via entrega.",
        obligations: [
          "Desenho seguro e adequado à idade",
          "Proteção ao bem-estar",
          "Configurações mais protetivas"
        ],
        risks: [
          "Pressão excessiva de engajamento",
          "Exposição indevida de progresso",
          "Ausência de informação de segurança"
        ],
        actions: [
          "Revisar mecânicas de progressão",
          "Definir regras de exposição de entregas",
          "Inserir mensagens e suporte de segurança"
        ]
      },
      {
        title: "Plugin educacional",
        status: "Exige evidência operacional",
        tone: "high",
        summary:
          "Tecnologia própria que guia o aluno no Roblox Studio, estrutura atividades e organiza progresso.",
        obligations: [
          "Privacy by default",
          "Minimização de telemetria",
          "Design protetivo",
          "Clareza sobre progresso e dados"
        ],
        risks: [
          "Coleta além do necessário",
          "Tratamento de sinais comportamentais",
          "Pressão por permanência",
          "Falta de trilha documental"
        ],
        actions: [
          "Inventariar exatamente o que o plugin coleta",
          "Definir finalidades pedagógicas",
          "Revisar UX com foco em proteção"
        ]
      },
      {
        title: "Experiência dentro do Roblox",
        status: "Depende de evidência operacional",
        tone: "medium",
        summary:
          "Uso do Roblox Studio, criação de projetos, construção de mundos e experimentação prática.",
        obligations: [
          "Adequação etária",
          "Controles próprios além da plataforma",
          "Vedação a mecânicas proibidas"
        ],
        risks: [
          "Dependência excessiva dos controles nativos",
          "Interações inseguras",
          "Experiências inadequadas à faixa etária"
        ],
        actions: [
          "Auditar experiências usadas ou criadas",
          "Checar recursos sociais e econômicos",
          "Definir governança própria"
        ]
      },
      {
        title: "Game jams",
        status: "Exige evidência operacional",
        tone: "high",
        summary:
          "Desafios temáticos, criação em tempo limitado e entrega final com visibilidade de resultado.",
        obligations: [
          "Regras específicas de segurança",
          "Moderação de entregas",
          "Denúncia, retirada e recurso"
        ],
        risks: [
          "Exposição pública de conteúdo criado por jovens",
          "Interação intensa sem controle suficiente",
          "Assédio ou contato impróprio"
        ],
        actions: [
          "Criar regulamento dedicado",
          "Definir revisão humana e critérios de conteúdo",
          "Controlar exibição pública"
        ]
      },
      {
        title: "Comunidade e interação",
        status: "Maior sensibilidade regulatória",
        tone: "high",
        summary:
          "Grupos de participantes, trocas entre alunos, visibilidade de projetos e possíveis canais externos.",
        obligations: [
          "Prevenção de assédio e contato prejudicial",
          "Canal de denúncia",
          "Moderação e resposta a incidente",
          "Controles parentais quando aplicável"
        ],
        risks: [
          "Contato indevido entre menores e adultos",
          "Bullying, grooming e exposição",
          "Canais externos com baixa governança"
        ],
        actions: [
          "Definir quais canais são permitidos",
          "Estabelecer moderação ativa",
          "Implantar denúncia e escalonamento"
        ]
      },
      {
        title: "Eventos presenciais",
        status: "Depende de evidência operacional",
        tone: "medium",
        summary:
          "Passagem por cidades, encontros presenciais e participação de jovens e famílias.",
        obligations: [
          "Proteção integral do menor",
          "Informação a responsáveis",
          "Coerência entre presencial e digital"
        ],
        risks: [
          "Uso de imagem e voz",
          "Protocolos fracos de identificação",
          "Falta de interface com responsáveis"
        ],
        actions: [
          "Padronizar autorizações e protocolos",
          "Alinhar regras do evento com as digitais",
          "Definir fluxo de incidentes presenciais"
        ]
      },
      {
        title: "Responsáveis",
        status: "Entre validação e maior sensibilidade",
        tone: "medium",
        summary:
          "Participação em eventos, comunicação sobre o programa e acompanhamento da jornada.",
        obligations: [
          "Informação clara para responsáveis",
          "Ferramentas ou fluxos de supervisão",
          "Participação quando necessária"
        ],
        risks: [
          "Relação apenas informal com a família",
          "Ausência de pontos concretos de acompanhamento",
          "Falta de explicação sobre riscos digitais"
        ],
        actions: [
          "Desenhar jornada do responsável",
          "Criar comunicação objetiva sobre segurança",
          "Definir momentos de intervenção"
        ]
      },
      {
        title: "Sistema de acompanhamento",
        status: "Exige evidência operacional",
        tone: "high",
        summary:
          "Progresso, participação, entregas e métricas do programa dentro do plugin ou em sistemas externos.",
        obligations: [
          "Minimização e finalidade",
          "Controle sobre dados de idade e progresso",
          "Vedação a uso comercial indevido"
        ],
        risks: [
          "Coleta excessiva",
          "Dashboards com exposição indevida",
          "Uso secundário dos dados",
          "Perfilamento de adolescentes"
        ],
        actions: [
          "Fazer inventário de métricas",
          "Definir retenção e acesso",
          "Revisar analytics e finalidades"
        ]
      },
      {
        title: "Parceiros e camada institucional",
        status: "Depende de evidência operacional",
        tone: "medium",
        summary:
          "Patrocínio, narrativa pública, parceiros institucionais e comunicação sobre o programa.",
        obligations: [
          "Governança sobre uso de dados",
          "Regras contratuais de proteção",
          "Limites ao uso promocional de imagem e conteúdo"
        ],
        risks: [
          "Governança difusa entre parceiros",
          "Uso promocional inadequado de conteúdo de jovens",
          "Falta de obrigações contratuais claras"
        ],
        actions: [
          "Revisar contratos e papéis",
          "Definir regras para comunicação pública",
          "Alinhar tratamento de dados entre partes"
        ]
      }
    ],
    gapsSection: {
      title: "Temas de maior sensibilidade regulatória",
      description:
        "Os pontos abaixo não presumem não conformidade. Eles indicam temas em que a lei tende a exigir desenho de controle mais explícito e evidência operacional mais robusta."
    },
    gaps: [
      {
        title: "Interações sociais",
        tag: "Maior sensibilidade",
        tone: "high",
        text: "A camada de comunidade é a frente mais exposta. O risco cresce muito se houver WhatsApp, Discord, grupos abertos ou contato entre jovens e adultos sem moderação estruturada."
      },
      {
        title: "Plugin e métricas",
        tag: "Exige evidência",
        tone: "high",
        text: "Toda tecnologia própria que mede progresso, uso ou comportamento de jovens precisa de inventário, finalidade clara e proteção por padrão."
      },
      {
        title: "Idade e responsáveis",
        tag: "Exige evidência",
        tone: "high",
        text: "É preciso sair de uma lógica informal e definir como o projeto diferencia públicos e quando o responsável precisa participar, consentir ou acompanhar."
      }
    ],
    todoSection: {
      title: "To-do list operacional",
      description:
        "Ações curtas para distribuir no time com base no funcionamento atual do projeto. A ideia aqui é reduzir risco regulatório sem travar a operação nem criar fricção desnecessária."
    },
    todoGroups: [
      {
        title: "1. Cadastro e elegibilidade",
        owner: "Produto + Tech + Ops",
        when: "Prioridade imediata",
        why:
          "Porque a maior parte da incidência da lei começa na entrada do adolescente, na clareza da faixa etária e no vínculo mínimo com responsável.",
        items: [
          "Mapear exatamente quais campos são coletados no cadastro inicial.",
          "Separar os três caminhos do funil: trilha, jam e evento presencial.",
          "Trocar o bloco 'Você é' para uma lógica operacional: adolescente de 13 a 18, responsável ou educador.",
          "Quando o usuário marcar que tem entre 13 e 18 anos, abrir nome e contato do responsável.",
          "Inserir confirmação explícita de idade no cadastro e bloquear continuidade fora da faixa definida.",
          "Criar status de cadastro provisório até validação mínima do participante.",
          "Definir em quais jornadas a participação do adolescente só se torna válida após comunicação ao responsável."
        ]
      },
      {
        title: "2. Responsáveis e consentimento leve",
        owner: "Produto + Conteúdo + Ops",
        when: "Antes do próximo evento presencial",
        why:
          "Porque hoje existe comunicação com responsáveis, mas não há ainda um mecanismo explícito e padronizado de validação da participação.",
        items: [
          "Adicionar coleta de e-mail ou WhatsApp do responsável no cadastro de adolescentes.",
          "Enviar comunicação automática ao responsável explicando o que é a Expedição e o que o jovem fará no Roblox Studio.",
          "Criar uma confirmação simples do responsável para participação em trilhas e jams, sem transformar o fluxo em contrato longo.",
          "Manter para eventos presenciais a regra de participação acompanhada por responsável.",
          "Padronizar o texto que explica risco, objetivos pedagógicos e canais de contato.",
          "Inserir no cadastro o aviso de que o responsável poderá ser contatado para validar a participação."
        ]
      },
      {
        title: "3. Termos, avisos e política mínima",
        owner: "Ops + Jurídico terceirizado + Conteúdo",
        when: "Em até 2 semanas",
        why:
          "Porque o projeto já tem descrição operacional, mas ainda não transformou isso em aviso, termo e regra pública com valor de resguardo.",
        items: [
          "Publicar aviso de privacidade específico da Expedição Roblox.",
          "Criar termo curto de participação para trilhas, jams e eventos.",
          "Criar página simples de segurança e convivência do programa.",
          "Explicar no portal que a operação ocorre em ambiente de criação, não em espaço livre de jogo ou chat.",
          "Deixar visível onde falar com a equipe por WhatsApp, e-mail ou telefone."
        ]
      },
      {
        title: "4. Plugin, telemetria e evidências",
        owner: "Tech + Pedagógico",
        when: "Em paralelo",
        why:
          "Porque o plugin coleta identidade Roblox, passos, erro/acerto e badges, então a finalidade e a retenção desses dados precisam ficar claras.",
        items: [
          "Listar quais eventos o plugin registra hoje: identidade Roblox, passo concluído, progresso, erro/acerto, tipo de interação e badge.",
          "Eliminar qualquer coleta que não seja necessária para evidência pedagógica ou operação.",
          "Documentar a finalidade de cada dado do plugin em uma planilha interna.",
          "Inserir no plugin um atalho visível para ajuda ou contato com a equipe.",
          "Registrar internamente que badges e pontuação têm função de evidência, não de competição ou monetização.",
          "Definir prazo de retenção para histórico de passos, erros/acertos e badges."
        ]
      },
      {
        title: "5. Jams, publicação e revisão de conteúdo",
        owner: "Pedagógico + Ops + Tech",
        when: "Antes da próxima jam",
        why:
          "Porque a jam aumenta risco de publicação, visibilidade pública e interação, exigindo critérios explícitos antes do destaque.",
        items: [
          "Criar regulamento curto da jam com tema permitido e exemplos de conteúdo proibido.",
          "Prever revisão interna antes de destacar publicamente projetos criados por adolescentes.",
          "Criar checklist de conteúdo para evitar armas, sexualização, monetização inadequada ou mecânicas incompatíveis com a proposta.",
          "Definir como um projeto pode ser retirado do destaque e quem toma essa decisão.",
          "Informar ao participante, em linguagem simples, como contestar uma remoção ou pedir ajuda.",
          "Definir se a jam exigirá publicação no Roblox para todos os participantes ou apenas para selecionados."
        ]
      },
      {
        title: "6. Comunidade, Discord, contato e denúncia",
        owner: "Ops + Atendimento + Tech",
        when: "Alta atenção",
        why:
          "Porque a camada social e especialmente o Discord concentram o maior risco de contato impróprio, denúncia e moderação.",
        items: [
          "Decidir oficialmente se o Discord será apenas canal operacional da jam ou comunidade contínua.",
          "Se houver Discord, usar servidor oficial único e evitar grupos paralelos informais.",
          "Se houver comunidade, nomear moderador responsável e frequência mínima de monitoramento.",
          "Publicar regras de convivência logo na entrada do Discord.",
          "Evitar contato 1:1 entre organização adulta e adolescentes fora dos canais oficiais.",
          "Criar um canal claro de denúncia no portal e, se possível, também no plugin.",
          "Definir um fluxo interno simples para registrar denúncia, responder, escalar e encerrar caso.",
          "Treinar equipe de atendimento para reconhecer assédio, contato impróprio, exposição e pedidos de ajuda."
        ]
      },
      {
        title: "7. Eventos presenciais",
        owner: "Ops + Atendimento + Produção",
        when: "Antes do próximo evento",
        why:
          "Porque o presencial já exige responsável acompanhando e precisa refletir isso em protocolo, comunicação e resposta a incidente.",
        items: [
          "Padronizar a checagem de responsável acompanhando o jovem no local.",
          "Revisar autorização de imagem e uso de registros do evento.",
          "Preparar um script curto para equipe explicar o projeto e os canais de suporte às famílias.",
          "Garantir coerência entre o que é prometido no portal e o que acontece presencialmente.",
          "Definir quem aciona a equipe central em caso de incidente com menor durante o evento."
        ]
      },
      {
        title: "8. Governança e prova de execução",
        owner: "Liderança + Ops + Tech",
        when: "Em até 30 dias",
        why:
          "Porque sem owner, registro e evidência interna a adaptação fica dependente de prática informal e difícil de demonstrar.",
        items: [
          "Nomear um owner formal do tema dentro da Mastertech.",
          "Criar uma planilha central com dados coletados, termos publicados, responsáveis e canais ativos.",
          "Documentar quem decide sobre conteúdo, retirada, consentimento e incidentes.",
          "Guardar evidência das comunicações com responsáveis e das regras publicadas.",
          "Preparar uma versão enxuta de assessment de risco para usar internamente e com parceiros."
        ]
      }
    ],
    implementationSection: {
      title: "Decisões recomendadas de implementação",
      description:
        "Sugestões diretas para adaptar o fluxo sem aumentar demais a fricção. Não substituem revisão jurídica, mas ajudam a decidir o que mudar primeiro."
    },
    implementationCards: [
      {
        title: "Cadastro",
        points: [
          "Manter nome e e-mail, mas tornar o bloco de perfil mais preciso.",
          "Se o usuário for adolescente, pedir também contato do responsável.",
          "Mostrar aviso curto antes do envio explicando que o responsável poderá ser contatado.",
          "Evitar termo longo na primeira tela; usar aviso curto com link para política."
        ]
      },
      {
        title: "Plugin",
        points: [
          "Tratar identidade Roblox e histórico de passos como dado educacional monitorado.",
          "Documentar finalidade de erro/acerto e progresso como evidência de aprendizagem.",
          "Inserir botão simples de ajuda ou contato dentro da interface do plugin.",
          "Evitar qualquer expansão futura de telemetria sem justificar a finalidade."
        ]
      },
      {
        title: "Badges",
        points: [
          "Descrever badges como reconhecimento de conclusão e não como recompensa competitiva.",
          "Evitar linguagem de ranking, streak, escassez ou prêmio acumulável.",
          "Manter os badges restritos ao ambiente da experiência, sem valor econômico ou resgate."
        ]
      },
      {
        title: "Discord para jam",
        points: [
          "Usar o Discord mais como canal oficial de coordenação do que como comunidade aberta.",
          "Separar canal de anúncio, canal de suporte e canal de convivência.",
          "Tornar a moderação visível e o canal de denúncia fácil de achar.",
          "Evitar DM como prática de operação entre equipe e adolescente."
        ]
      }
    ],
    checklistSection: {
      title: "Checklist de validação",
      description:
        "Lista curta para verificar se as medidas mínimas de adaptação já foram implementadas."
    },
    checklist: [
      {
        title: "Dados",
        items: [
          {
            lead: "Mapeamento por frente",
            detail:
              "Levantar quais dados são coletados na landing, no plugin, nas jams, nos eventos e no sistema de acompanhamento."
          },
          {
            lead: "Finalidade documentada",
            detail:
              "Cada dado precisa ter uma finalidade pedagógica, operacional ou de segurança claramente registrada."
          },
          {
            lead: "Retenção e acesso",
            detail:
              "Definir por quanto tempo cada dado fica armazenado e quem pode acessar progresso, entregas, idade e histórico."
          },
          {
            lead: "Uso comercial vedado",
            detail:
              "Confirmar que dados de jovens não estão sendo reaproveitados para perfilamento comercial, mídia comportamental ou segmentação promocional proibida."
          }
        ]
      },
      {
        title: "Interação",
        items: [
          {
            lead: "Canais permitidos",
            detail:
              "Definir explicitamente em quais ambientes a comunidade pode existir: Roblox, Discord, WhatsApp, fórum próprio ou nenhum canal externo."
          },
          {
            lead: "Responsável por moderação",
            detail:
              "Identificar quem monitora cada canal, com qual frequência e qual poder de intervenção essa pessoa ou time tem."
          },
          {
            lead: "Denúncia acessível",
            detail:
              "Garantir que participantes e responsáveis saibam como denunciar assédio, contato indevido, exposição ou conteúdo inadequado."
          },
          {
            lead: "Retirada e escalonamento",
            detail:
              "Ter critério claro para remover conteúdo, suspender acesso, preservar evidências e escalar casos graves para instâncias internas ou autoridades."
          }
        ]
      },
      {
        title: "Responsáveis",
        items: [
          {
            lead: "Ponto de entrada do responsável",
            detail:
              "Definir em que momento o responsável é informado, convidado a acompanhar ou chamado a consentir quando isso for necessário."
          },
          {
            lead: "Escopo de acompanhamento",
            detail:
              "Estabelecer o que o responsável pode visualizar ou receber sobre progresso, participação, eventos, canais e medidas de segurança."
          },
          {
            lead: "Informação de risco",
            detail:
              "Explicar com linguagem simples quais são os riscos digitais do programa e quais controles o projeto e a família devem usar."
          },
          {
            lead: "Registro da participação",
            detail:
              "Definir como ficam registrados consentimentos, autorizações, ciência de regras e interações relevantes com a família."
          }
        ]
      },
      {
        title: "Plugin",
        items: [
          {
            lead: "Telemetria coletada",
            detail:
              "Mapear eventos, logs, progresso, tempo de uso e qualquer outro sinal capturado pelo plugin dentro do Roblox Studio."
          },
          {
            lead: "Visibilidade do progresso",
            detail:
              "Definir quem pode ver desempenho, entregas e histórico do participante: só o aluno, equipe, educador, responsável ou parceiros."
          },
          {
            lead: "Mecânicas de pressão",
            detail:
              "Revisar notificações, gatilhos de retorno, metas, recompensas e qualquer lógica que possa empurrar uso excessivo."
          },
          {
            lead: "Padrão protetivo",
            detail:
              "Confirmar que o plugin nasce com a configuração mais segura possível e só reduz proteção mediante decisão consciente e justificada."
          }
        ]
      },
      {
        title: "Game jams",
        items: [
          {
            lead: "Regulamento dedicado",
            detail:
              "Criar regras específicas de elegibilidade, segurança, conteúdo permitido, critérios de avaliação e conduta durante a jam."
          },
          {
            lead: "Revisão antes da exibição",
            detail:
              "Definir se projetos passam por revisão humana antes de serem destacados, compartilhados ou apresentados publicamente."
          },
          {
            lead: "Proteção de contato",
            detail:
              "Estabelecer como evitar assédio, aproximação indevida e exposição excessiva durante a colaboração e a apresentação de resultados."
          },
          {
            lead: "Recurso e contestação",
            detail:
              "Prever como o participante será informado se um conteúdo for removido e qual canal terá para questionar a decisão."
          }
        ]
      },
      {
        title: "Governança",
        items: [
          {
            lead: "Owner definido",
            detail:
              "Nomear quem responde pelo tema no dia a dia e quem decide em situações de incidente, dúvida regulatória ou conflito operacional."
          },
          {
            lead: "Assessment de risco",
            detail:
              "Produzir avaliação formal dos riscos à segurança, privacidade, saúde e desenvolvimento dos jovens em cada frente do projeto."
          },
          {
            lead: "RIPD ou equivalente",
            detail:
              "Documentar impactos de proteção de dados especialmente para os fluxos com idade, progresso, comportamento e métricas."
          },
          {
            lead: "Contrato com parceiros",
            detail:
              "Garantir que patrocinadores, operadores e parceiros institucionais tenham obrigações claras sobre dados, imagem, incidentes e comunicação."
          }
        ]
      }
    ],
    validationChecklist: [
      {
        title: "Cadastro e responsável",
        items: [
          "O formulário diferencia adolescente, responsável e educador.",
          "O cadastro do adolescente coleta contato do responsável.",
          "Existe aviso de que o responsável poderá ser contatado.",
          "A participação presencial exige responsável acompanhando."
        ]
      },
      {
        title: "Termos e transparência",
        items: [
          "Existe aviso de privacidade específico da Expedição Roblox.",
          "Existe termo curto de participação para trilhas, jams e eventos.",
          "Os canais de suporte estão visíveis no portal.",
          "Há explicação clara de que o ambiente é de criação e aprendizagem."
        ]
      },
      {
        title: "Plugin e dados",
        items: [
          "Os eventos coletados pelo plugin estão mapeados.",
          "Cada dado do plugin tem finalidade documentada.",
          "Há prazo de retenção definido para progresso e badges.",
          "O plugin oferece um caminho simples para ajuda ou contato."
        ]
      },
      {
        title: "Jams e publicação",
        items: [
          "A jam possui regulamento específico.",
          "Projetos passam por revisão antes de destaque público.",
          "Há critérios explícitos para remoção de conteúdo.",
          "O participante sabe como pedir ajuda ou contestar uma decisão."
        ]
      },
      {
        title: "Comunidade e Discord",
        items: [
          "Está claro se o Discord é coordenação ou comunidade.",
          "Existe servidor oficial único com regras visíveis.",
          "Há moderação nomeada e rotina de monitoramento.",
          "Existe canal de denúncia no servidor ou no portal."
        ]
      },
      {
        title: "Governança",
        items: [
          "Existe owner formal do tema dentro da Mastertech.",
          "Há planilha central com dados, termos, responsáveis e canais.",
          "Existe fluxo interno para incidente, retirada e escalonamento.",
          "Há assessment de risco enxuto ou documento equivalente."
        ]
      }
    ],
    appFooter:
      "App local em React + Vite. Para compartilhar, rode o servidor local ou publique o build estático em um host interno."
  },
  en: {
    nav: {
      executive: "Executive analysis",
      adaptation: "Adaptation plan",
      overview: "Overview",
      legal: "Legal reading",
      matrix: "Impact of the law across the project fronts",
      gaps: "Highest regulatory sensitivity themes",
      todo: "To-do list",
      checklist: "Practical recommendations"
    },
    sidebar: {
      eyebrow: "Digital Youth Law",
      title: ["Expedição", "Roblox"],
      description:
        "Practical reading of Brazilian Law No. 15.211/2025 applied to the current project design.",
      footer:
        "Source: functional project description + Brazilian Law No. 15.211/2025."
    },
    lang: {
      pt: "PT",
      en: "EN"
    },
    hero: {
      eyebrow: "Compliance analysis Expedição Roblox",
      title: "Project compliance with Law No. 15.211/2025.",
      description:
        "This is a preliminary regulatory alignment reading based on the project's functional description, not an implementation audit. Expedição Roblox operates simultaneously as an educational program, digital product, gamified experience, social layer, in-person operation, and youth data system. Because of that, the analysis highlights where the law clearly applies and where implementation will need to be evidenced.",
      badges: [
        "Legal scope: clear",
        "Preliminary reading: positive conceptual alignment",
        "Implementation: depends on operational evidence",
        "Highest sensitivity: interactions + data + governance"
      ]
    },
    metrics: [
      {
        label: "Scope",
        value: "10 regulatory fronts",
        text: "Landing, learning journey, plugin, Roblox, jams, community, events, guardians, tracking, and partners."
      },
      {
        label: "Highest exposure",
        value: "Social interaction",
        text: "Community channels, project visibility, jams, and any contact between youth, adults, and third parties."
      },
      {
        label: "Core thesis",
        value: "Implementation must be evidenced",
        text: "Even when part of the experience happens inside Roblox, the project still carries its own duties under Brazilian law."
      }
    ],
    legalSection: {
      title: "Practical reading of the law",
      description:
        "This section was deepened to move beyond generic statements and make the legal logic more explicit for the current project design."
    },
    practicalRead: [
      {
        title: "Scope and trigger for applicability",
        text: "Articles 1 to 3. The law does not require a product to be exclusively for children. It is enough for it to target adolescents or be likely to be accessed by them. Because Expedição has its own acquisition layer, digital journey, plugin, Roblox experiences, and social layer, the entire project enters the regulatory perimeter."
      },
      {
        title: "Best interests as a design standard",
        text: "Articles 3 to 8. The duty is not merely to avoid extreme harm. The project must be able to demonstrate priority protection, elevated privacy, safety, and design compatible with progressive development. This affects UX, progression, notifications, visibility of submissions, social channels, and analytics."
      },
      {
        title: "Age, eligibility, and age-appropriate experience",
        text: "Articles 9 to 15. The law turns age into an operational control. A textual warning alone is not enough. The project must know when age rating is sufficient, when access must be restricted, and when flows must be separated between youth, guardians, educators, and staff."
      },
      {
        title: "Parental supervision as a mandatory layer",
        text: "Articles 16 to 18. Guardians are not just a communication audience. The law requires information about risks, safety measures, and tools or flows that make supervision possible. For this project, that needs to appear in the landing, the learning journey, and the interaction and event fronts."
      },
      {
        title: "Games, interaction, and creation inside Roblox",
        text: "Articles 20 and 21. Whenever the experience includes gameplay, creative production, exchanges between users, public visibility of projects, text, audio, video, or parallel channels, the regulatory burden rises. The law calls for protection against harmful contact, moderation, and default limits on interaction."
      },
      {
        title: "Data, reporting, and governance",
        text: "Articles 7, 13, 16, 22, 26, and 27 to 35. The project must justify each data point, limit secondary use, avoid prohibited commercial profiling, and maintain governance for reporting, removal, appeals, evidence, and escalation. Where there is content and interaction, governance becomes part of the product."
      }
    ],
    pillarSection: {
      title: "Six legal pillars",
      description:
        "The law becomes easier to apply when read as a set of regulatory pillars rather than a loose list of articles."
    },
    legalPillars: [
      {
        title: "Pillar 1. Scope and direct accountability",
        articles: "Articles 1, 3, 14, and 15",
        text: "Even if Roblox is used as infrastructure, Expedição does not outsource legal responsibility. The acquisition layer, plugin, pedagogical operation, social channels, and tracking system all require controls owned by the project itself."
      },
      {
        title: "Pillar 2. Risk prevention by design",
        articles: "Articles 6, 7, and 8",
        text: "The law requires the product to be designed to reduce exposure to violence, harassment, inappropriate content, commercial exploitation, and compulsive use. This matters because the journey combines gamification, practical creation, and community."
      },
      {
        title: "Pillar 3. Age and supervision as architecture",
        articles: "Articles 9 to 18",
        text: "The project must operationally distinguish adolescents, guardians, educators, and staff. Age verification, eligibility, consent where applicable, and parental supervision cannot remain implicit."
      },
      {
        title: "Pillar 4. Reinforced regime for games and social interaction",
        articles: "Articles 20 and 21",
        text: "Because the project revolves around Roblox Studio, experiences, jams, and project visibility, it enters the most sensitive part of the law for games with interaction. That requires specific review of chats, exchanges, publishing of creations, and contact between users."
      },
      {
        title: "Pillar 5. Youth data cannot become a loose commercial asset",
        articles: "Articles 13, 22, and 26",
        text: "Age, progress, behavior, and engagement data cannot be repurposed without a valid basis for commercial use or prohibited advertising profiling. This falls heavily on the landing, CRM, plugin, and dashboards."
      },
      {
        title: "Pillar 6. Without reporting and moderation there is no regulatory comfort",
        articles: "Articles 27 to 35",
        text: "Whenever there is content, community, showcase, submission, or interaction, the project needs a reporting channel, removal criteria, appeal path, escalation, and documentation. This is not an operational extra; it is a legal duty."
      }
    ],
    matrixSection: {
      title: "Impact of the law across the project fronts",
      description:
        "Preliminary application of the law to what the project currently contains, without inferring fronts beyond the description provided and without treating this reading as an implementation audit."
    },
    initiativeLabels: {
      obligations: "Core legal incidences",
      risks: "Regulatory sensitivities",
      actions: "Recommended evidence or follow-up"
    },
    initiatives: [
      {
        title: "Landing and signup",
        status: "Depends on operational evidence",
        tone: "medium",
        summary:
          "Institutional page, participant signup, basic information collection, and routing to next steps.",
        obligations: [
          "Privacy by default",
          "Data minimization",
          "Clear information for youth and guardians",
          "Age and eligibility controls"
        ],
        risks: [
          "Self-declared age as the only control",
          "Excessive data collection",
          "Lack of transparency on data use",
          "Improper commercial targeting"
        ],
        actions: [
          "Map collected data",
          "Define age and guardian flow",
          "Publish a project-specific privacy notice"
        ]
      },
      {
        title: "Learning journey",
        status: "Depends on operational evidence",
        tone: "medium",
        summary:
          "Progressive track, execution-based learning, individual progression, and evidence through submissions.",
        obligations: [
          "Safe and age-appropriate design",
          "Well-being protection",
          "Protective defaults"
        ],
        risks: [
          "Excessive engagement pressure",
          "Undue exposure of progress",
          "Lack of safety guidance"
        ],
        actions: [
          "Review progression mechanics",
          "Define visibility rules for submissions",
          "Add safety messaging and support"
        ]
      },
      {
        title: "Educational plugin",
        status: "Requires operational evidence",
        tone: "high",
        summary:
          "Project-owned technology that guides students in Roblox Studio, structures activities, and organizes progress.",
        obligations: [
          "Privacy by default",
          "Telemetry minimization",
          "Protective product design",
          "Transparency on progress and data"
        ],
        risks: [
          "Collecting beyond what is necessary",
          "Processing behavioral signals",
          "Pressure for continued use",
          "Lack of documentation trail"
        ],
        actions: [
          "Inventory exactly what the plugin collects",
          "Define pedagogical purposes",
          "Review UX through a protection lens"
        ]
      },
      {
        title: "Experience inside Roblox",
        status: "Depends on operational evidence",
        tone: "medium",
        summary:
          "Use of Roblox Studio, project creation, world-building, and practical experimentation.",
        obligations: [
          "Age appropriateness",
          "Project-owned controls beyond the platform",
          "No prohibited game mechanics"
        ],
        risks: [
          "Overreliance on platform-native controls",
          "Unsafe interactions",
          "Experiences not suited to the intended age group"
        ],
        actions: [
          "Audit used or created experiences",
          "Review social and economic features",
          "Define project-owned governance"
        ]
      },
      {
        title: "Game jams",
        status: "Requires operational evidence",
        tone: "high",
        summary:
          "Theme-based challenges, time-limited creation, and final submission with visible outcomes.",
        obligations: [
          "Specific safety rules",
          "Moderation of submissions",
          "Reporting, removal, and appeals"
        ],
        risks: [
          "Public exposure of content created by youth",
          "Intense interaction without enough control",
          "Harassment or inappropriate contact"
        ],
        actions: [
          "Create dedicated rules",
          "Define human review and content criteria",
          "Control public exposure"
        ]
      },
      {
        title: "Community and interaction",
        status: "Highest regulatory sensitivity",
        tone: "high",
        summary:
          "Participant groups, exchanges between students, project visibility, and possible external channels.",
        obligations: [
          "Prevention of harassment and harmful contact",
          "Accessible reporting channel",
          "Moderation and incident response",
          "Parental control flows where applicable"
        ],
        risks: [
          "Inappropriate contact between minors and adults",
          "Bullying, grooming, and exposure",
          "External channels with weak governance"
        ],
        actions: [
          "Define which channels are allowed",
          "Set active moderation",
          "Implement reporting and escalation"
        ]
      },
      {
        title: "In-person events",
        status: "Depends on operational evidence",
        tone: "medium",
        summary:
          "Visits to cities, in-person meetings, and participation of youth and families.",
        obligations: [
          "Comprehensive protection of minors",
          "Clear information to guardians",
          "Consistency between offline and online rules"
        ],
        risks: [
          "Use of image and voice",
          "Weak identification protocols",
          "Poor interface with guardians"
        ],
        actions: [
          "Standardize permissions and protocols",
          "Align event rules with digital rules",
          "Define incident flows for in-person contexts"
        ]
      },
      {
        title: "Guardians",
        status: "Between validation and higher sensitivity",
        tone: "medium",
        summary:
          "Participation in events, communication about the program, and oversight of the learning journey.",
        obligations: [
          "Clear information for guardians",
          "Supervision tools or flows",
          "Participation when necessary"
        ],
        risks: [
          "Only informal relationship with families",
          "No concrete oversight touchpoints",
          "Insufficient explanation of digital risks"
        ],
        actions: [
          "Design the guardian journey",
          "Create clear safety communication",
          "Define moments for intervention"
        ]
      },
      {
        title: "Tracking system",
        status: "Requires operational evidence",
        tone: "high",
        summary:
          "Student progress, participation, submissions, and program metrics inside the plugin or external systems.",
        obligations: [
          "Minimization and purpose limitation",
          "Control over age and progress data",
          "No improper commercial reuse"
        ],
        risks: [
          "Excessive collection",
          "Dashboards exposing too much",
          "Secondary use of data",
          "Profiling of adolescents"
        ],
        actions: [
          "Inventory metrics",
          "Define retention and access",
          "Review analytics and purposes"
        ]
      },
      {
        title: "Partners and institutional layer",
        status: "Depends on operational evidence",
        tone: "medium",
        summary:
          "Sponsorship, public narrative, institutional partners, and communication around the program.",
        obligations: [
          "Governance over data use",
          "Protective contractual rules",
          "Limits on promotional use of image and content"
        ],
        risks: [
          "Diffuse governance across partners",
          "Improper promotional use of youth-created content",
          "Missing contractual obligations"
        ],
        actions: [
          "Review contracts and roles",
          "Define rules for public communication",
          "Align data treatment across parties"
        ]
      }
    ],
    gapsSection: {
      title: "Highest regulatory sensitivity themes",
      description:
        "The points below do not presume non-compliance. They indicate areas where the law is more likely to require explicit control design and stronger operational evidence."
    },
    gaps: [
      {
        title: "Social interactions",
        tag: "Highest sensitivity",
        tone: "high",
        text: "The community layer is the most exposed front. Risk rises sharply if WhatsApp, Discord, open groups, or youth-adult contact exist without structured moderation."
      },
      {
        title: "Plugin and metrics",
        tag: "Requires evidence",
        tone: "high",
        text: "Any project-owned technology that measures progress, usage, or behavior of young users needs inventory, clear purpose, and protection by default."
      },
      {
        title: "Age and guardians",
        tag: "Requires evidence",
        tone: "high",
        text: "The project needs to move beyond an informal logic and define how it distinguishes audiences and when a guardian must participate, consent, or monitor."
      }
    ],
    todoSection: {
      title: "Operational to-do list",
      description:
        "Short actions that can be distributed across the team based on the current operating model. The goal is to reduce regulatory risk without freezing the product or adding unnecessary friction."
    },
    todoGroups: [
      {
        title: "1. Signup and eligibility",
        owner: "Product + Tech + Ops",
        when: "Immediate priority",
        why:
          "Because most of the law's practical incidence starts at intake, in age clarity and the minimum link to a guardian.",
        items: [
          "Map exactly which fields are collected in the initial signup flow.",
          "Separate the three funnel paths: learning track, jam, and in-person event.",
          "Replace the current profile block with an operational logic: adolescent aged 13 to 18, guardian, or educator.",
          "When the user marks that they are between 13 and 18, open guardian name and contact fields.",
          "Add explicit age confirmation and block continuation outside the intended range.",
          "Create a provisional signup status until minimum validation is completed.",
          "Define in which journeys adolescent participation only becomes valid after guardian communication."
        ]
      },
      {
        title: "2. Guardians and lightweight consent",
        owner: "Product + Content + Ops",
        when: "Before the next in-person event",
        why:
          "Because there is communication with guardians today, but not yet an explicit and standardized participation validation mechanism.",
        items: [
          "Add guardian email or WhatsApp collection for adolescent registrations.",
          "Send an automatic message to guardians explaining what Expedição is and what the young participant will do in Roblox Studio.",
          "Create a simple guardian confirmation for participation in tracks and jams without turning the flow into a long legal contract.",
          "Keep the rule that in-person events require the young participant to be accompanied by a guardian.",
          "Standardize language explaining risk, pedagogical goals, and contact channels.",
          "Add a notice in the signup flow explaining that the guardian may be contacted to validate participation."
        ]
      },
      {
        title: "3. Terms, notices, and minimum policy layer",
        owner: "Ops + External legal + Content",
        when: "Within 2 weeks",
        why:
          "Because the project already has an operational description, but has not yet translated it into public notices, terms, and protective rules.",
        items: [
          "Publish a project-specific privacy notice.",
          "Create a short participation terms page for tracks, jams, and events.",
          "Create a simple safety and conduct page for the program.",
          "Explain on the portal that the operation happens in a creation environment, not an open-ended gameplay or chat space.",
          "Make support channels visible on the portal."
        ]
      },
      {
        title: "4. Plugin, telemetry, and learning evidence",
        owner: "Tech + Pedagogy",
        when: "In parallel",
        why:
          "Because the plugin collects Roblox identity, steps, success/error, and badges, so purpose and retention need to be explicit.",
        items: [
          "List which events the plugin currently records: Roblox identity, completed step, progress, success/error, interaction type, and badge.",
          "Remove any collection that is not necessary for pedagogical evidence or operations.",
          "Document the purpose of each plugin data point in an internal sheet.",
          "Add a visible help/contact shortcut inside the plugin.",
          "Document internally that badges and scoring support evidence of learning, not competition or monetization.",
          "Define retention period for step history, success/error logs, and badges."
        ]
      },
      {
        title: "5. Jams, publishing, and content review",
        owner: "Pedagogy + Ops + Tech",
        when: "Before the next jam",
        why:
          "Because jams increase publication, public visibility, and interaction risk, requiring explicit criteria before featuring.",
        items: [
          "Create short jam rules with permitted themes and examples of prohibited content.",
          "Require internal review before publicly featuring projects created by adolescents.",
          "Create a review checklist to avoid weapons, sexualization, improper monetization, or incompatible mechanics.",
          "Define how a project may be removed from public featuring and who decides.",
          "Inform participants in simple language how to question a removal or ask for help.",
          "Define whether publishing to Roblox is mandatory for all participants or only for selected cases."
        ]
      },
      {
        title: "6. Community, Discord, contact, and reporting",
        owner: "Ops + Support + Tech",
        when: "High attention",
        why:
          "Because the social layer, especially Discord, concentrates the highest risk around inappropriate contact, reporting, and moderation.",
        items: [
          "Officially decide whether Discord will be only a jam operations channel or an ongoing community space.",
          "If Discord exists, use one official server and avoid parallel informal groups.",
          "If community channels exist, appoint a moderator and a minimum monitoring frequency.",
          "Publish conduct rules at the Discord entry point.",
          "Avoid 1:1 contact between adult staff and adolescents outside official channels.",
          "Create a clear reporting channel on the portal and, if possible, inside the plugin.",
          "Define a simple internal flow to log, respond to, escalate, and close a report.",
          "Train the support team to recognize harassment, inappropriate contact, exposure, and help requests."
        ]
      },
      {
        title: "7. In-person events",
        owner: "Ops + Support + Production",
        when: "Before the next event",
        why:
          "Because the offline experience already requires guardian presence and needs that reflected in protocol, communication, and incident response.",
        items: [
          "Standardize guardian check-in for young participants.",
          "Review image authorization and use of event recordings.",
          "Prepare a short script for staff to explain the project and support channels to families.",
          "Ensure consistency between portal promises and on-site execution.",
          "Define who escalates incidents involving minors during the event."
        ]
      },
      {
        title: "8. Governance and proof of execution",
        owner: "Leadership + Ops + Tech",
        when: "Within 30 days",
        why:
          "Because without an owner, records, and internal evidence, adaptation remains informal and hard to demonstrate.",
        items: [
          "Nominate a formal owner for the topic inside Mastertech.",
          "Create a central sheet with collected data, published terms, responsible teams, and active channels.",
          "Document who decides on content, removal, consent, and incidents.",
          "Retain evidence of guardian communications and published rules.",
          "Prepare a lightweight internal risk assessment for team and partner use."
        ]
      }
    ],
    implementationSection: {
      title: "Recommended implementation decisions",
      description:
        "Direct suggestions to adapt the flow without adding too much friction. They do not replace legal review, but they help define what should change first."
    },
    implementationCards: [
      {
        title: "Signup",
        points: [
          "Keep name and email, but make the profile block more precise.",
          "If the user is an adolescent, also collect guardian contact.",
          "Show a short notice before submission explaining that the guardian may be contacted.",
          "Avoid a long legal text on the first screen; use a short notice with a link to policy."
        ]
      },
      {
        title: "Plugin",
        points: [
          "Treat Roblox identity and step history as monitored educational data.",
          "Document the purpose of success/error and progress as evidence of learning.",
          "Add a simple help or contact button inside the plugin interface.",
          "Avoid future telemetry expansion without a stated purpose."
        ]
      },
      {
        title: "Badges",
        points: [
          "Describe badges as completion recognition, not competitive rewards.",
          "Avoid ranking, streak, scarcity, or prize language.",
          "Keep badges restricted to the experience environment, with no economic value or redemption."
        ]
      },
      {
        title: "Discord for jams",
        points: [
          "Use Discord more as an official coordination channel than as an open-ended community.",
          "Separate announcement, support, and social channels.",
          "Make moderation visible and the reporting channel easy to find.",
          "Avoid DMs as a default operating practice between staff and adolescents."
        ]
      }
    ],
    checklistSection: {
      title: "Validation checklist",
      description:
        "Short list to verify whether the minimum adaptation measures have already been implemented."
    },
    checklist: [
      {
        title: "Data",
        items: [
          {
            lead: "Surface-by-surface mapping",
            detail:
              "Identify which data points are collected on the landing, in the plugin, during jams, at events, and in the tracking system."
          },
          {
            lead: "Documented purpose",
            detail:
              "Each data point needs a clearly recorded pedagogical, operational, or safety purpose."
          },
          {
            lead: "Retention and access",
            detail:
              "Define how long each data set is stored and who can access progress, submissions, age, and history."
          },
          {
            lead: "No prohibited commercial reuse",
            detail:
              "Confirm that youth data is not being reused for commercial profiling, behavioral advertising, or prohibited promotional targeting."
          }
        ]
      },
      {
        title: "Interaction",
        items: [
          {
            lead: "Allowed channels",
            detail:
              "Explicitly define in which environments the community may exist: Roblox, Discord, WhatsApp, owned forum, or no external channel at all."
          },
          {
            lead: "Moderation responsibility",
            detail:
              "Identify who monitors each channel, how often, and what intervention powers that person or team has."
          },
          {
            lead: "Accessible reporting",
            detail:
              "Ensure participants and guardians know how to report harassment, inappropriate contact, exposure, or unsuitable content."
          },
          {
            lead: "Removal and escalation",
            detail:
              "Have clear criteria to remove content, suspend access, preserve evidence, and escalate severe cases to internal governance or authorities."
          }
        ]
      },
      {
        title: "Guardians",
        items: [
          {
            lead: "Guardian entry point",
            detail:
              "Define when guardians are informed, invited to monitor, or asked to consent when required."
          },
          {
            lead: "Oversight scope",
            detail:
              "Establish what guardians can see or receive about progress, participation, events, channels, and safety measures."
          },
          {
            lead: "Risk information",
            detail:
              "Explain in simple language the digital risks of the program and what controls should be used by both the project and the family."
          },
          {
            lead: "Record of participation",
            detail:
              "Define how consent, permissions, acknowledgment of rules, and relevant interactions with the family are recorded."
          }
        ]
      },
      {
        title: "Plugin",
        items: [
          {
            lead: "Collected telemetry",
            detail:
              "Map events, logs, progress, time on task, and any other signal captured by the plugin inside Roblox Studio."
          },
          {
            lead: "Visibility of progress",
            detail:
              "Define who can see performance, submissions, and participant history: only the student, staff, educators, guardians, or partners."
          },
          {
            lead: "Pressure mechanics",
            detail:
              "Review notifications, return triggers, goals, rewards, and any logic that may push excessive usage."
          },
          {
            lead: "Protective default",
            detail:
              "Confirm the plugin starts at the safest configuration possible and only reduces protection through a conscious and justified decision."
          }
        ]
      },
      {
        title: "Game jams",
        items: [
          {
            lead: "Dedicated rules",
            detail:
              "Create specific rules for eligibility, safety, allowed content, judging criteria, and conduct during the jam."
          },
          {
            lead: "Review before display",
            detail:
              "Define whether projects go through human review before being highlighted, shared, or publicly presented."
          },
          {
            lead: "Contact protection",
            detail:
              "Set safeguards against harassment, inappropriate approach, and excessive exposure during collaboration and final presentation."
          },
          {
            lead: "Appeal path",
            detail:
              "Provide a way for participants to be informed if content is removed and to challenge that decision."
          }
        ]
      },
      {
        title: "Governance",
        items: [
          {
            lead: "Defined owner",
            detail:
              "Appoint who owns the topic day to day and who decides when there is an incident, regulatory doubt, or operational conflict."
          },
          {
            lead: "Risk assessment",
            detail:
              "Produce a formal assessment of risks to safety, privacy, health, and development of young users across each front."
          },
          {
            lead: "DPIA or equivalent",
            detail:
              "Document data protection impacts, especially for flows involving age, progress, behavior, and metrics."
          },
          {
            lead: "Partner contracts",
            detail:
              "Ensure sponsors, operators, and institutional partners have clear obligations around data, image, incidents, and communication."
          }
        ]
      }
    ],
    validationChecklist: [
      {
        title: "Signup and guardians",
        items: [
          "The form distinguishes adolescent, guardian, and educator.",
          "Adolescent signup collects guardian contact.",
          "There is a notice that the guardian may be contacted.",
          "In-person participation requires a guardian to be present."
        ]
      },
      {
        title: "Terms and transparency",
        items: [
          "There is a project-specific privacy notice.",
          "There are short participation terms for tracks, jams, and events.",
          "Support channels are visible on the portal.",
          "The portal clearly explains that this is a creation and learning environment."
        ]
      },
      {
        title: "Plugin and data",
        items: [
          "Plugin-collected events are mapped.",
          "Each plugin data point has a documented purpose.",
          "Retention is defined for progress and badges.",
          "The plugin offers a simple help or contact path."
        ]
      },
      {
        title: "Jams and publishing",
        items: [
          "The jam has a specific rules page.",
          "Projects are reviewed before public featuring.",
          "There are explicit criteria for content removal.",
          "Participants know how to ask for help or challenge a decision."
        ]
      },
      {
        title: "Community and Discord",
        items: [
          "It is clear whether Discord is coordination or community.",
          "There is one official server with visible rules.",
          "Moderation is assigned and monitored.",
          "There is a reporting channel in the server or portal."
        ]
      },
      {
        title: "Governance",
        items: [
          "There is a formal owner for the topic inside Mastertech.",
          "There is a central sheet with data, terms, owners, and channels.",
          "There is an internal flow for incidents, removals, and escalation.",
          "There is a lightweight risk assessment or equivalent document."
        ]
      }
    ],
    appFooter:
      "Local React + Vite app. To share it, run the local server or publish the static build on an internal host."
  }
};

function App() {
  const [lang, setLang] = useState("pt");
  const [page, setPage] = useState("executive");
  const [frontFilter, setFrontFilter] = useState("all");
  const [ownerFilter, setOwnerFilter] = useState("all");
  const t = content[lang];

  const todoRows = useMemo(
    () =>
      t.todoGroups.flatMap((group) =>
        group.items.map((item) => ({
          front: group.title,
          action: item,
          owner: group.owner,
          timeline: group.when
        }))
      ),
    [t.todoGroups]
  );

  const frontOptions = useMemo(
    () => ["all", ...Array.from(new Set(todoRows.map((row) => row.front)))],
    [todoRows]
  );

  const ownerOptions = useMemo(
    () => ["all", ...Array.from(new Set(todoRows.map((row) => row.owner)))],
    [todoRows]
  );

  const filteredTodoGroups = useMemo(
    () =>
      t.todoGroups
        .map((group) => ({
          ...group,
          items: group.items.filter(() => {
            const frontMatches = frontFilter === "all" || group.title === frontFilter;
            const ownerMatches = ownerFilter === "all" || group.owner === ownerFilter;
            return frontMatches && ownerMatches;
          })
        }))
        .filter((group) => group.items.length > 0),
    [frontFilter, ownerFilter, t.todoGroups]
  );

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="language-toggle" aria-label="Language switcher">
          <button
            type="button"
            className={lang === "pt" ? "active" : ""}
            onClick={() => setLang("pt")}
          >
            {t.lang.pt}
          </button>
          <button
            type="button"
            className={lang === "en" ? "active" : ""}
            onClick={() => setLang("en")}
          >
            {t.lang.en}
          </button>
        </div>

        <p className="eyebrow">{t.sidebar.eyebrow}</p>
        <h1>
          {t.sidebar.title[0]}
          <br />
          {t.sidebar.title[1]}
        </h1>
        <p>{t.sidebar.description}</p>

        <div className="page-switcher">
          <button
            type="button"
            className={page === "executive" ? "page-toggle active" : "page-toggle"}
            onClick={() => setPage("executive")}
          >
            {t.nav.executive}
          </button>
          <button
            type="button"
            className={page === "adaptation" ? "page-toggle active" : "page-toggle"}
            onClick={() => setPage("adaptation")}
          >
            {t.nav.adaptation}
          </button>
        </div>

        <nav className="nav">
          {page === "executive" ? (
            <>
              <a href="#visao-geral">{t.nav.overview}</a>
              <a href="#leitura-lei">{t.nav.legal}</a>
              <a href="#gaps">{t.nav.gaps}</a>
              <a href="#matriz">{t.nav.matrix}</a>
              <a href="#checklist">{t.implementationSection.title}</a>
            </>
          ) : (
            <>
              <a href="#todo">{t.todoSection.title}</a>
            </>
          )}
        </nav>

        <p className="footer">{t.sidebar.footer}</p>
      </aside>

      <main className="main">
        {page === "executive" ? (
          <>
        <section className="hero" id="visao-geral">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h2>{t.hero.title}</h2>
          <p>{t.hero.description}</p>
          <div className="badges">
            {t.hero.badges.map((badge) => (
              <span className="badge" key={badge}>
                {badge}
              </span>
            ))}
          </div>
        </section>

        <section className="grid cols-3">
          {t.metrics.map((item) => (
            <article className="card" key={item.label}>
              <div className="metric">{item.label}</div>
              <div className="metric-value">{item.value}</div>
              <p>{item.text}</p>
            </article>
          ))}
        </section>

        <section className="section section-framed" id="leitura-lei">
          <div className="section-head">
            <h3>{t.legalSection.title}</h3>
            <p>{t.legalSection.description}</p>
          </div>

          <div className="grid cols-3">
            {t.practicalRead.map((item) => (
              <article className="card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-framed">
          <div className="section-head">
            <h3>{t.pillarSection.title}</h3>
            <p>{t.pillarSection.description}</p>
          </div>

          <div className="grid cols-3">
            {t.legalPillars.map((item) => (
              <article className="card" key={item.title}>
                <p className="article-tag">{item.articles}</p>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-framed" id="gaps">
          <div className="section-head">
            <h3>{t.gapsSection.title}</h3>
            <p>{t.gapsSection.description}</p>
          </div>

          <div className="grid cols-3">
            {t.gaps.map((gap) => (
              <article className="card" key={gap.title}>
                <div className="tag-title">
                  <span className={`pill ${gap.tone}`}>{gap.tag}</span>
                  <h4>{gap.title}</h4>
                </div>
                <p>{gap.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-framed" id="matriz">
          <div className="section-head">
            <h3>{t.matrixSection.title}</h3>
            <p>{t.matrixSection.description}</p>
          </div>

          <div className="matrix">
            {t.initiatives.map((initiative) => (
              <article className="initiative" key={initiative.title}>
                <header>
                  <div>
                    <h4>{initiative.title}</h4>
                    <p>{initiative.summary}</p>
                  </div>
                  <span className={`pill ${initiative.tone}`}>
                    {initiative.status}
                  </span>
                </header>

                <div className="columns">
                  <div className="box">
                    <strong>{t.initiativeLabels.obligations}</strong>
                    <ul>
                      {initiative.obligations.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="box">
                    <strong>{t.initiativeLabels.risks}</strong>
                    <ul>
                      {initiative.risks.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="box">
                    <strong>{t.initiativeLabels.actions}</strong>
                    <ul>
                      {initiative.actions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-framed" id="checklist">
          <div className="section-head">
            <h3>{t.implementationSection.title}</h3>
            <p>{t.implementationSection.description}</p>
          </div>

          <div className="recommendation-stack">
            {t.implementationCards.map((card) => (
              <article className="recommendation-row" key={card.title}>
                <div className="recommendation-title">
                  <h4>{card.title}</h4>
                </div>
                <ul className="recommendation-points">
                  {card.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <p className="footer">{t.appFooter}</p>
          </>
        ) : (
          <>
            <section className="hero" id="todo">
              <p className="eyebrow">{t.nav.adaptation}</p>
              <h2>{t.todoSection.title}</h2>
              <p>{t.todoSection.description}</p>
            </section>

            <section className="section section-framed">
              <div className="todo-toolbar">
                <label className="filter-field">
                  <span>{lang === "pt" ? "Filtrar por frente" : "Filter by front"}</span>
                  <select
                    value={frontFilter}
                    onChange={(event) => setFrontFilter(event.target.value)}
                  >
                    <option value="all">
                      {lang === "pt" ? "Todas" : "All"}
                    </option>
                    {frontOptions
                      .filter((option) => option !== "all")
                      .map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                  </select>
                </label>

                <label className="filter-field">
                  <span>{lang === "pt" ? "Filtrar por owner" : "Filter by owner"}</span>
                  <select
                    value={ownerFilter}
                    onChange={(event) => setOwnerFilter(event.target.value)}
                  >
                    <option value="all">
                      {lang === "pt" ? "Todos" : "All"}
                    </option>
                    {ownerOptions
                      .filter((option) => option !== "all")
                      .map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                  </select>
                </label>
              </div>

              <div className="todo-table">
                {filteredTodoGroups.map((group) => (
                  <div className="todo-group" key={group.title}>
                    <div className="todo-group-head">
                      <div>
                        <h4>{group.title}</h4>
                        <p>{group.why}</p>
                      </div>
                      <div className="todo-pills">
                        <span className="meta-pill">{group.owner}</span>
                        <span className="meta-pill">{group.when}</span>
                      </div>
                    </div>

                    <div className="todo-subtable">
                      <div className="todo-table-head">{lang === "pt" ? "Ação" : "Action"}</div>
                      <div className="todo-table-head">Owner</div>
                      <div className="todo-table-head">{lang === "pt" ? "Prazo" : "Timeline"}</div>
                      {group.items.map((item) => (
                        <div className="todo-table-row" key={`${group.title}-${item}`}>
                          <div className="todo-table-cell">{item}</div>
                          <div className="todo-table-cell">{group.owner}</div>
                          <div className="todo-table-cell">{group.when}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <p className="footer">{t.appFooter}</p>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
