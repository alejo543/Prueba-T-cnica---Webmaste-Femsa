import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Image from "next/image"
import Title from "./title"
import { accordionItems } from "@/data/questions"

export default function Questions(){
    return(
        <section id="questions" className="py-20 bg-[#FFF9E6] flex justify-center">
            <div className="max-w-7xl w-full grid gap-13 px-5 xl:px-0">
                <div className="grid grid-cols-3 gap-20">
                    <div className="col-span-full lg:col-span-1 flex flex-col items-center w-full">
                        <Image src={`/question-logo.webp`} alt={`Preguntas Frecuentes`} width={800} height={800} className="w-[70%] h-auto" />
                        <Title titleColor="#063B34"
                        title="Preguntas frecuentes sobre protección solar"
                        desciption="¿Tienes otra duda? Escríbenos y te ayudamos a elegir."/>
                    </div>
                    <div className="col-span-full lg:col-span-2 grid">
                        <div className="flex">
                            <Accordion defaultValue={["question-1"]}>
                            {accordionItems.map((item,i) => (
                                <AccordionItem key={i} value={`question-${item.id}`}>
                                    <AccordionTrigger className={`cursor-pointer`}>{item.title}</AccordionTrigger>
                                    <AccordionContent className={`text-[#4B5652]`}>{item.description}</AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                        </div>
                        
                    </div>
                </div>
            </div>
        </section>
    )
}