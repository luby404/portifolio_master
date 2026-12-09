import BoxStep from "../components/BoxStep";
import { stepworkData } from "../utils/data.js";

export default function Step() {

    return (
        <section className="w-full p-4 min-w-3/5">


            <div className="flex flex-col gap-4 py-5">
                <div className="flex flex-col gap-1">
                    <span className="text-3xl font-bold">Como eu Trabalho</span>
                    <p className="text-sm">
                        Do primeiro contacto à produção, este é o processo que sigo em cada projeto e o que entrego em cada etapa.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {
                        stepworkData.map((data, index)=>{
                            return (
                                <BoxStep data={data} index={index} />
                            )
                        })
                    }

                </div>

            </div>

        </section>
    )
}