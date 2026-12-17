import {
  Accessibility,
  Bike,
  Building2,
  Droplet,
  Droplets,
  Heart,
  Mountain,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Waves,
  type LucideIcon,
} from "lucide-react"

export type QuestionId = "skin" | "activity" | "area"

export interface QuizOption {
  value: string
  label: string
  hint: string
  /** Texto corto que se muestra como chip en el resultado */
  chip: string
  icon: LucideIcon
}

export interface QuizQuestion {
  id: QuestionId
  title: string
  subtitle: string
  options: QuizOption[]
}

export const questions: QuizQuestion[] = [
  {
    id: "skin",
    title: "¿Cómo es tu piel?",
    subtitle: "Elige la opción que más se parezca a tu piel en un día normal.",
    options: [
      { value: "seca", label: "Seca", hint: "Se siente tirante", chip: "Piel seca", icon: Droplet },
      { value: "mixta", label: "Mixta", hint: "Brillo en la zona T", chip: "Piel mixta", icon: Droplets },
      { value: "grasa", label: "Grasa", hint: "Brillo en todo el rostro", chip: "Piel grasa", icon: Sparkles },
      { value: "sensible", label: "Sensible", hint: "Se enrojece con facilidad", chip: "Piel sensible", icon: Heart },
    ],
  },
  {
    id: "activity",
    title: "¿Dónde vas a estar al sol?",
    subtitle: "Elige la actividad en la que más vas a usar el protector.",
    options: [
      { value: "ciudad", label: "Ciudad", hint: "Trayectos y uso diario", chip: "Uso en la ciudad", icon: Building2 },
      { value: "playa", label: "Playa o piscina", hint: "Agua, arena y sudor", chip: "Playa o piscina", icon: Waves },
      { value: "deporte", label: "Deporte", hint: "Correr, pedalear o entrenar", chip: "Deporte", icon: Bike },
      { value: "montana", label: "Montaña", hint: "Altura, nieve y reflejo del sol", chip: "Montaña", icon: Mountain },
    ],
  },
  {
    id: "area",
    title: "¿Dónde lo vas a aplicar?",
    subtitle: "Elige la zona que quieres proteger.",
    options: [
      { value: "rostro", label: "Rostro", hint: "Textura liviana para el día a día", chip: "Rostro", icon: ScanFace },
      { value: "cuerpo", label: "Cuerpo", hint: "Formatos grandes y en spray", chip: "Cuerpo", icon: Accessibility },
      { value: "ambos", label: "Rostro y cuerpo", hint: "Un solo producto para todo", chip: "Rostro y cuerpo", icon: ShieldCheck },
    ],
  },
]

export type Answers = Partial<Record<QuestionId, string>>

export interface Product {
  id: string
  brand: string
  name: string
  /** Precio final en CLP */
  price: number
  /** Porcentaje de descuento */
  discount?: number
  image: string
  /** Respuestas con las que este producto calza bien */
  matches: Partial<Record<QuestionId, string[]>>
}

// Reemplaza por tus productos reales (imágenes en /public/products)
export const products: Product[] = [
  {
    id: "facial-toque-seco",
    brand: "Eucerin",
    name: "Protector Solar Facial Gel Crema Oil Control FPS 50+ 50ml",
    price: 13290,
    discount: 30,
    image: "/products/eucerin-gel-crema-oil-control.webp",
    matches: { skin: ["mixta", "grasa"], activity: ["ciudad", "deporte"], area: ["rostro", "ambos"] },
  },
  {
    id: "facial-hidratante",
    brand: "Uriage",
    name: "Protector Solar Facial Aqua Fluid Ultra-Mate FPS50+ Bariésun 50ml",
    price: 25990,
    discount: 20,
    image: "/products/uriage-aqua-fluid.webp",
    matches: { skin: ["seca", "sensible"], activity: ["ciudad", "montana"], area: ["rostro", "ambos"] },
  },
  {
    id: "corporal-agua",
    brand: "Nivea",
    name: "Protector Solar Facial UV Stick 15g",
    price: 9990,
    discount: 15,
    image: "/products/corporal-agua.webp",
    matches: { skin: ["seca", "mixta", "grasa", "sensible"], activity: ["playa", "deporte"], area: ["cuerpo", "ambos"] },
  },
]

/** Elige el producto que más respuestas comparte. Piel pesa más que actividad. */
export function recommend(answers: Answers): Product {
  const weight: Record<QuestionId, number> = { area: 3, skin: 2, activity: 1 }

  const score = (p: Product) =>
    (Object.keys(weight) as QuestionId[]).reduce((total, id) => {
      const answer = answers[id]
      return answer && p.matches[id]?.includes(answer) ? total + weight[id] : total
    }, 0)

  return products.reduce((best, p) => (score(p) > score(best) ? p : best), products[0])
}