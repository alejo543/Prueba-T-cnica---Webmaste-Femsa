import { useEffect, useState } from "react";

/**
 * Devuelve el id de la sección que está cruzando la "línea de detección"
 * (por defecto, el centro del viewport). Si ninguna está activa, devuelve null.
 */
export function useActiveSection(
    sectionIds: string[],
    topOffset = 0 // alto del header fijo, en px
): string | null {
    const [activeId, setActiveId] = useState<string | null>(null);

    useEffect(() => {
        const elements = sectionIds
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            {
                // Banda delgada en el centro del viewport: la sección que la cruza es la activa
                rootMargin: `-${topOffset + 1}px 0px -55% 0px`,
                threshold: 0,
            }
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [sectionIds.join(","), topOffset]);

    return activeId;
}