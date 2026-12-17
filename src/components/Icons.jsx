export default function Icons() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center gap-3">

                <a href="tel:+244931617941" className="flex items-center gap-1.5 text-md hover:text-primary">
                    <i className="ri-phone-line"></i>
                    <span className="text-sm">Ligar</span>
                </a>
                <a href="https://github.com/luby404/" target="_blank" className="flex items-center gap-1.5 text-md hover:text-primary">
                    <i className="ri-github-line"></i>
                    <span className="text-sm">GitHub</span>
                </a>
                <a href="https://wa.me/+244931617941" target="_blank" className="flex items-center gap-1.5 text-md hover:text-primary">
                    <i className="ri-whatsapp-line"></i>
                    <span className="text-sm">Whatsapp</span>
                </a>

            </div>
            <div className="flex flex-col gap-1">
                <span className="text-sm">Rolar</span>
                <div className="animate-bounce">
                    <i className="ri-arrow-down-line"></i>
                </div>
            </div>
        </div>
    )
}