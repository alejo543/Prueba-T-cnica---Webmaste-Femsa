import Image from "next/image";

export default function SkinKare(){
    return(
        <section id="skin-analyzer" className="py-20 bg-[#FFF9E6] flex justify-center">
            <div className="max-w-7xl w-full grid gap-13 px-5 xl:px-0">
                <a href="https://www.cruzverde.cl/servicios-y-asesorias/#skin-analyzer">
                    <Image src={`/skinkare-banner-desktop.webp`} alt={`Encuentra la rutina perfecta para tu piel con Skin Analyzer`} width={1300} height={500} className="w-full h-auto hidden lg:flex" />
                    <Image src={`/skinkare-banner-mobile.webp`} alt={`Encuentra la rutina perfecta para tu piel con Skin Analyzer`} width={1300} height={500} className="w-full h-auto flex lg:hidden" />
                </a>
            </div>
        </section>
    )
}