import { ScrollReveal } from "../../components/ScrollReveal"
import "./home.css"

import develop_img from "../../../assets/develop_header.svg"
import Habilidades from "../habilidades/Habilidades"

export default function Home() {
    return (
        <ScrollReveal>

            <div className="home" id="home">
                <div className="column infos_hero">

                    <span className="text-app text_float">Olá, eu sou</span>
                    <strong className="name_user">Ricardo Cayoca</strong>
                    <span className="text-app text-color text_p">
                        Software Developer, especializado na construção de aplicações escaláveis desde a sua concepção.

                    </span>


                    <ScrollReveal>

                        <div className="row2 center">

                            <a href="#projetos" className="button">
                                <span>Ver Projetos</span>
                            </a>
                            <a href="#contato" className="button button2">
                                <span>Vamos Conversar</span>
                            </a>

                        </div>
                    </ScrollReveal>

                </div>
                <div className="banner_hero">
                    <img src={develop_img} alt="" />
                </div>

            </div>
        </ScrollReveal>
    )
}