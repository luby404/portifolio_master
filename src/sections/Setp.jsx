import BoxStep from "../components/BoxStep";

export default function Step() {
    return (
        <section className="w-full p-4 min-w-3/5">


            <div className="flex flex-col gap-4 py-5">
                <div className="flex flex-col gap-1">
                    <span className="text-3xl font-bold">Como eu Trabalho</span>
                    <p className="text-sm">Passo a Passo de como eu transformo ideas ém realidade</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <BoxStep />
                    <BoxStep />
                    <BoxStep />
                    <BoxStep />
                    <BoxStep />


                </div>

            </div>

        </section>
    )
}