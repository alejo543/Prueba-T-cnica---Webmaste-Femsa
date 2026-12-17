import { Product } from "@/data/products";
import Image from "next/image";

export default function ProductBox(p:Product){
    return(
    <article className="overflow-hidden rounded-xl shadow-[0_1px_4px_rgba(0,0,0,0.16)] flex flex-col h-full border hover:border-[#009739] transition-color duration-200">
        {
            p.offer&&(
                <div className="bg-[#78D64B] text-[#0B4D1E] text-[13px] font-bold text-center grid py-1 h-8 items-center justify-centrer">
                    <span>Oferta</span>
                </div>
            )
        }
        <div className={`${p.offer ? "pt-6" : "pt-14" } px-6`}>
            <div className="relative">
                {
                    !p.inStock&&(
                        <span className={`absolute z-10 inset-0 w-fit h-fit bg-[#4B5652] p-1 px-2 text-[11px] text-background  rounded-md`}>
                            Agotado
                        </span>
                    )
                }
                {
                    p.isNew&&(
                        <span className={`absolute  z-10 inset-0 w-fit h-fit bg-[#00594D] p-1 px-2 text-[11px] rounded-md text-background`}>
                            Nuevo
                        </span>
                    )
                }
                <Image src={p.image} alt={p.title} width={928} height={704} className={`${!p.inStock&&("opacity-30")} w-full h-auto`}/>
            </div>
            
            <p className="text-[#7A8580] text-[12px] font-semibold my-4 uppercase">{p.brand}</p>
            <p className="text-[#1C2B28] text-[15px] line-clamp-2">{p.title}</p>
        </div>
        <div className={`px-6 pb-6 mt-auto`}>

            <div className="flex flex-wrap gap-5 my-4">
                <span className="flex items-center gap-3 text-[13px] text-[#4B5652]">
                    <Image src="/icons/truck-icon.svg" alt="Despacho a domicilio" width={14} height={14}/>
                    Despacho
                </span>
                <span className="flex items-center gap-3 text-[13px] text-[#4B5652]">
                    <Image src="/icons/store-icon.svg" alt="Retiro en tienda" width={14} height={14}/>
                    Retiro
                </span>
            </div>
            
            <div className="mb-4">
                {p.prevPrice&&(
                    <span className="text-[13px] text-[#8E9794] line-through">
                        ${p.prevPrice }
                    </span>
                ) }
                <div className="flex items-center gap-3">
                    <p className={`${p.prevPrice == null ? "pt-6" : "pt-0"} ${!p.inStock ? "text-[#8E9794]" : "text-[#00594D]"} text-[22px] font-bold`}>
                        ${p.currentPrice}
                    </p>
                    {p.prevPrice&&(
                        <span className={`${!p.inStock ? "bg-[#B8C0BD]" : "bg-[#E4002B]"} px-3 py-1 font-bold text-[12px] text-center rounded-lg text-background`}>
                            -{p.discount}%
                        </span>
                    )
                    }
                    
                </div>
            </div>
            <button aria-label={p.inStock ? "Producto con stock" : "Producto con stock agostado"} className="btn btn-primary flex items-center justify-center w-full" disabled={p.inStock ? false : true}>
                <span className="flex items-center justify-center  gap-3 ">
                    {
                        p.inStock ? 
                        <>
                        <Image src="/icons/cart-icon.svg" alt="Agregar al carrito" width={14} height={14}/>
                        Agregar
                        </>
                        :
                        <>Sin stock</>
                    }
                </span>
            </button>
        </div>
    </article>
    )
}