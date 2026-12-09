import Habilidades from "../components/Habilidades";
import { ScrollReveal } from "../components/ScrollReveal";

export default function Sobre() {
    return (
        <section className="
        w-full min-h-96 flex flex-col gap-3 items-center justify-center p-5 md:p-20
        bg-primary-foreground
        ">

            <div className="flex max-w-4xl w-full flex-col gap-3">
                <h1>Sobre</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-start justify-between">

                    <ScrollReveal>
                        <div className=" rounded-3xl overflow-hidden h-full">
                            <img src="imgs/eu.png" className="h-fit rounded-3xl" alt="" />
                        </div>
                    </ScrollReveal>

                    <ScrollReveal x={100}>
                        <div className="flex items-start flex-col gap-3 p-5 rounded-md w-full max-w-xl">

                            <p className="text-sm">
                                Sou Ricardo Cayoca, Desenvolvedor Full-stack com foco em Back-end.
                                Transformo ideias e necessidades de negócio em aplicações robustas, escaláveis e bem estruturadas.
                                Trabalho principalmente com Django, FastAPI e Flask, com experiência prática em front-end (React, Nextjs)
                                quando o projeto exige entrega completa do zero.
                            </p>
                            <div className="border w-full"></div>

                            <Habilidades />



                        </div>
                    </ScrollReveal>

                </div>
            </div>

        </section>
    )
}