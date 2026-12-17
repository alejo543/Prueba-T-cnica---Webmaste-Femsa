import Image from "next/image";
import Title from "./title";

const brands = [
    {label:"The Purest Solution",name:"the-purest-solution", url:"https://www.cruzverde.cl/especiales/lanzamientos/piel/the-purest-solutions/"},
    {label:"Esthederm",name:"esthederm",url:"https://www.cruzverde.cl/dermocosmetica/institut-esthederm/"},
    {label:"Empirica",name:"empirica",url:"https://www.cruzverde.cl/dermocosmetica/empirica/"},
    {label:"Bioderma",name:"bioderma",url:"https://www.cruzverde.cl/dermocosmetica/bioderma/"},
    {label:"Martiderm",name:"martiderm",url:"https://www.cruzverde.cl/dermocosmetica/martiderm/"}
]

export default function Brands(){
    return(
        <section id="brands" className="py-20 bg-backgrund flex justify-center">
            <div className="max-w-7xl w-full grid gap-13 px-5 xl:px-0">
                <Title title="Nuestras marcas destacadas"/>
                <div className="grid grid-cols-1 gap-[16px]">
                    <div className="grid lg:grid-cols-2 gap-[16px]">
                        {brands.slice(0,2).map((br,i)=>(
                            <a key={i} href={br.url}>
                                <Image src={`/brands/${br.name}.webp`} alt={`${br.name} en cruzverde.cl`} width={1000} height={400} className="rounded-xl w-full h-auto" />
                            </a>
                        ))}
                    </div>
                    <div className="grid lg:grid-cols-3 gap-[16px]">
                        {brands.slice(2,5).map((br,i)=>(
                            <a key={i}  href={br.url}>
                                <Image src={`/brands/${br.name}.webp`} alt={`${br.name} en cruzverde.cl`} width={1000} height={400} className="rounded-xl w-full h-auto" />
                            </a>
                        ))}
                    </div>
                    
                </div>
                <div className="flex justify-center">
                    <a href="https://www.cruzverde.cl/" className="btn btn-secondary">Ver todas las marcas</a>
                </div>

            </div>
        </section>
    )
}