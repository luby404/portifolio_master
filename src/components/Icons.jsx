export default function Icons() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center gap-3">

                <a href="" className="flex items-center gap-1.5 text-md hover:text-primary">
                    <i className="ri-mail-line"></i>
                    <span className="text-sm">Email</span>
                </a>
                <a href="" className="flex items-center gap-1.5 text-md hover:text-primary">
                    <i className="ri-github-line"></i>
                    <span className="text-sm">GitHub</span>
                </a>
                <a href="" className="flex items-center gap-1.5 text-md hover:text-primary">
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