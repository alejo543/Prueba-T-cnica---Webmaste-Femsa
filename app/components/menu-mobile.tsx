"use client";

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { menuItems } from "@/data/menuItems";
import { Menu, X } from "lucide-react"
import Image from "next/image"

export default function MenuMobile(){
    
    return(
        <Drawer swipeDirection="left" showSwipeHandle>
            <DrawerTrigger render={<button className={`lg:hidden text-accent-cv`} aria-label="Abrir Menu mobile" ><Menu/></button>} />
            <DrawerContent>
                <DrawerHeader >
                    <div className="grid grid-cols-8 items-center">
                        <DrawerClose render={<button className="text-accent-cv"><X/></button>} />
                        <Image src="/logo.png" alt="Verano Protegido en cruzverde.cl" width={500} height={100} className="col-span-7 w-full h-auto" />
                        
                    </div>
                    
                </DrawerHeader>
                <div className="flex-1 p-4 mt-10">
                    <ul className="text-[#4B5652] flex flex-col gap-[5px] overflow-hidden relative">
                        {
                            menuItems.map((item,i)=>(

                                <li
                                    key={i}
                                    className="group py-[16px] border-b last:border-0 w-full relative flex h-full w-fit items-center font-medium cursor-pointer transition-colors duration-200 hover:text-accent-cv"
                                >
                                    <DrawerClose render={
                                        <button>
                                            <a href={item.href} className="w-full h-full flex items-center gap-2 [&_svg]:w-8 [&_svg]:text-accent-cv">
                                                {item.icon}
                                                {item.label} 
                                            </a>
                                        </button>
                                        
                                    }/>
                                    

                                    <span className="absolute bottom-0 mt-1 h-[3px] w-full origin-left scale-x-0 rounded-full bg-accent-cv transition-transform duration-300 ease-in-out group-hover:scale-x-100"></span>
                                </li>
                            ))
                        }
                    </ul>

                </div>
                <DrawerFooter>
                    <button className="btn btn-primary">Login</button>
                    <button className="btn btn-secondary">Registrarse</button>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    )
}