
const habilidades = [
    [
        "Linguagens e frameworks",
        ["Python", "Django", "Flask", "FastAPI"]
    ],
    [
        "Bases de dados e modelação",
        ["PostgreSQL", "SQLite", "Redis", "Modelação de dados"]
    ],
    [
        "APIs e integrações",
        [
            "APIs REST",
            "Integração com PSP",
            "Autenticação de APIs",
            "Webhooks",
            "Celery",
            "Processamento distribuído",
            "Transaction Outbox"
        ]
    ],
    [
        "Testes e arquitetura",
        ["TDD", "pytest", "Padrões de projeto", "MVC", "MVT"]
    ],
    [
        "Front-end",
        ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "JavaScript"]
    ],
    [
        "Infraestrutura e ferramentas",
        [
            "Git",
            "GitHub",
            "Docker",
            "Docker Compose",
            "Linux",
            "VPS",
            "NGINX",
            "Monitorização"
        ]
    ]
];


const experienca = [
    {
        title: "Desenvolvedor Full-Stack, IyaPay",
        data: "Projeto SaaS, Setembro de 2026 até ao presente", 
        res: [
            "Desenvolvi o backend e o frontend da plataforma de pagamentos com Django e Tailwind CSS.",
            "Criei a API para geração de cobranças e acompanhamento do estado dos pagamentos.",
            "Implementei a gestão de chaves de API, permitindo criar, ativar e desativar credenciais de integração.",
            "Implementei webhooks para notificar automaticamente as mudanças de estado dos pagamentos.",
            "Utilizei Celery e Redis para o processamento assíncrono e distribuído de tarefas.",
            "Desenvolvi o fluxo de pedidos de saque e o cálculo automático da taxa de 3% por pagamento."
        ]
    },
    {
        title: "Desenvolvedor Full-Stack, PropinaAngola",
        data: "Contrato, outubro de 2025 a dezembro de 2026",
        res: [
            "Desenvolvi e mantive o backend e o frontend da plataforma.",
            "Analisei a documentação técnica do PSP e implementei a integração com a API de pagamentos bancários.",
            "Implementei a autenticação na API do PSP e a geração de cobranças para apoio a estudantes, doações e inscrições.",
            "Desenvolvi relatórios de pagamentos e funcionalidades de exportação de dados para CSV.",
            "Implementei autenticação e controlo de permissões na plataforma.",
            "Configurei e administrei o servidor VPS com NGINX e implementei mecanismos de monitorização."
        ]
    },
    {
        title: "Desenvolvedor Full-Stack, Vitrine",
        data: "Freelancer, novembro a dezembro de 2026",
        res: [
            "Desenvolvi a plataforma, desde a interface até à lógica de negócio no backend.",
            "Modelei a base de dados e configurei o PostgreSQL.",
            "Estruturei a aplicação utilizando o padrão MVT do Django.",
            "Implementei os mecanismos de autenticação, gestão de utilizadores e controlo de permissões."
        ]
    },
    {
        title: "Desenvolvedor Full-Stack, Tchova",
        data: "Projeto SaaS, março a maio de 2025",
        res: [
            "Desenvolvi a aplicação web, incluindo o backend e o frontend.",
            "Modelei a base de dados e implementei a persistência de dados com SQLite.",
            "Estruturei a aplicação utilizando o padrão MVC.",
            "Implementei funcionalidades de gestão de entradas, saídas e acompanhamento do fluxo de caixa.",
            "Implementei autenticação e administração do sistema em produção."
        ]
    }
];


const projectosData = [
    {
        img: "iyapay.png",
        title: "IyaPay",
        descricao: "Plataforma de pagamentos que permite a programadores e empreendedores criar cobranças por API e acompanhar cada pagamento até à confirmação, sem verificação manual. Inclui gestão de chaves de API, notificações por webhooks e pedidos de saque.",
        link: "", 
        tecnologias: ["Python", "Django", "Tailwind CSS", "Celery", "Redis", "REST API", "Webhooks", "MVC", "Processamento distribuído"]
    },
    {
        img: "propinangola.png",
        title: "PropinaAngola",
        descricao: "Plataforma digital que conecta estudantes, instituições e apoiadores, facilitando processos de apoio financeiro académico e acompanhamento de estudantes. Inclui integração com serviços de pagamento bancário, geração de cobranças e gestão de relatórios de pagamentos.",
        link: "https://propinangola.org/",
        tecnologias: ["Python", "Flask", "Redis", "JavaScript", "APIs REST", "Integração com PSP", "CSV"]
    },
    {
        img: "tchova.png",
        title: "Tchova",
        descricao: "Aplicação SaaS de gestão financeira para pequenos negócios. Permite registar entradas e saídas, acompanhar o fluxo de caixa diário e consultar relatórios financeiros, substituindo os controlos manuais em cadernos e planilhas.",
        link: "https://tchova.pythonanywhere.com/",
        tecnologias: ["Python", "Flask", "SQLite", "JavaScript", "HTML", "CSS"]
    },
    {
        img: "vitrine.png",
        title: "Vitrine",
        descricao: "Plataforma que aproxima estudantes universitários de empresas e profissionais. Permite que professores e profissionais apresentem estudantes que consideram preparados para oportunidades de estágio, trabalho freelancer e contratação.",
        link: "https://cambala.pythonanywhere.com/",
        tecnologias: ["Python", "Django", "PostgreSQL", "MVT", "Tailwind CSS", "HTML", "JavaScript"]
    },
    {
        img: "biscan.png",
        title: "BIScan",
        descricao: "API desenvolvida para extrair e estruturar automaticamente informações de Bilhetes de Identidade angolanos a partir de imagens. O projeto explora conceitos de System Design, arquitetura de software, Domain-Driven Design (DDD) e Clean Code, com foco na separação de responsabilidades e manutenção.",
        link: "https://biscan.vercel.app/",
        tecnologias: ["Python", "Flask", "Pillow", "pyzbar", "Pydantic", "REST API", "DDD", "Clean Code", "System Design"]
    },
    {
        img: "buka.png",
        title: "Buka",
        descricao: "Sistema de gestão de propinas desenvolvido com Django, com painel administrativo e portal do estudante para consultar o histórico de propinas pagas.",
        link: "",
        tecnologias: ["Python", "Django", "HTML5", "CSS3", "Tailwind CSS", "SQLite", "PostgreSQL"]
    }
];


const stepworkData = [
    {
        title: "Entender o problema",
        text: "Começo por compreender o objetivo do projeto, os utilizadores, as necessidades do negócio e as restrições existentes. Antes de escolher tecnologias, procuro perceber o problema que precisa de ser resolvido."
    },
    {
        title: "Planear e desenhar",
        text: "Defino a arquitetura da solução, modelo os dados, organizo as responsabilidades do sistema e desenho os contratos das APIs e o funcionamento das funcionalidades antes de avançar para a implementação."
    },
    {
        title: "Desenvolver",
        text: "Implemento a solução de ponta a ponta, com especial atenção à lógica de negócio, organização do backend, integração com a base de dados e comunicação com a interface."
    },
    {
        title: "Integrar e validar",
        text: "Integro serviços externos, APIs e outros componentes necessários. Verifico os fluxos da aplicação, valido os dados e procuro garantir que os diferentes componentes funcionam correctamente em conjunto."
    },
    {
        title: "Publicar",
        text: "Preparo o ambiente de produção, configuro o servidor, os serviços e o NGINX, e publico a aplicação para utilização real."
    },
    {
        title: "Acompanhar e evoluir",
        text: "Acompanho o funcionamento do sistema em produção, faço manutenção, corrijo problemas e implemento melhorias conforme surgem novas necessidades."
    }
];


export {
    habilidades,
    experienca,
    projectosData,
    stepworkData
};
