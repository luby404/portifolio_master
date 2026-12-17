import Button from "../components/Button";
import Icons from "../components/Icons";
import { ScrollReveal } from "../components/ScrollReveal";

export default function Hero() {
    return (
        <section className="w-full h-screen flex flex-col gap-3 items-center justify-center p-5 bg_app">

            <ScrollReveal>

                <div className="w-ful max-w-4xl mx-auto flex flex-col justify-between items-center gap-4 text-center">
                    <div className="font-extrabold text-7xl md:text-7xl text-primary">
                        <span>Ricardo Cayoca</span>
                    </div>
                    <div className="">
                        <span>Back-end Developer | Software Architecture & System Design</span>
                    </div>
                    <p className="text-md text-gray-400">
                        Mais do que escrever código, preocupo-me com arquitetura,
                        modelação de bases de dados, design de APIs,
                        performance e manutenção — criando soluções preparadas para crescer.
                    </p>
                    <div className="flex item-center gap-3 justify-center">
                        <a href="#footer">
                            <Button>
                                <span>Fale comigo</span>
                            </Button>
                        </a>
                        <a href="#projetos">
                            <Button line={true}>
                                <span>Ver projectos</span>
                            </Button>
                        </a>
                    </div>
                    <Icons />
                </div>
            </ScrollReveal>

        </section>
    )
}