import Image from "next/image";
import Alert from "./components/alert";
import Menu from "./components/menu";
import Hero from "./components/hero";
import Brands from "./components/brands";
import SkinKare from "./components/skinKare";
import Questions from "./components/questions";
import Test from "./components/test";
import ProductList from "./components/product-list";
import Footer from "./components/footer";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import MenuMobile from "./components/menu-mobile";

export default function Home() {
  return (
    <>
     
      
        <Menu/>
        <main className="flex flex-col">
          <Hero/>
          <ProductList/>
          <Brands/>
          <SkinKare/>
          <Test/>
          <Questions/>
          <Footer/>
        </main>
      
      
    </>
  );
}
