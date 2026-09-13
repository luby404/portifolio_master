import "./depoimentos.css"
import { ScrollReveal } from "../../components/ScrollReveal"

export default function Depoimentos() {

    // Apenas depoimentos reais de clientes/projetos concluídos.
    // Adicionar novos itens aqui à medida que forem coletados.
    const depoimentos = [
        {
            nome: "Ali",
            cargo: "Dono — Cantina",
            projeto: "Controle de Lucro",
            texto: "Eu tinha um problema que era controlar o lucro na minha cantina. Ele entendeu a minha dor e deu uma solução eficiente, sem dor de cabeça.",
        }
    ]

    if (depoimentos.length === 0) return null

    return (
        <div className="depoimentos" id="depoimentos">

            <ScrollReveal>

                <div className="content_depoimentos column">

                    <div className="row">
                        <span className="text_float">Confiança</span>
                    </div>

                    <h3>O que dizem sobre meu trabalho</h3>

                    <div className="lista_depoimentos row2">
                        {depoimentos.map((dep, i) => (
                            <div className="depoimento_card column" key={i}>
                                <i className="ri-double-quotes-l"></i>
                                <p className="text_desc">{dep.texto}</p>
                                <div className="depoimento_autor">
                                    <strong>{dep.nome}</strong>
                                    <span className="text_desc">{dep.cargo}</span>
                                    <span className="text_desc_muted">Projeto: {dep.projeto}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </ScrollReveal>

        </div>
    )
}