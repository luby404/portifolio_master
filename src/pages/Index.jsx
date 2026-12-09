import Experiencia from "../sections/Experienca";
import Footer from "../sections/Footer";
import Hero from "../sections/Hero";
import Projectos from "../sections/Projectos";
import Sobre from "../sections/Sobre";

export default function Index(){
    return (
        <section className="flex flex-col w-full h-f overflow-auto">
            <Hero />
            <Sobre />
            <Projectos />
            <Experiencia />
            <Footer />
        </section>
    )
}