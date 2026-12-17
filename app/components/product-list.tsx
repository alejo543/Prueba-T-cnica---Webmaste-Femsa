"use client";
import Title from "./title";
import Image from "next/image";
import { useFilter } from "@/hooks/useFilter";
import { ChevronDown, FaceSlightlyFrowning } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import ProductBox from "./product-box";
import ProductSkeleton from "./product-skeleton";


export default function ProductList(){
    const { categorySelected, setCategorySelected, products, tabs,hasMore,showMore,isLoading,isLoadingMore } = useFilter();
    const PAGE_SIZE = 4;
    return(
        <section id="product-list" className="py-20 bg-backgrund flex justify-center">
            <div className="max-w-7xl w-full grid gap-15 px-5 xl:px-0">
                <Title title="Protección para cada necesidad" 
                desciption="Elige por zona del cuerpo o por tipo de uso. Precios exclusivos de la tienda online."/>
                <div className="flex lg:justify-center w-full gap-[12px] no-scrollbar overflow-x-auto py-2">
                {tabs.map((tb) => (
                    <button
                    aria-label={`productos de la categoria ${tb.label}`}
                    key={tb.value}
                    onClick={() => setCategorySelected(tb.value)}
                    aria-pressed={categorySelected === tb.value}
                    className={`tab ${
                        categorySelected === tb.value ? "tab-active" : ""
                    } flex items-center gap-3 transition-color duration-300 `}
                    value={tb.value}
                    >
                    {tb.label}
                    <span className="cat-count py-1 px-2 rounded-full">{tb.count}</span>
                    </button>
                ))}
                </div>
                {   
                    products.length == 0 ? 
                    <div className="text-center flex flex-col justify-center items-center w-full">
                        <FaceSlightlyFrowning className="size-15 text-[#00594d]" />
                        <p className="mt-3">Oops, lo sentimos, no fue posible encontrar los productos que estabas buscando.</p>
                        <p>Intenta nuevamente</p>
                    </div>
                    :
                    <>
                        <div className={`hidden lg:grid ${products.length == 0 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"} gap-[24px]`}>
                            {isLoading ? (
                                Array.from({ length: PAGE_SIZE }).map((_, i) => (
                                <ProductSkeleton key={`sk-${i}`} />
                                ))
                            ) : (
                                <>
                                {products.map((p,i) => (
                                    <ProductBox key={i} {...p}/>
                                ))}

                                {isLoadingMore &&
                                    Array.from({ length: PAGE_SIZE }).map((_, i) => (
                                    <ProductSkeleton key={`more-${i}`} />
                                    ))}
                                </>
                            )}
                            <div className="col-span-full flex justify-center">
                                <button
                                    onClick={showMore}
                                    disabled={!hasMore}
                                    aria-label="Mostar mas productos"
                                    className="btn btn-secondary disabled:cursor-not-allowed"
                                >
                                    <span className="flex gap-2 items-center">
                                        {hasMore ? "Ver más productos" : "No hay más productos"}
                                        <ChevronDown/>
                                    </span>
                                    
                                </button>
                            </div>
                        </div>
                        <div className="w-full min-w-0 p-4 lg:hidden">
                            <Carousel
                                opts={{ align: "start", dragFree: true }}
                                className="w-full"
                            >
                                <CarouselContent className="-ml-2 py-2">
                                {products.map((p, i) => (
                                    <CarouselItem key={i} className="basis-1/1 pl-2 sm:basis-1/3">
                                    <ProductBox {...p} />
                                    </CarouselItem>
                                ))}
                                </CarouselContent>
                                <div className="mt-4 flex lg:hidden items-center justify-center gap-4">
                                    <CarouselPrevious className="static translate-y-0 bg-accent-cv text-background size-10 rounded-md" />
                                    <CarouselNext className="static translate-y-0 bg-accent-cv text-background size-10 rounded-md" />
                                </div>
                            </Carousel>
                        </div>
                    </>
                }
                
            </div> 

        </section>
    )
}