const habilidades = [
    [
        "Linguagens e frameworks",
        ["Python", "Django", "Flask", "FastAPI"]
    ],
    [
        "Bases de dados",
        ["PostgreSQL", "Redis", "Modelagem de dados"]
    ],
    [
        "Integrações e mensageria",
        ["APIs REST", "Webhooks", "Celery", "Processamento distribuído", "Transaction Outbox"]
    ],
    [
        "Testes e boas práticas",
        ["TDD", "pytest", "Padrões de projeto", "MVC"]
    ],
    [
        "Front-end",
        ["React", "Nextjs", "Tailwindcss", "HTML", "CSS", "JavaScript"]
    ],
    [
        "Infraestrutura e Ferramentas",
        ["Git", "GitHub", "Docker", "Docker Compose", "Linux", "VPS", "NGINX"]
    ]
]



const experienca = [
    {
        title: "Desenvolvedor Web, PropinaAngola",
        data: "Contrato, outubro 2025 a dezembro 2026",
        res: [
            "Modelei a arquitetura do sistema e desenvolvi a API.",
            "Integrei o sistema de pagamento bancário com a plataforma.",
            "Configurei o servidor VPS com NGINX e implementei a monitorização.",
            "Implementei autenticação e controlo de permissões.",
        ]
    },
    {
        title: "Desenvolvedor Full-Stack, Vitrine",
        data: "Freelancer, novembro a dezembro 2026",
        res: [
            "Modelei a base de dados e configurei o PostgreSQL.",
            "Estruturei a aplicação em arquitetura MVC.",
            "Implementei autenticação e controlo de permissões."
        ]
    },
    {
        title: "Desenvolvedor Full-Stack, Tchova",
        data: "SaaS, março a maio 2025",
        res: [
            "Modelei a base de dados e estruturei a aplicação em arquitetura MVC.",
            "Administrei o sistema em produção.",
        ]
    }
]


const projectosData = [

    {
        img: "vitrine.png",
        title: "Vitrine",
        descricao: "A Vitrine é uma plataforma que aproxima estudantes universitários de empresas e profissionais, permitindo que professores e profissionais apresentem talentos que consideram preparados para oportunidades no mercado de trabalho.",
        link: "https://cambala.pythonanywhere.com/",
        tecnologias: ["Python", "Django", "MVC", "Tailwindcss", "HTML", "MVT"],
    },
    {
        img: "tchova.png",
        title: "Tchova",
        descricao: "Aplicação web para pequenos negócios controlarem entradas, saídas e fluxo de caixa diário, substituindo controles manuais em cadernos e planilhas.",
        link: "https://tchova.pythonanywhere.com/",
        tecnologias: ["Python", "Flask", "SQLite", "JavaScript", "HTML", "CSS", "Cadastro de entradas e saida", "Relatórios", "Autenticação"],
    },
    {
        img: "propinangola.png",
        title: "PropinAngola",
        descricao: "Plataforma digital criada para conectar estudantes, instituições e apoiadores, facilitando processos de apoio financeiro académico e acompanhamento de estudantes.",
        link: "https://propinangola.org/",
        tecnologias: ["Python", "Flask", "Redis", "JavaScript"],
    }
]

export { habilidades, experienca, projectosData }