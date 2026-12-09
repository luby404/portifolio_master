export default function BoxStep(){
    return (
        <div className="border p-4 rounded-2xl min-h-32 flex flex-col gap-3 hover:border-primary hover:scale-105 transition-transform" >

            <div className="bg-primary w-7 h-7 rounded-full flex items-center justify-center text-secondary font-bold">
                <span>1</span>
            </div>

            <span className="font-bold">
                <span>Levantamento de Requisitos</span>
            </span>
            <div className="text-sm opacity-75">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam deleniti sequi, dolore odit tenetur laudantium?</p>
            </div>

        </div>
    )
}