import Image from "next/image";
import { heroBanner } from "@/data/hero";
import { Sun } from "lucide-react";
export default function  Hero(){
    return(
        <section id="hero" className="bg-[#FFF9E6] flex justify-center pt-30 pb-20">
            <div className="max-w-7xl w-full px-5 xl:px-0">
                <div className="w-full rounded-2xl relative hero-gradient">
                    <div className="inset-0 grid lg:grid-cols-2 gap-10 lg:gap-0 items-center">
                        <div className="px-5 lg:px-20 py-5 flex flex-col gap-5">
                            <div className="flex gap-[8px] bg-[#FDC602] text-[#4A3B00] rounded-full py-[6px] px-[14px] size-fit">
                                <Sun />
                                {heroBanner.badgeTxt}
                            </div>
                            <h1 className="font-bold text-[48px] leading-12 text-background">{heroBanner.title}</h1>
                            <p className="text-background">{heroBanner.description}</p>
                            <div className="flex gap-[16px] flex-wrap">
                                {
                                    heroBanner.buttons.map((btn,i)=>(
                                        <a key={i} href={btn.href} className={`btn btn-${btn.type} transition-color duration-300`} aria-label={btn.label}>
                                            {btn.label}
                                        </a>
                                    ))
                                }
                            </div>
                            <span className="text-background text-sm">{heroBanner.endDate}</span>
                        </div>
                        <div>
                            <Image src={heroBanner.bodegon} alt={`Bodegon ${heroBanner.title}`} width={600} height={400} className="w-full h-auto mt-[-10%]"/>
                        </div>

                    </div>
                </div>
                
            </div>
        </section>
    )
}