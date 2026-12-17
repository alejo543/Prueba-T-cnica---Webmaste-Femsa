"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRight, ChevronLeft, Loader2, RotateCcw } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  questions,
  recommend,
  type Answers,
  type Product,
} from "@/data/quiz-data"

const clp = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
})

/** Duración de la pantalla "Cargando tus resultados" (ms) */
const LOADING_MS = 2200

interface SunscreenQuizProps {
  onAddToCart?: (product: Product) => void
}

export default function SunscreenQuiz({ onAddToCart }: SunscreenQuizProps) {
  const [step, setStep] = useState(0) // 0..2 preguntas, 3 resultado
  const [answers, setAnswers] = useState<Answers>({})
  const [loading, setLoading] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Limpia el timeout si el componente se desmonta durante la carga
  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const isResult = step === questions.length
  const question = questions[step]
  const selected = question ? answers[question.id] : undefined
  const isLastQuestion = step === questions.length - 1

  const restart = () => {
    setAnswers({})
    setStep(0)
  }

  const goNext = () => {
    if (!isLastQuestion) {
      setStep((s) => s + 1)
      return
    }
    // Última pregunta: mostrar "cargando" y luego el resultado
    setLoading(true)
    timer.current = setTimeout(() => {
      setLoading(false)
      setStep(questions.length)
    }, LOADING_MS)
  }

  if (loading) {
    return <QuizLoading />
  }

  if (isResult) {
    return <QuizResult answers={answers} onRestart={restart} onAddToCart={onAddToCart} />
  }

  return (
    <Card className="mx-auto w-full max-w-3xl rounded-3xl border-0 bg-white py-0 shadow-xl ring-0">
      <CardContent
        key={step}
        className="p-6 sm:p-12 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-200"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-[#0B5D4E]">
          Pregunta {step + 1} de {questions.length}
        </p>
        <h2 className="mt-3 text-3xl font-bold text-accent-cv-dark">{question.title}</h2>
        <p className="mt-2 text-[#4B5652]">{question.subtitle}</p>

        <div
          role="radiogroup"
          aria-label={question.title}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {question.options.map((option) => {
            const checked = selected === option.value
            const Icon = option.icon
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-label={option.value}
                aria-checked={checked}
                onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: option.value }))}
                className={cn(
                  "flex items-center gap-4 rounded-2xl border bg-white p-5 text-left outline-none transition-colors duration-200",
                  "hover:border-accent-cv/60 hover:bg-accent-cv-opacity",
                  "focus-visible:ring-3 focus-visible:ring-accent-cv/40",
                  "sm:[&:last-child:nth-child(odd)]:col-span-2",
                  checked
                    ? "border-accent-cv bg-accent-cv-opacity ring-1 ring-accent-cv"
                    : "border-[#C9D1CE]"
                )}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#E8F6EF] text-accent-cv">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold text-accent-cv-dark">{option.label}</span>
                  <span className="text-sm text-[#4B5652]">{option.hint}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[#E3E8E6] pt-6">
          <Button
            type="button"
            variant="ghost"
            aria-label="volver al paso anterior"
            disabled={step === 0}
            onClick={() => setStep((s) => s - 1)}
            className="px-2 font-semibold text-accent-cv hover:bg-transparent hover:text-[#0B5D4E] disabled:text-[#9AA5A1]"
          >
            <ChevronLeft className="size-4" aria-hidden />
            Volver
          </Button>

          <Button
            type="button"
            aria-label="Siguiente paso"
            disabled={!selected}
            onClick={goNext}
            className="h-12 btn btn-primary"
          >
            {isLastQuestion ? "Ver mi resultado" : "Siguiente"}
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function QuizLoading() {
  return (
    <Card className="mx-auto w-full max-w-3xl rounded-3xl border-0 bg-white py-0 shadow-xl ring-0">
      <CardContent
        role="status"
        aria-live="polite"
        className="flex min-h-[26rem] flex-col items-center justify-center gap-5 p-6 text-center sm:p-12 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-200"
      >
        <span className="grid size-16 place-items-center rounded-full bg-[#DDF5D0] text-accent-cv">
          <Loader2 className="size-8 motion-safe:animate-spin" aria-hidden />
        </span>
        <div>
          <h2 className="text-2xl font-bold text-accent-cv-dark">Cargando tus resultados</h2>
          <p className="mt-2 text-[#4B5652]">Estamos buscando el protector que mejor se adapta a ti.</p>
        </div>
      </CardContent>
    </Card>
  )
}

function QuizResult({
  answers,
  onRestart,
  onAddToCart,
}: {
  answers: Answers
  onRestart: () => void
  onAddToCart?: (product: Product) => void
}) {
  const product = recommend(answers)

  const chips = questions.map((q) => q.options.find((o) => o.value === answers[q.id])?.chip).filter(Boolean) as string[]

  return (
    <div className="mx-auto w-full max-w-3xl rounded-[28px] bg-gradient-to-br from-[#063B34] to-[#0E5A4D] p-5 sm:p-10">
      <Card className="rounded-2xl border-0 bg-white py-0 ring-0 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300">
        <CardContent className="p-6 sm:p-8" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#0B5D4E]">Tu resultado</p>
          <h2 className="mt-3 text-3xl font-bold text-accent-cv-dark">Te recomendamos este protector</h2>

          <ul className="mt-5 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li key={chip}>
                <Badge className="h-auto rounded-full border-0 bg-[#DDF5D0] px-3 py-1.5 text-sm font-semibold text-accent-cv-dark">
                  {chip}
                </Badge>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl border border-[#D9E0DD] p-5 sm:grid-cols-[9rem_1fr]">
            <div className="relative mx-auto aspect-square w-36 overflow-hidden rounded-xl bg-[#F0F2F1]">
              <Image src={product.image} alt={product.name} fill sizes="500px" className="object-contain p-3" />
            </div>

            <div className="flex flex-col items-start justify-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#7A8580]">{product.brand}</p>
              <p className="text-lg text-[#1C2B28]">{product.name}</p>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-[#00594D]">{clp.format(product.price)}</span>
                {product.discount ? (
                  <Badge className="h-auto rounded-md border-0 bg-[#E4002B] px-2 py-1 text-xs font-bold text-white">
                    -{product.discount}%
                  </Badge>
                ) : null}
              </div>
              <Button
                type="button"
                onClick={() => onAddToCart?.(product)}
                className="mt-2 h-11 btn btn-primary"
              >
                Agregar al carro
              </Button>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            onClick={onRestart}
            className="mt-6 px-0 font-semibold text-accent-cv hover:bg-transparent hover:text-[#0B5D4E]"
          >
            <RotateCcw className="size-4" aria-hidden />
            Volver a empezar
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}