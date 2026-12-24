export type Locale = 'pt' | 'en';

export interface DomainItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  alt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteCopy {
  metaTitle: string;
  metaDescription: string;
  brand: string;
  nav: {
    followPreview: string;
    followShort: string;
    switchLangAria: string;
    langPtLabel: string;
    langEnLabel: string;
    themeToLightAria: string;
    themeToDarkAria: string;
    themeLightShort: string;
    themeDarkShort: string;
    progressLabel: string;
    backToTopAria: string;
  };
  hero: {
    kicker: string;
    titleLead: string;
    titleItalic: string;
    titleRest: string;
    titleFinalItalic: string;
    body: string;
    cta: string;
    imageAlt: string;
  };
  manifesto: {
    lines: string[];
    coverAlt: string;
  };
  domains: {
    titleLead: string;
    titleItalic: string;
    body: string;
    items: DomainItem[];
  };
  models: {
    titleLead: string;
    titleItalic: string;
    body: string;
    sliderAria: string;
    ariaValueLeft: string;
    ariaValueMiddle: string;
    ariaValueRight: string;
  };
  core: {
    titleLead: string;
    titleItalic: string;
    body: string;
  };
  pillars: {
    items: PillarItem[];
  };
  development: {
    text: string;
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  closing: {
    titleLead: string;
    titleItalic: string;
    body: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    errorEmpty: string;
    errorInvalid: string;
    confirmationTitle: string;
    confirmationBody: string;
    changeEmail: string;
    signature: string;
    imageAlt: string;
  };
  footer: {
    signature: string;
    credit: string;
    lockupAlt: string;
    socialLabel: string;
    linkedinAria: string;
    emailAria: string;
    githubAria: string;
    xAria: string;
  };
}

export const ASSETS = {
  heroEclipse: '/src/assets/images/diagram_hero_eclipse_1798074901949.jpg',
  flowArt: '/assets/aistudio/evolith-arte-diagramatica-flow_cb8be471.jpg',
  softwareCathedral: '/src/assets/images/diagram_domain_software_1798074902239.jpg',
  roboticsArm: '/src/assets/images/diagram_domain_robotics_1798074903942.jpg',
  scientificObservatory: '/src/assets/images/diagram_domain_research_1798074905483.jpg',
  frontierBridge: '/src/assets/images/diagram_domain_engineering_1798074905996.jpg',
  previewEclipse: '/src/assets/images/diagram_closing_eclipse_1798074905194.jpg',
} as const;

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/kelvin-oliveira-code',
  email: 'mailto:kelvinrebelosw@gmail.com',
  github: 'https://github.com/KelvinOliveiraCode',
  x: 'https://x.com/KelvinOlidev',
} as const;

export const SITE_COPY: Record<Locale, SiteCopy> = {
  pt: {
    metaTitle: 'EVOLITH | O habitat nativo dos agentes de fronteira',
    metaDescription:
      'Feito desde o começo para guardar decisões, coordenar ações e tocar projetos grandes. Preview previsto para janeiro/fevereiro de 2027.',
    brand: 'EVOLITH',
    nav: {
      followPreview: 'Acompanhar o preview',
      followShort: 'Acompanhar',
      switchLangAria: 'Trocar idioma entre português e inglês',
      langPtLabel: 'PT',
      langEnLabel: 'EN',
      themeToLightAria: 'Ativar tema claro',
      themeToDarkAria: 'Ativar tema escuro',
      themeLightShort: 'Claro',
      themeDarkShort: 'Escuro',
      progressLabel: 'Progresso da leitura',
      backToTopAria: 'Voltar para o topo',
    },
    hero: {
      kicker: 'Preview previsto para janeiro/fevereiro de 2027.',
      titleLead: 'Apresentando o Evolith. O habitat ',
      titleItalic: 'nativo',
      titleRest: ' dos agentes de ',
      titleFinalItalic: 'fronteira.',
      body: 'Os modelos ficaram fortes. O lugar onde eles operam, não. O Evolith foi criado desde o começo para que guardem contexto, trabalhem juntos e construam projetos grandes.',
      cta: 'Acompanhar o preview',
      imageAlt:
        'Ilustração diagramática de quatro blocos em estratos diante de eclipse carmesim.',
    },
    manifesto: {
      lines: [
        'O chat respondia.',
        'Os agentes agem.',
        'Entre uma coisa e outra, falta o lugar onde o trabalho acontece.',
        'Esse lugar é o Evolith.',
      ],
      coverAlt:
        'Ilustração diagramática oficial do Evolith com cidadela e símbolo em disco estriado diante do eclipse carmesim.',
    },
    domains: {
      titleLead: 'Feito para ',
      titleItalic: 'trabalho ambicioso.',
      body: 'Funciona bem nas tarefas do dia a dia. É nos projetos maiores, porém, que mostra para que veio.',
      items: [
        {
          id: 'software',
          title: 'Software complexo',
          description:
            'Código que cresce por meses, com vários agentes mexendo ao mesmo tempo sem esquecer o que já foi decidido.',
          image: ASSETS.softwareCathedral,
          alt: 'Diagrama arquitetônico de estrutura em camadas para software complexo.',
        },
        {
          id: 'robotica',
          title: 'Robótica',
          description:
            'Equipamentos que sentem, decidem e reagem ao mundo real, seguindo regras claras do que podem ou não fazer.',
          image: ASSETS.roboticsArm,
          alt: 'Diagrama técnico de braço mecânico para robótica.',
        },
        {
          id: 'pesquisa',
          title: 'Pesquisa científica',
          description:
            'Hipóteses, experimentos e análises que atravessam meses, guardando o que já foi testado e o que deu errado.',
          image: ASSETS.scientificObservatory,
          alt: 'Diagrama geométrico de observatório aberto ao céu para pesquisa científica.',
        },
        {
          id: 'engenharia',
          title: 'Engenharia de fronteira',
          description:
            'Problemas sem resposta pronta, em que é preciso lembrar o que já foi feito, dividir tarefas e conferir cada passo.',
          image: ASSETS.frontierBridge,
          alt: 'Diagrama linear de ponte em construção para engenharia de fronteira.',
        },
      ],
    },
    models: {
      titleLead: 'Da fronteira aos ',
      titleItalic: 'pesos abertos.',
      body: 'Os maiores modelos ganham liberdade para encarar problemas difíceis. Os menores conseguem entregar muito mais do que fariam sozinhos. Deslize para a esquerda para o lado da fronteira, ou para a direita para ver como os pesos abertos rendem com mais apoio.',
      sliderAria: 'Ajustar o controle entre os maiores modelos à esquerda e os menores à direita',
      ariaValueLeft: 'Modelos de fronteira',
      ariaValueMiddle: 'Equilíbrio entre os dois lados',
      ariaValueRight: 'Pesos abertos',
    },
    core: {
      titleLead: 'Nativo no núcleo. ',
      titleItalic: 'Aberto nas bordas.',
      body: 'Memória, coordenação, segurança e evolução já vêm embutidas no Evolith. Por fora, ele conversa com as ferramentas e os serviços que você já usa, sem obrigar você a largar o que já funciona.',
    },
    pillars: {
      items: [
        {
          id: 'memoria',
          title: 'Memória que permanece',
          description:
            'O Evolith lembra o que ficou decidido há semanas, anota os caminhos que não deram certo e deixa claro o que já foi feito em cada etapa.',
          alt: 'Diagrama de colunas em estratos representando memória persistente.',
        },
        {
          id: 'coordenacao',
          title: 'Coordenação de verdade',
          description:
            'Diferentes agentes dividem as tarefas entre si, cada um cuidando da sua parte, sem repetir esforço nem sair do plano.',
          alt: 'Diagrama de quatro faixas horizontais alinhadas ao eixo central.',
        },
        {
          id: 'seguranca',
          title: 'Segurança e governança',
          description:
            'Você decide o que cada agente pode acessar, onde ele pode mexer e quando precisa pedir aprovação. Nada sai dessas regras.',
          alt: 'Diagrama de duas pilastras delimitando um corredor governado.',
        },
        {
          id: 'evolucao',
          title: 'Evolução contínua',
          description:
            'Com o tempo, o que deu certo vira aprendizado para os próximos projetos, sem precisar começar tudo do zero toda vez.',
          alt: 'Diagrama de anéis concêntricos ao redor do símbolo oficial do Evolith.',
        },
      ],
    },
    development: {
      text: 'O Evolith está sendo escrito em Rust. Em paralelo, uma versão experimental em Blood testa até onde esse desenho pode ir.',
    },
    faq: {
      title: 'Perguntas frequentes',
      items: [
        {
          id: 'diaadia',
          question: 'O Evolith serve para tarefas do dia a dia?',
          answer:
            'Serve, e bem. Ele só mostra todo o potencial mesmo em projetos longos, que duram semanas e precisam manter o contexto do começo ao fim.',
        },
        {
          id: 'modelos',
          question: 'Quais modelos ele aceita?',
          answer:
            'Dos maiores aos menores e abertos. Os mais fortes têm espaço para ir fundo em problemas complexos; os mais leves recebem o apoio certo para entregar resultados melhores.',
        },
        {
          id: 'quando',
          question: 'Quando posso usar?',
          answer:
            'O preview está previsto para janeiro/fevereiro de 2027. Deixando seu email aqui, você recebe o aviso assim que abrir.',
        },
        {
          id: 'conexao',
          question: 'Ele se conecta com o que eu já uso?',
          answer:
            'Sim. Como é aberto por fora, ele se liga direto às ferramentas, serviços e repositórios que você já usa.',
        },
      ],
    },
    closing: {
      titleLead: 'A era nativa dos agentes está ',
      titleItalic: 'chegando.',
      body: 'Deixe seu email para acompanhar o preview.',
      emailLabel: 'Seu email',
      emailPlaceholder: 'voce@dominio.com',
      submit: 'Quero acompanhar',
      errorEmpty: 'Digite seu email antes de continuar.',
      errorInvalid: 'Confira se o email foi digitado direito.',
      confirmationTitle: 'Obrigado pelo interesse no Evolith.',
      confirmationBody:
        'Esta confirmação é só visual. Nenhum email foi enviado ou salvo.',
      changeEmail: 'Voltar',
      signature: 'Evolua a harness.',
      imageAlt:
        'Diagrama de monólito central sob eclipse carmesim.',
    },
    footer: {
      signature: 'Evolua a harness.',
      credit: 'Criado por Kelvin Oliveira',
      lockupAlt: 'EVOLITH',
      socialLabel: 'Links de contato',
      linkedinAria: 'LinkedIn',
      emailAria: 'Email de contato',
      githubAria: 'GitHub',
      xAria: 'X',
    },
  },
  en: {
    metaTitle: 'EVOLITH | The native habitat for frontier agents',
    metaDescription:
      'Designed from the ground up for lasting decisions, coordinated action and ambitious projects. Preview planned for January/February 2027.',
    brand: 'EVOLITH',
    nav: {
      followPreview: 'Follow the preview',
      followShort: 'Follow',
      switchLangAria: 'Switch language between Portuguese and English',
      langPtLabel: 'PT',
      langEnLabel: 'EN',
      themeToLightAria: 'Switch to light theme',
      themeToDarkAria: 'Switch to dark theme',
      themeLightShort: 'Light',
      themeDarkShort: 'Dark',
      progressLabel: 'Reading progress',
      backToTopAria: 'Return to top of page',
    },
    hero: {
      kicker: 'Preview planned for January/February 2027.',
      titleLead: 'Introducing Evolith. The ',
      titleItalic: 'native',
      titleRest: ' habitat for ',
      titleFinalItalic: 'frontier agents.',
      body: 'The models got strong. The workspace beneath them did not. Evolith is designed from the ground up so they can retain decisions, act together and carry large projects through.',
      cta: 'Follow the preview',
      imageAlt:
        'Diagrammatic illustration of four stacked strata blocks before a crimson eclipse.',
    },
    manifesto: {
      lines: [
        'Chat answered.',
        'Agents act.',
        'Between the two, the place where work happens is missing.',
        'That place is Evolith.',
      ],
      coverAlt:
        'Official Evolith diagrammatic illustration showing the citadel and sliced disc symbol before the crimson eclipse.',
    },
    domains: {
      titleLead: 'Built for ',
      titleItalic: 'ambitious work.',
      body: 'You can use it for daily tasks, and it handles them well. Yet large projects are where it truly proves its worth.',
      items: [
        {
          id: 'software',
          title: 'Complex software',
          description:
            'Software that matures over months, with many actors contributing without losing track of earlier choices.',
          image: ASSETS.softwareCathedral,
          alt: 'Architectural diagram of layered structure for complex software.',
        },
        {
          id: 'robotics',
          title: 'Robotics',
          description:
            'Machines that sense, judge and act in the physical world, bound by clear rules on what is permitted.',
          image: ASSETS.roboticsArm,
          alt: 'Technical diagram of a mechanical arm for robotics.',
        },
        {
          id: 'research',
          title: 'Scientific research',
          description:
            'Hypotheses, lab runs and long horizon analysis that carry a clear record of past attempts.',
          image: ASSETS.scientificObservatory,
          alt: 'Geometric diagram of an open observatory for scientific research.',
        },
        {
          id: 'engineering',
          title: 'Frontier engineering',
          description:
            'Problems with no playbook, where every step demands continuity, shared direction and proof.',
          image: ASSETS.frontierBridge,
          alt: 'Line diagram of a bridge under construction for frontier engineering.',
        },
      ],
    },
    models: {
      titleLead: 'From the frontier to ',
      titleItalic: 'open weights.',
      body: 'The largest models get room to reason far. Lighter alternatives gain the scaffolding to punch well above their size. Move the control to the left for frontier scale, or to the right to see open weights guided by structure.',
      sliderAria: 'Adjust balance from largest models on the left to smaller releases on the right',
      ariaValueLeft: 'Frontier scale',
      ariaValueMiddle: 'Balanced between both ends',
      ariaValueRight: 'Open weights',
    },
    core: {
      titleLead: 'Native at the core. ',
      titleItalic: 'Open at the edges.',
      body: 'Recall, coordination, safety and growth are built right into the heart of the platform. Around the perimeter, connections link calmly to the tools and services you rely on today. You do not need to abandon your stack to step inside.',
    },
    pillars: {
      items: [
        {
          id: 'memory',
          title: 'Memory that lasts',
          description:
            'It recalls choices from weeks back, tracks dead ends so nothing gets repeated and lays out progress in plain view.',
          alt: 'Diagram of stratified columns representing lasting memory.',
        },
        {
          id: 'coordination',
          title: 'Real coordination',
          description:
            'Several agents split responsibilities with distinct roles, moving in step without colliding or drifting off target.',
          alt: 'Diagram of four horizontal strata aligned on a central axis.',
        },
        {
          id: 'safety',
          title: 'Safety and governance',
          description:
            'You set the permissions, boundaries and approval checkpoints for every participant. Nothing executes beyond those limits.',
          alt: 'Diagram of two piers framing a governed corridor.',
        },
        {
          id: 'evolution',
          title: 'Continuous evolution',
          description:
            'Each finished effort leaves the setup sharper for the next one, so you never have to start over from scratch.',
          alt: 'Diagram of concentric rings around the official Evolith symbol.',
        },
      ],
    },
    development: {
      text: 'Evolith is being built in Rust. Alongside it, an experimental track in Blood tests how far a dedicated runtime can stretch.',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          id: 'everyday',
          question: 'Does Evolith work for everyday tasks?',
          answer:
            'Yes, comfortably. Where it really earns its keep is on demanding initiatives that stretch over weeks and require steady continuity.',
        },
        {
          id: 'models',
          question: 'Which models does it welcome?',
          answer:
            'Everything across the spectrum. Flagship options gain breathing room for deep reasoning, while compact ones gain the discipline to deliver reliably.',
        },
        {
          id: 'when',
          question: 'When can I use it?',
          answer:
            'Access starts with the preview in January/February 2027. Subscribers on this page receive the announcement first.',
        },
        {
          id: 'connect',
          question: 'Does it connect with what I already use?',
          answer:
            'Yes. Built native inside and open along the rim, it links straight into your existing tools and repositories by design.',
        },
      ],
    },
    closing: {
      titleLead: 'The native agent era is ',
      titleItalic: 'coming.',
      body: 'Leave your email to follow the preview.',
      emailLabel: 'Your email',
      emailPlaceholder: 'you@domain.com',
      submit: 'I want to follow',
      errorEmpty: 'Enter your email before continuing.',
      errorInvalid: 'Please check the email format entered.',
      confirmationTitle: 'Thank you for following Evolith.',
      confirmationBody:
        'This confirmation is visual only. No email was sent or stored on a server.',
      changeEmail: 'Back',
      signature: 'Evolve the harness.',
      imageAlt:
        'Diagram of a central monolith beneath a crimson eclipse.',
    },
    footer: {
      signature: 'Evolve the harness.',
      credit: 'Created by Kelvin Oliveira',
      lockupAlt: 'EVOLITH',
      socialLabel: 'Contact links',
      linkedinAria: 'LinkedIn',
      emailAria: 'Contact email',
      githubAria: 'GitHub',
      xAria: 'X',
    },
  },
};
