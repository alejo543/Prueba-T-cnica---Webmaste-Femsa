"use client"
import { menuItems } from "@/data/menuItems"
import Image from "next/image"
import Alert from "./alert"
import { useSidebar } from "@/components/ui/sidebar"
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
import MenuMobile from "./menu-mobile"
import { useActiveSection } from "@/hooks/useHasPassedSection"

export default function Menu(){
    const sectionIds = ["hero", ...menuItems.map((item) => item.href.replace("#", ""))];
    const activeId = useActiveSection(sectionIds, 80); // 80 = alto de tu header
    return(
        <header className="w-full bg-background flex flex-col justify-center sticky top-0 z-20">
            <Alert/>
            <nav className="flex gap-4 w-full px-5 xl:px-[64px] py-8 lg:py-0 lg:justify-between w-full h-full items-center bg-background shadow-[0_10px_10px_-10px_rgba(33,35,38,0.1)]">
                <MenuMobile/>
                <div className="">
                    <Image src="/logo.png" alt="Verano Protegido en cruzverde.cl" width={500} height={100} className="w-[70%] h-auto" />
                </div>
                
                <ul className="text-[#4B5652] flex gap-[36px] overflow-hidden h-full hidden lg:flex">
                    {
                        menuItems.map((item,i)=>{
                            // Cambia esta condición según qué opción quieras activar
                            const isActive = item.href === `#${activeId}`;
                            return(

                            <li
                                key={i}
                                className={`group relative flex h-auto items-center py-[25px]  font-medium cursor-pointer transition-colors duration-200 hover:text-accent-cv ${isActive ? "text-accent-cv" : ""}`}
                            >
                                <a href={item.href} className="w-full h-auto" aria-label={item.label}>
                                    {item.label}
                                </a>

                                <span className={`absolute bottom-0 mb--10 h-[3px] w-full origin-left scale-x-0 rounded-full bg-accent-cv transition-transform duration-300 ease-in-out group-hover:scale-x-100 ${isActive ? "scale-x-100" : ""}`}></span>
                            </li>
                        )})
                    }
                </ul>
            </nav>
        </header>
    )
}