import Badge from "./Badge"

import { habilidades } from "../utils/data"
import { ScrollReveal } from "./ScrollReveal"

export default function Habilidades() {


    return (
        <section className="flex flex-col gap-2.5">

            {
                habilidades.map((el, index) => {
                    return (
                        <ScrollReveal x={200}>

                            <div className="flex flex-col gap-1.5" key={index}>
                                <span className="text-sm font-bold">{el[0]}</span>
                                <div className="flex items-start gap-2 flex-wrap">
                                    {
                                        el[1].map((k, i) => {
                                            return (
                                                <Badge key={i}>
                                                    <span>{k}</span>
                                                </Badge>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        </ScrollReveal>
                    )
                })
            }

        </section>
    )
}