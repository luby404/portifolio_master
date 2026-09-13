import "./experiencia.css"
import { ScrollReveal } from "../../components/ScrollReveal"

export default function Experiencia() {

    const experiencias = [
        {
            cargo: "Programador Web",
            empresa: "Propinangola",
            periodo: "Out 2025 — atual", // ajustar se necessário
            descricao: "Plataforma de apadrinhamento de propinas, conectando padrinhos a estudantes para financiamento de mensalidades escolares.",
            responsabilidades: [
                "Responsável pela arquitetura, modelagem de dados, front-end e back-end da plataforma (ciclo completo)",
                "Desenvolvimento com Flask, Peewee, Redis e Celery (processamento assíncrono e filas de tarefas)",
                "Integração com API de pagamentos",
                "Configuração de ambiente com Docker",
                "Versionamento com Git/GitHub"
            ],
            link: "https://propinangola.org/"
        }
    ]

    return (
        <div className="experiencia" id="experiencia">

            <ScrollReveal>

                <div className="content_experiencia column">

                    <div className="row">
                        <span className="text_float">Trajetória</span>
                    </div>

                    <h3>Experiência Profissional</h3>

                    <div className="lista_experiencias column">
                        {experiencias.map((exp, i) => (
                            <div className="experiencia_card" key={i}>

                                <div className="row experiencia_header">
                                    <div className="column">
                                        <strong>{exp.cargo}</strong>
                                        <span className="text_desc">{exp.empresa}</span>
                                    </div>
                                    <span className="text_periodo">{exp.periodo}</span>
                                </div>

                                <p className="text_desc">{exp.descricao}</p>

                                <ul className="lista_responsabilidades">
                                    {exp.responsabilidades.map((item, j) => (
                                        <li key={j}>{item}</li>
                                    ))}
                                </ul>

                                {exp.link && (
                                    <a
                                        href={exp.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="button button2"
                                    >
                                        <i className="ri-earth-fill"></i>
                                        <span>Ver Plataforma</span>
                                    </a>
                                )}

                            </div>
                        ))}
                    </div>

                </div>

            </ScrollReveal>

        </div>
    )
}