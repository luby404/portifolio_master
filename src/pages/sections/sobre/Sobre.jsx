import "./sobre.css"

import ricardo from "../../../assets/ricardo2.png"
import { ScrollReveal } from "../../components/ScrollReveal"

export default function Sobre() {

    // Stack organizada por categoria — mais fácil de escanear que uma lista solta
    const stacks = {
        "Back-end": ["Python", "Django", "FastAPI", "Flask", "SQLAlchemy", "Peewee"],
        "Banco de Dados": ["PostgreSQL", "MySQL", "Redis"],
        "Front-end (complementar)": ["JavaScript", "React", "HTML", "CSS"],
        "Arquitetura & Padrões": ["API Design", "Database Modeling", "MVC", "MVT", "cache Aside pattern", "transactional outbox pattern"],
        "Ferramentas": ["Git", "Docker"],
    }

    return (
        <div className="sobre" id="sobre">

            <ScrollReveal>

                <div className="content_sobre">

                    <div className="center column">
                        <span className="text_float">Back-end Developer</span>
                    </div>

                    <div className="row_app">

                        <div className="banner column">
                            <img src={ricardo} alt="Ricardo Cayoca" />
                        </div>

                        <div className="infos column">

                            <p className="text_sobre">
                                Sou Ricardo Cayoca, Desenvolvedor Back-end com foco em Python.
                                Transformo ideias e necessidades de negócio em aplicações robustas,
                                escaláveis e bem estruturadas. Trabalho principalmente com
                                Django, FastAPI e Flask, com experiência prática em front-end
                                (React) quando o projeto exige entrega completa do zero.
                            </p>

                            <p className="text_sobre">
                                Mais do que escrever código, preocupo-me com arquitetura,
                                modelação de bases de dados, design de APIs, performance e manutenção —
                                criando soluções preparadas para crescer.
                            </p>

                            <hr />

                            {Object.entries(stacks).map(([categoria, items]) => (
                                <div className="stack_categoria column" key={categoria}>
                                    <span className="stack_categoria_titulo">{categoria}</span>
                                    <div className="row2">
                                        {items.map((el, index) => (
                                            <span key={index} className="text_sobre_card">{el}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            <hr />

                            <div className="row2">
                                <a href="#contato" className="button button2">
                                    <span>Vamos Conversar</span>
                                </a>
                                <a href="cv_ricardo_cayoca.pdf" download={true} className="button">
                                    <span>Baixar CV</span>
                                </a>
                            </div>

                        </div>

                    </div>

                </div>
            </ScrollReveal>

        </div>
    )
}