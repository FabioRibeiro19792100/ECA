const initiatives = [
  {
    title: "Landing e inscrição",
    status: "Parcial",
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
    status: "Parcial",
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
    status: "Gap relevante",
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
    status: "Parcial",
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
    status: "Gap relevante",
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
    status: "Crítico",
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
    status: "Parcial",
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
    status: "Parcial a gap relevante",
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
    status: "Gap relevante",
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
    status: "Parcial",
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
];

const practicalRead = [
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
];

const legalPillars = [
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
];

const plan = [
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
];

const checklist = [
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
];

function App() {
  return (
    <div className="shell">
      <aside className="sidebar">
        <p className="eyebrow">ECA Digital</p>
        <h1>
          Expedição
          <br />
          Roblox
        </h1>
        <p>
          Leitura prática da Lei nº 15.211/2025 aplicada ao desenho atual do
          projeto.
        </p>

        <nav className="nav">
          <a href="#visao-geral">Visão geral</a>
          <a href="#leitura-lei">Leitura da lei</a>
          <a href="#matriz">Matriz por iniciativa</a>
          <a href="#gaps">Gaps críticos</a>
          <a href="#plano">Plano de ação</a>
          <a href="#checklist">Checklist</a>
        </nav>

        <p className="footer">
          Base: descrição funcional do projeto + Lei nº 15.211/2025.
        </p>
      </aside>

      <main className="main">
        <section className="hero" id="visao-geral">
          <p className="eyebrow">Compliance analysis</p>
          <h2>O projeto é alcançado pela lei de forma direta.</h2>
          <p>
            A Expedição Roblox opera como programa educacional, produto digital,
            experiência gamificada, camada social, operação presencial e sistema
            de dados sobre jovens. Isso faz com que a aderência dependa menos
            do discurso educacional e mais da arquitetura real de proteção,
            privacidade, supervisão e resposta a incidentes.
          </p>
          <div className="badges">
            <span className="badge">Enquadramento legal: claro</span>
            <span className="badge">Compliance conceitual: bom</span>
            <span className="badge">Compliance operacional: parcial</span>
            <span className="badge">
              Risco principal: interações + dados + governança
            </span>
          </div>
        </section>

        <section className="grid cols-3">
          <article className="card">
            <div className="metric">Escopo</div>
            <div className="metric-value">10 frentes regulatórias</div>
            <p>
              Landing, jornada, plugin, Roblox, jams, comunidade, eventos,
              responsáveis, acompanhamento e parceiros.
            </p>
          </article>
          <article className="card">
            <div className="metric">Maior exposição</div>
            <div className="metric-value">Interação social</div>
            <p>
              Canais comunitários, visibilidade de projetos, jams e qualquer
              contato entre jovens, adultos e terceiros.
            </p>
          </article>
          <article className="card">
            <div className="metric">Tese central</div>
            <div className="metric-value">Não basta depender da plataforma</div>
            <p>
              Mesmo quando parte da experiência ocorre no Roblox, o projeto
              mantém deveres próprios sob a lei brasileira.
            </p>
          </article>
        </section>

        <section className="section section-framed" id="leitura-lei">
          <div className="section-head">
            <h3>Leitura prática da lei</h3>
            <p>
              A leitura foi aprofundada para sair do genérico e explicitar a
              lógica normativa que mais pesa sobre o desenho atual do projeto.
            </p>
          </div>

          <div className="grid cols-3">
            {practicalRead.map((item) => (
              <article className="card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-framed">
          <div className="section-head">
            <h3>Seis pilares jurídicos</h3>
            <p>
              A lei fica mais clara quando lida como um conjunto de pilares
              regulatórios e não como uma lista solta de artigos.
            </p>
          </div>

          <div className="grid cols-3">
            {legalPillars.map((item) => (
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
            <h3>Matriz por iniciativa</h3>
            <p>
              Aplicação da lei ao que o projeto contém hoje, sem inferir frentes
              além da descrição fornecida.
            </p>
          </div>

          <div className="matrix">
            {initiatives.map((initiative) => (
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
                    <strong>Obrigações centrais</strong>
                    <ul>
                      {initiative.obligations.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="box">
                    <strong>Riscos</strong>
                    <ul>
                      {initiative.risks.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="box">
                    <strong>Ação prioritária</strong>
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
            <h3>Gaps críticos</h3>
            <p>
              Os pontos que mais precisam de definição para o projeto operar com
              conforto regulatório.
            </p>
          </div>

          <div className="grid cols-3">
            <article className="card">
              <h4>
                <span className="pill high">Crítico</span> Interações sociais
              </h4>
              <p>
                A camada de comunidade é a frente mais exposta. O risco cresce
                muito se houver WhatsApp, Discord, grupos abertos ou contato
                entre jovens e adultos sem moderação estruturada.
              </p>
            </article>

            <article className="card">
              <h4>
                <span className="pill high">Gap relevante</span> Plugin e
                métricas
              </h4>
              <p>
                Toda tecnologia própria que mede progresso, uso ou comportamento
                de jovens precisa de inventário, finalidade clara e proteção por
                padrão.
              </p>
            </article>

            <article className="card">
              <h4>
                <span className="pill high">Gap relevante</span> Idade e
                responsáveis
              </h4>
              <p>
                É preciso sair de uma lógica informal e definir como o projeto
                diferencia públicos e quando o responsável precisa participar,
                consentir ou acompanhar.
              </p>
            </article>
          </div>
        </section>

        <section className="section section-framed" id="plano">
          <div className="section-head">
            <h3>Plano de ação</h3>
            <p>Sequência pragmática para converter a análise em trilha de adequação.</p>
          </div>

          <div className="timeline">
            {plan.map((item) => (
              <article className="step" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-framed" id="checklist">
          <div className="section-head">
            <h3>Checklist rápido</h3>
            <p>
              Itens explicados para usar em reunião com produto, jurídico,
              operação e tecnologia sem depender de leitura jurídica prévia.
            </p>
          </div>

          <div className="grid cols-3">
            {checklist.map((group) => (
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

        <p className="footer">
          App local em React + Vite. Para compartilhar, rode o servidor local
          ou publique o build estático em um host interno.
        </p>
      </main>
    </div>
  );
}

export default App;
