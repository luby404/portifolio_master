import Projecto from "../components/Projecto";

export default function Projectos() {
    return (
        <section className="p-4 min-h-80 flex flex-col items-center justify-center" id="projetos">

            <div className="w-full mx-auto max-w-5xl flex flex-col gap-3">

                <div className="flex flex-col gap-1.5 text-center">
                    <span className="text-3xl font-bold">Projetos</span>
                    <p className="text-sm opacity-80">Aplicações que desenvolvi de ponta a ponta, back-end e front-end. O back-end é onde passo mais tempo.</p>
                </div>

                <Projecto />


            </div>

        </section>
    )
}