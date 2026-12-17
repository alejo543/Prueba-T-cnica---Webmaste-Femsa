"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { products as allProducts } from "@/data/products";

export const tabsFilter = [
  { label: "Todos", value: "all" },
  { label: "Rostro", value: "rostro" },
  { label: "Cuerpo", value: "cuerpo" },
  { label: "Niños", value: "ninos" },
  { label: "Deportistas", value: "deportistas" },
] as const;

export type CategoryValue = (typeof tabsFilter)[number]["value"];

export const PAGE_SIZE = 4;
const LOADING_DELAY = 600; // ms, simula la búsqueda

export function useFilter(initialCategory: CategoryValue = "all") {
  const [category, setCategory] = useState<CategoryValue>(initialCategory);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
  };

  // Limpia el timeout si el componente se desmonta
  useEffect(() => clearTimer, []);

  const setCategorySelected = (value: CategoryValue) => {
    if (value === category) return;
    clearTimer();

    setCategory(value); // el tab se activa de inmediato
    setVisibleCount(PAGE_SIZE);
    setIsLoadingMore(false);
    setIsLoading(true);

    timer.current = setTimeout(() => setIsLoading(false), LOADING_DELAY);
  };

  const showMore = () => {
    if (isLoading || isLoadingMore) return;
    clearTimer();

    setIsLoadingMore(true);
    timer.current = setTimeout(() => {
      setVisibleCount((c) => c + PAGE_SIZE);
      setIsLoadingMore(false);
    }, LOADING_DELAY);
  };

  const filtered = useMemo(
    () =>
      category === "all"
        ? allProducts
        : allProducts.filter((p) => p.category === category),
    [category]
  );

  const products = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount]
  );

  const hasMore = visibleCount < filtered.length;

  const tabs = useMemo(
    () =>
      tabsFilter.map((t) => ({
        ...t,
        count:
          t.value === "all"
            ? allProducts.length
            : allProducts.filter((p) => p.category === t.value).length,
      })),
    []
  );

  return {
    categorySelected: category,
    setCategorySelected,
    products,
    tabs,
    hasMore,
    showMore,
    isLoading,
    isLoadingMore,
  };
}