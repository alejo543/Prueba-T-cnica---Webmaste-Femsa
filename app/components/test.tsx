 import {
   Accordion,
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
 } from "@/components/ui/accordion"
 import Image from "next/image"
 import Title from "./title"
 import { accordionItems } from "@/data/questions"
import SunscreenQuiz from "./TestBox"

 const stepsDescription = [
    {id:"step-1",title:"Tu tipo de piel",description:"Seca, mixta, grasa o sensible"},
    {id:"step-2",title:"Tu actividad",description:"Ciudad, playa, deporte o montaña"},
    {id:"step-3",title:"Zona del cuerpo",description:"Rostro, cuerpo o ambos"}
 ]
 
 export default function Test(){
     return(
         <section id="quiz-skin" className="py-20 test-bg flex justify-center">
             <div className="max-w-7xl w-full grid gap-13 px-5 xl:px-0">
                <div className="grid lg:grid-cols-3 items-center gap-10">
                    <div className="lg:col-span-1">
                        <span className="text-[#FDC602] font-bold text-[15px] uppercase">Test de 1 minuto</span>
                        <Title
                        align="left"
                        titleColor="#ffffff"
                        descriptionColor="#ffffff"
                        title="Encuentra tu protector ideal" desciption="Responde 3 preguntas y te recomendamos el protector para tu piel y tu rutina."/>
                        <ul className="flex flex-col gap-5 mt-10">
                            {
                                stepsDescription.map((s,i)=>(
                                    <li key={i} className="flex gap-3 text-background items-center">
                                        <Image src={`/test/icons/${s.id}-icon.webp`} alt={s.title} width={200} height={200} className="w-[15%] h-auto"/>
                                        <div>
                                            <h3 className="text-[20px] font-bold mb-2">{s.title}</h3>
                                            <p>{s.description}</p>
                                        </div>
                                    </li>
                                ))
                            }
                            
                        </ul>
                    </div>
                    <div className="lg:col-span-2">
                        <SunscreenQuiz/>
                    </div>
                </div>
                
             </div>
         </section>
     )
 }