export interface Product {
    isNew:boolean;
    offer: boolean;
    image: string;
    brand: string;
    title: string;
    delivery: boolean;
    storePickup: boolean;
    inStock: boolean;
    prevPrice?: string | null;
    currentPrice: string;
    discount: number | null; // porcentaje
    category:string;
}

export const getDiscount = (prevPrice: number | null, currentPrice: number): number | null =>
  prevPrice && prevPrice > currentPrice
    ? Math.round(((prevPrice - currentPrice) / prevPrice) * 100)
    : null;

export const rawProducts = [
  {
    isNew:false,
    offer: true,
    image: "/products/eucerin-gel-crema-oil-control.webp",
    brand: "Eucerin",
    title: "Protector Solar Facial Gel Crema Oil Control FPS 50+ 50ml",
    delivery: true,
    storePickup: true,
    inStock: true,
    prevPrice: "21.990",
    currentPrice: "14.990",
    category:"rostro",
  },
  {
    isNew:false,
    offer: false,
    image: "/products/uriage-aqua-fluid.webp",
    brand: "Uriage",
    title: "Protector Solar Facial Aqua Fluid Ultra-Mate FPS50+ Bariésun 50ml",
    delivery: true,
    storePickup: true,
    inStock: true,
    prevPrice: null,
    currentPrice: "25.990",
    category:"rostro",
  },
  {
    isNew:false,
    offer: true,
    image: "/products/nivea-uv-stick.webp",
    brand: "Nivea",
    title: "Protector Solar Facial UV Stick 15g",
    delivery: true,
    storePickup: true,
    inStock: false,
    prevPrice: "14.990",
    currentPrice: "9.990",
    category:"cuerpo",
  },
  {
    isNew:false,
    offer: true,
    image: "/products/la-roche-posay-anthelios-uv-mune.webp",
    brand: "La Roche-Posay",
    title: "Protector Solar Niños Anthelios UV Mune 400 Dermo-Pediatrics Hydrating Lotion FPS50+",
    delivery: true,
    storePickup: true,
    inStock: true,
    prevPrice: "22.990",
    currentPrice: "18.392",
    category:"ninos",
  },
  {
    isNew:true,
    offer: true,
    image: "/products/eucerin-spray-sun-trigger.webp",
    brand: "Eucerin",
    title: "Protector Solar Para Niños Spray Sun Trigger 250ml",
    delivery: true,
    storePickup: true,
    inStock: true,
    prevPrice: "22.990",
    currentPrice: "16.093",
    category:"ninos",
  },
  {
    isNew:false,
    offer: false,
    image: "/products/banana-boat-pack-spray.webp",
    brand: "Banana Boat",
    title: "Pack Protector Solar en Spray Aqua Sport + Aqua Kids",
    delivery: true,
    storePickup: true,
    inStock: true,
    prevPrice: null,
    currentPrice: "15.990",
    category:"cuerpo",
  },
];

export const products: Product[] = rawProducts.map((p) => ({
  ...p,
  discount: getDiscount(Number(p.prevPrice?.replace(".","")), Number(p.currentPrice.replace(".",""))),
}));