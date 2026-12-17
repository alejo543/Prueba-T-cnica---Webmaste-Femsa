"use client";
import { alertTxt } from "@/data/alert"
import { X } from "lucide-react"
import { useState } from "react"

export default function Alert(){
    const [closed,setClosed] = useState(false)
    return(
        <div className={`bg-alert ${closed ? "hidden" : "flex"} py-[8px] px-5 lg:px-[48px] items-center justify-center text-background`}>
            <div className="relative max-w-7xl w-full flex lg:block justify-between">
                <p className="text-center">
                    {alertTxt}
                </p>
                <button onClick={()=>setClosed(true)} aria-label="Cerrar Alerta superior" className="lg:absolute top-0 right-0">
                    <X/>
                </button>
            </div>
        </div>
    )
}