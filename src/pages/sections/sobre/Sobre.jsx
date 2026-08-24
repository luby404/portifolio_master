import "./sobre.css"

import ricardo from "../../../assets/ricardo2.png"
import { ScrollReveal } from "../../components/ScrollReveal"

export default function Sobre() {

    const stacks_list = [
        "Software Developer",
        "API Design",
        "Microservices",
        "Database Modeling",
        "Python",
        "Django",
        "FastAPI",
        "Flask",
        "JavaScript",
        "React",
        "Node.js",
        "HTML",
        "CSS",
        "PostgreSQL",
        "MySQL",
        "Redis",
        "SQLAlchemy",
        "Peewee",
        "MVC",
        "DDD",
        "Git"
    ]

    return (
        <div className="sobre" id="sobre">

            <ScrollReveal>

                <div className="content_sobre">

                    <div className="center column">
                        <span className="text_float">Software Developer</span>
                    </div>

                    <div className="row_app">

                        <div className="banner column">

                            <img src={ricardo} alt="" />

                        </div>
                        <div className="infos column">
                            <div className="row2">

                            </div>

                            <p className="text_sobre">
                                Sou Ricardo Cayoca, Software Developer com foco em Back-end e experiência em
                                desenvolvimento Full-Stack.
                                Transformo ideias e necessidades de negócio em aplicações robustas,
                                escaláveis e bem estruturadas. Trabalho principalmente com
                                Python, Django, FastAPI e Flask, utilizando também JavaScript, React e tecnologias
                                modernas de desenvolvimento web.

                            </p>
                            <p className="text_sobre">
                                Mais do que escrever código, preocupo-me com arquitetura,
                                modelação de bases de dados, APIs, performance e manutenção,
                                criando soluções preparadas para crescer.
                            </p>

                            <hr />

                            <div className="row2">
                                {
                                    stacks_list.map((el, index) => {
                                        return (
                                            <span key={index} className="text_sobre_card">{el}</span>
                                        )
                                    })
                                }
                            </div>

                            <hr />

                            <div className="row2">
                                <a href="#contato" className="button button2">
                                    <span>Vamos Conversar</span>
                                </a>
                                <a href="cv_ricardo_cayoca.pdf" download={true} className="button">
                                    <span>Baixar cv</span>
                                </a>
                            </div>

                        </div>

                    </div>

                </div>
            </ScrollReveal>

        </div>
    )
}
