import { useState } from "react"
import Circle from "../components/Circle"

import { experienca } from "../utils/data"
import { ScrollReveal } from "../components/ScrollReveal"

export default function Experiencia() {

    const [esperienc, s] = useState(experienca)

    return (
        <section className="w-full min-h-96 flex flex-col gap-3 items-start  p-5">

            <div className="flex flex-col gap-4 w-full max-w-5xl mx-auto">
                <div className="flex flex-col gap-1">
                    <span className="text-3xl font-bold">Experiência</span>
                    <p className="text-sm">Um pouco da minha Jornada como Desenvolvedor</p>
                </div>

                <div className="border-l-2 flex flex-col gap-10">

                    {
                        esperienc.map((v, k) => {
                            return (
                                <div className="relative pl-5 flex flex-col gap-2.5">
                                    <Circle />
                                    <ScrollReveal>
                                        <div>
                                            <span className="font-bold text-xl">{v.title}</span>
                                            <p className="text-sm text-primary">{v.data}</p>
                                        </div>
                                    </ScrollReveal>
                                    <div className="flex flex-col gap-2.5">
                                        {
                                            v.res.map((i, ii) => {
                                                return (
                                                    <ScrollReveal x={-150}>
                                                        <div key={ii} className="flex items-center gap-2 text-sm">
                                                            <div className="w-1 h-1 bg-primary rounded-full"></div>
                                                            <span>{i}</span>
                                                        </div>
                                                    </ScrollReveal>
                                                )
                                            })
                                        }
                                    </div>
                                </div>
                            )
                        })
                    }

                </div>
            </div>

        </section>
    )
}