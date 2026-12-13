import Habilidades from "../components/Habilidades";
import { ScrollReveal } from "../components/ScrollReveal";

export default function Sobre() {
    return (
        <section className="
        w-full min-h-96 flex flex-col gap-3 items-center justify-center p-5 md:p-20
        bg-primary-foreground
        ">

            <div className="flex max-w-4xl w-full flex-col gap-10">
                <div className="flex flex-col text-center gap-2.5">
                    <h1 className="text-3xl font-bold">Sobre mim</h1>
                    <p>
                        Python, Django, Flask e FastAPI. APIs, integrações e sistemas em produção, do modelo de dados ao servidor
                    </p>

                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-start justify-between">

                    <ScrollReveal>
                        <div className=" rounded-3xl overflow-hidden h-full">
                            <img src="imgs/eu.png" className="h-fit rounded-3xl" alt="" />
                        </div>
                    </ScrollReveal>

                    <ScrollReveal x={100}>
                        <div className="flex items-start flex-col gap-3 p-5 rounded-md w-full max-w-xl">

                            <p className="text-sm">
                                Sou Ricardo Cayoca, desenvolvedor de software especializado em back-end, com mais de 6 anos de experiência em Python.
                                Tenho experiência no desenvolvimento de APIs, integração de serviços, modelação de bases de dados e implementação de sistemas em produção. Trabalho principalmente com Django, Flask e FastAPI, com atenção especial à arquitetura, desempenho, organização e manutenção do software.
                                Também tenho experiência com React e Next.js, permitindo-me desenvolver soluções completas quando necessário.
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