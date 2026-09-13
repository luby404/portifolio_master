import "./projetos.css"
import { useEffect, useState } from "react"

export default function Projetos() {

    const projetosData = [
        {
            img: "tchova_img.png",
            title: "Tchova",
            categoria: "SaaS / Gestão Financeira",
            descricao: "Aplicação web para pequenos negócios controlarem entradas, saídas e fluxo de caixa diário, substituindo controles manuais em cadernos e planilhas.",
            resultado: "Ajuda empreendedores a terem maior controlo financeiro e reduzirem erros no acompanhamento das movimentações.",
            github: "",
            link: "https://tchova.pythonanywhere.com/",
            tecnologias: ["Python", "Flask", "SQLite", "JavaScript"],
            funcionalidades: ["Arquitetura MVC", "Gestão de fluxo de caixa", "Autenticação", "Modelação de dados"]
        },
        {
            img: "scl.png",
            title: "Controle de Lucro",
            categoria: "Sistema Empresarial",
            descricao: "Sistema web para pequenos negócios (ex: cantinas) controlarem o lucro das suas vendas de forma simples: cadastra os produtos com preço de compra e venda, regista as vendas, e o sistema calcula automaticamente quanto entrou de dinheiro e quanto foi de lucro.",
            resultado: "Centraliza operações comerciais e facilita o acompanhamento do faturamento e do lucro.",
            github: "https://github.com/luby404/controle_lucro",
            link: "",
            tecnologias: ["Python", "Flask", "Peewee ORM", "Git", "Uv"],
            funcionalidades: ["Arquitetura MVT", "Cálculo de faturamento e lucro", "Gestão de vendas", "Modelação de banco de dados"]
        },
        {
            img: "sgv.png",
            title: "SGVS — IyaSoft",
            categoria: "Sistema Empresarial",
            descricao: "Sistema de gestão comercial para pequenas empresas, permitindo controlar produtos, fornecedores, vendas, estoque e relatórios operacionais.",
            resultado: "Centraliza operações comerciais e facilita o acompanhamento das vendas e do estoque.",
            github: "https://github.com/luby404/SGV-sistema-gest-o-venda",
            link: "https://sgve.onrender.com/",
            tecnologias: ["Python", "Flask", "FastAPI", "React"],
            funcionalidades: ["Arquitetura MVC", "API REST", "Gestão de estoque", "Gestão de vendas", "Modelação de banco de dados"]
        },
        {
            img: "propinangola.png",
            title: "PropinAngola",
            categoria: "Plataforma Digital",
            descricao: "Plataforma digital criada para conectar estudantes, instituições e apoiadores, facilitando processos de apoio financeiro académico e acompanhamento de estudantes.",
            resultado: "Cria uma ponte entre estudantes e pessoas ou organizações interessadas em apoiar a educação.",
            github: "",
            link: "https://propinangola.org/",
            tecnologias: ["Python", "Flask", "Redis", "JavaScript"],
            funcionalidades: ["Arquitetura web", "Sistema de autenticação", "Integração de pagamentos", "Cache e sessões", "Gestão de ficheiros"]
        },
        {
            img: "gestao_pedidos.png",
            title: "SGP Restaurante",
            categoria: "Sistema de Gestão",
            descricao: "Sistema de gestão para restaurantes com controle de mesas, pedidos, estoque e vendas. Inclui cardápio digital para reduzir erros nos pedidos e melhorar o atendimento.",
            resultado: "Melhora o fluxo de atendimento e facilita o controlo das operações do restaurante.",
            github: "",
            link: "https://sgrestaurante.onrender.com/",
            tecnologias: ["Python", "Flask", "JavaScript", "HTML/CSS"],
            funcionalidades: ["Arquitetura MVC", "Gestão de pedidos", "Gestão de mesas", "Gestão de estoque", "Cardápio digital", "Atualização de estados"]
        },
        {
            img: "webevent.png",
            title: "WebEvent",
            categoria: "API / Developer Tool",
            descricao: "Ferramenta para testes e depuração de webhooks em tempo real. Permite receber eventos, visualizar payloads e validar integrações durante o desenvolvimento de APIs.",
            resultado: "Ajuda developers a testarem integrações e identificarem problemas rapidamente.",
            github: "",
            link: "https://webevent.pythonanywhere.com/",
            tecnologias: ["Python", "Flask", "HTML"],
            funcionalidades: ["Integração de webhooks", "Recepção de eventos HTTP", "Inspeção de payloads", "Debug de APIs", "Processamento de eventos"]
        },
        {
            img: "saas_cardapio.png",
            title: "Cardápio Digital",
            categoria: "SaaS / Restaurante",
            descricao: "Plataforma de cardápio digital para restaurantes, permitindo atualizar produtos e preços em tempo real através de QR Code.",
            resultado: "Reduz custos com impressões e melhora a experiência do cliente durante o atendimento.",
            github: "",
            link: "",
            tecnologias: ["Python", "FastAPI", "React"],
            funcionalidades: ["Arquitetura SaaS", "Cardápio via QR Code", "Gestão de produtos", "Atualização em tempo real"]
        }
    ]

    const num = projetosData.length

    const [index, setIndex] = useState(0)
    const projeto = projetosData[index]

    function nextProjeto() {
        setIndex((prev) => (prev + 1 >= num ? 0 : prev + 1))
    }

    function previousProjeto() {
        setIndex((prev) => (prev - 1 < 0 ? num - 1 : prev - 1))
    }

    return (
        <div className="projetos" id="projetos">

            <div className="content_projetos column">

                <div className="row">
                    <span className="text_float">
                        {projeto.categoria}
                    </span>
                </div>

                <div className="column" aria-live="polite">

                    <div className="row">

                        <h3>
                            {projeto.title}
                        </h3>

                        <div className="row2">

                            <span className="text_projeto_indicador">
                                {index + 1} / {num}
                            </span>

                            <button
                                className="button"
                                onClick={previousProjeto}
                                aria-label="Projeto anterior"
                            >
                                <i className="ri-arrow-left-line"></i>
                            </button>

                            <button
                                className="button"
                                onClick={nextProjeto}
                                aria-label="Próximo projeto"
                            >
                                <i className="ri-arrow-right-line"></i>
                            </button>

                        </div>

                    </div>

                    <p className="text_desc">
                        {projeto.descricao}
                    </p>

                    <p className="text_desc">
                        <strong>Resultado:</strong> {projeto.resultado}
                    </p>

                </div>

                <div className="projetos_view">
                    <img
                        src={`/img/${projeto.img}`}
                        alt={`Captura de tela do projeto ${projeto.title}`}
                    />
                </div>

                <div className="column projeto_tags_grupo">
                    <span className="text_tags_titulo">Tecnologias</span>
                    <div className="row2">
                        {projeto.tecnologias.map((el, i) => (
                            <div key={i} className="text_projeto_card_stack">
                                {el}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="column projeto_tags_grupo">
                    <span className="text_tags_titulo">Funcionalidades</span>
                    <div className="row2">
                        {projeto.funcionalidades.map((el, i) => (
                            <div key={i} className="text_projeto_card_feature">
                                {el}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="row2">

                    {projeto.github &&
                        <a
                            href={projeto.github}
                            target="_blank"
                            rel="noreferrer"
                            className="button button2"
                        >
                            <i className="ri-github-fill"></i>
                            <span>Ver Repositório</span>
                        </a>
                    }

                    {projeto.link &&
                        <a
                            href={projeto.link}
                            target="_blank"
                            rel="noreferrer"
                            className="button button2"
                        >
                            <i className="ri-earth-fill"></i>
                            <span>Ver Projeto</span>
                        </a>
                    }

                </div>

            </div>

        </div>
    )
}