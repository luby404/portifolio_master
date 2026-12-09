import Button from "../components/Button";

export default function Footer() {
    return (
        <section className="w-full flex flex-col gap-10 p-3">

            <div className="w-full mx-auto max-w-5xl py-10 bg-emerald-950 px-20 max-md:p-4  rounded-md flex flex-col gap-4 justify-start items-start">
                <span className="text-2xl font-bold">Tens um sistema para construir?</span>
                <p className="text-sm opacity-80">Escreve-me com o que precisas e respondo o mais rápido possível.</p>

                <div className="flex items-start gap-3 justify-start flex-wrap w-full">
                    <Button>
                        <i className="ri-whatsapp-fill"></i>
                        <span>Whatsapp</span>
                    </Button>
                    <Button line={true}>
                        <i className="ri-phone-line"></i>
                        <span>Ligar</span>
                    </Button>
                    <Button line={true}>
                        <i className="ri-mail-line"></i>
                        <span>Email</span>
                    </Button>
                    <Button line={true}>
                        <i className="ri-facebook-fill"></i>
                        <span>Facebook</span>
                    </Button>
                    
                </div>
            </div>


            <footer className="border-t-2 p-2 min-h-32 flex items-center">

                <div className="flex items-center text-sm w-full justify-between max-w-5xl mx-auto">
                    <span>Ricardo Cayoca, Luanda, Angola</span>
                    <span>© 2026 Todos os direitos reservados.</span>
                </div>

            </footer>

        </section>
    )
}