import Badge from "./Badge";
import Button from "./Button";

import { projectosData } from "../utils/data";
import { useState } from "react";
import { useEffect } from "react";

export default function Projecto() {

    var  [index, setIndex] = useState(1)
    const [view, setView]  = useState(projectosData[index])

    useEffect(()=>{
        setView(projectosData[index])
    }, [index])

    return (
        <div className="min-h-52 rounded-sm overflow-hidden w-full relative">

            <div className="p-3 flex flex-col gap-2.5">
                <div className="flex items-center gap-1.5 absolute top-0 right-0">

                    <Button className="rounded-full" line={true} onClick={()=>{
                        index--
                        if(index < 0) index = projectosData.length - 1
                        setIndex(index)
                    }}>
                        <i className="ri-arrow-left-line"></i>
                    </Button>
                    <Button className="rounded-full" line={true} onClick={()=>{
                        index++
                        if(index >= projectosData.length) index = 0
                        setIndex(index)
                    }}>
                        <i className="ri-arrow-right-line"></i>
                    </Button>
                </div>
                <div className="w-full max-w-4/5 md:max-w-3/5 flex flex-col gap-1.5">
                    <span className="font-bold text-xl">{view.title}</span>
                    <p className="text-xs">
                        {view.descricao}
                    </p>
                </div>
                <div className="rounded-xs overflow-hidden">
                    <img src={`imgs/${view.img}`} className="w-fit rounded-xl" alt="" />
                </div>
                <div className="flex flex-wrap items-center gap-2 p-2">
                    {
                        view.tecnologias.map((v, k) => {
                            return (
                                <Badge>
                                    <span>{v}</span>
                                </Badge>
                            )
                        })
                    }
                </div>
                <a href={view.link} target="_blank">
                    <Button>
                        <span>Ver Projecto</span>
                    </Button>
                </a>
            </div>

        </div>
    );
}
