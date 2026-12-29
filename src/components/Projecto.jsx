import Badge from "./Badge";
import Button from "./Button";
import { projectosData } from "../utils/data";
import { useState, useEffect } from "react";

export default function Projecto() {
    const [index, setIndex] = useState(0);
    const [loadedSrc, setLoadedSrc] = useState(null);

    const total = projectosData.length;
    const view = projectosData[index]; // não precisa de estado nem de useEffect
    const src = `/imgs/${view.img}`;
    const loaded = loadedSrc === src;

    const mudar = (passo) => setIndex((i) => (i + passo + total) % total);

    // pré-carrega a imagem anterior e a seguinte
    useEffect(() => {
        [index - 1, index + 1].forEach((i) => {
            const img = new Image();
            img.src = `/imgs/${projectosData[(i + total) % total].img}`;
        });
    }, [index, total]);

    return (
        <div className="min-h-52 rounded-sm overflow-hidden w-full relative">
            <div className="p-3 flex flex-col gap-2.5">
                <div className="flex items-center gap-1.5 absolute top-0 right-0">
                    <Button className="rounded-full" line={true} onClick={() => mudar(-1)}>
                        <i className="ri-arrow-left-line"></i>
                    </Button>
                    <Button className="rounded-full" line={true} onClick={() => mudar(1)}>
                        <i className="ri-arrow-right-line"></i>
                    </Button>
                </div>

                <div className="w-full max-w-4/5 md:max-w-3/5 flex flex-col gap-1.5">
                    <span className="font-bold text-xl">{view.title}</span>
                    <p className="text-xs">{view.descricao}</p>
                </div>

                <div className={`aspect-video rounded-xl overflow-hidden ${loaded ? "" : "animate-pulse bg-gray-500/20"}`}>
                    <img
                        key={src}
                        src={src}
                        alt={view.title}
                        onLoad={() => setLoadedSrc(src)}
                        className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
                    />
                </div>

                <div className="flex flex-wrap items-center gap-2 p-2">
                    {view.tecnologias.map((v) => (
                        <Badge key={v}>
                            <span>{v}</span>
                        </Badge>
                    ))}
                </div>

                <a href={view.link} target="_blank" rel="noreferrer">
                    <Button>
                        <span>Ver Projecto</span>
                    </Button>
                </a>
            </div>
        </div>
    );
}