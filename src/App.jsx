import { useState } from "react";

const content = {
  pt: {
    nav: {
      overview: "Visão geral",
      legal: "Leitura da lei",
      matrix: "Matriz por iniciativa",
      gaps: "Gaps críticos",
      plan: "Plano de ação",
      checklist: "Checklist"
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
      title: "Matriz por iniciativa",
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
    planSection: {
      title: "Plano de ação",
      description:
        "Sequência pragmática para converter a análise em trilha de adequação."
    },
    plan: [
      {
        title: "Mapear e congelar risco",
        text: "Nomear owner, inventariar superfícies, mapear dados e pausar funcionalidades sociais sem regra clara de moderação e denúncia."
      },
      {
        title: "Fechar controles mínimos",
        text: "Publicar aviso de privacidade, política de segurança, fluxo de idade e regras para uso de imagem, entregas, denúncia e incidentes."
      },
      {
        title: "Revisar produto e experiência",
        text: "Auditar plugin, comunidade, experiências em Roblox e game jams sob as lentes de minimização, segurança, bem-estar e governança."
      },
      {
        title: "Formalizar prova de compliance",
        text: "Produzir assessment de risco, RIPD, revisão contratual com parceiros e trilha de evidência para consentimento, denúncias e incidentes."
      }
    ],
    checklistSection: {
      title: "Checklist",
      description:
        "Itens explicados para usar em reunião com produto, jurídico, operação e tecnologia sem depender de leitura jurídica prévia."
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
    appFooter:
      "App local em React + Vite. Para compartilhar, rode o servidor local ou publique o build estático em um host interno."
  },
  en: {
    nav: {
      overview: "Overview",
      legal: "Legal reading",
      matrix: "Initiative matrix",
      gaps: "Critical gaps",
      plan: "Action plan",
      checklist: "Checklist"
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
      title: "Initiative matrix",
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
    planSection: {
      title: "Action plan",
      description:
        "A pragmatic sequence to convert the analysis into an adaptation track."
    },
    plan: [
      {
        title: "Map and freeze risk",
        text: "Appoint an owner, inventory surfaces, map data flows, and pause social features that lack clear moderation and reporting rules."
      },
      {
        title: "Close the minimum controls",
        text: "Publish the privacy notice, safety policy, age flow, and rules for image use, submissions, reporting, and incidents."
      },
      {
        title: "Review product and experience",
        text: "Audit the plugin, community, Roblox experiences, and game jams through the lenses of minimization, safety, well-being, and governance."
      },
      {
        title: "Formalize proof of compliance",
        text: "Produce a risk assessment, data protection impact report, partner contract review, and evidence trail for consent, reporting, and incidents."
      }
    ],
    checklistSection: {
      title: "Checklist",
      description:
        "Explained items for meetings with product, legal, operations, and technology teams without requiring prior legal reading."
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
    appFooter:
      "Local React + Vite app. To share it, run the local server or publish the static build on an internal host."
  }
};

function App() {
  const [lang, setLang] = useState("pt");
  const t = content[lang];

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

        <nav className="nav">
          <a href="#visao-geral">{t.nav.overview}</a>
          <a href="#leitura-lei">{t.nav.legal}</a>
          <a href="#matriz">{t.nav.matrix}</a>
          <a href="#gaps">{t.nav.gaps}</a>
          <a href="#plano">{t.nav.plan}</a>
          <a href="#checklist">{t.nav.checklist}</a>
        </nav>

        <p className="footer">{t.sidebar.footer}</p>
      </aside>

      <main className="main">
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

        <section className="section section-framed" id="plano">
          <div className="section-head">
            <h3>{t.planSection.title}</h3>
            <p>{t.planSection.description}</p>
          </div>

          <div className="timeline">
            {t.plan.map((item) => (
              <article className="step" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-framed" id="checklist">
          <div className="section-head">
            <h3>{t.checklistSection.title}</h3>
            <p>{t.checklistSection.description}</p>
          </div>

          <div className="grid cols-3">
            {t.checklist.map((group) => (
              <article className="card" key={group.title}>
                <h4>{group.title}</h4>
                <ul className="checklist-list">
                  {group.items.map((item) => (
                    <li key={item.lead}>
                      <strong>{item.lead}</strong>
                      <span>{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <p className="footer">{t.appFooter}</p>
      </main>
    </div>
  );
}

export default App;
