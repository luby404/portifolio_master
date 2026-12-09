import Experiencia from "../sections/Experienca";
import Footer from "../sections/Footer";
import Hero from "../sections/Hero";
import Projectos from "../sections/Projectos";
import Step from "../sections/Setp";
import Sobre from "../sections/Sobre";

export default function Index() {
    return (
        <section className="flex flex-col w-full h-f overflow-auto">
            <Hero />
            <Sobre />
            <Projectos />
            <div className="flex flex-col gap-1.5">
                <div className="w-full max-w-5xl mx-auto flex items-start justify-around max-md:flex-col">
                    <Step />
                    <Experiencia />
                </div>
            </div>
            <Footer />
        </section>
    )
}