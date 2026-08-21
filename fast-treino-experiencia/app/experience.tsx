"use client";

import { useCallback, useEffect, useState } from "react";
import {
  chapterMeta,
  models,
  ClockChapter,
  CoverChapter,
  CtaChapter,
  EcosystemChapter,
  ExpansionChapter,
  FormatsChapter,
  MarketChapter,
  ModelChapter,
  ProofChapter,
  RevenueChapter,
  SystemChapter,
} from "./chapters";

export function FastTreinoExperience() {
  const [current, setCurrent] = useState(0);
  const goTo = useCallback((next: number) => setCurrent(Math.max(0, Math.min(chapterMeta.length - 1, next))), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        goTo(current + 1);
      }
      if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(event.key)) {
        event.preventDefault();
        goTo(current - 1);
      }
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(chapterMeta.length - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, goTo]);

  return (
    <main
      className="experience presentation-mode"
      onClick={() => goTo(current + 1)}
      aria-label="Apresentação comercial Fast Treino. Clique para avançar."
    >
      <CoverChapter active={current === 0} onNavigate={goTo} />
      <MarketChapter active={current === 1} />
      <SystemChapter active={current === 2} />
      <ClockChapter active={current === 3} />
      <RevenueChapter active={current === 4} />
      <EcosystemChapter active={current === 5} />
      <ExpansionChapter active={current === 6} />
      <FormatsChapter active={current === 7} onNavigate={goTo} />
      {models.map((model, index) => <ModelChapter key={model.slug} active={current === index + 8} model={model} number={index + 1} />)}
      <ProofChapter active={current === 13} />
      <CtaChapter active={current === 14} onNavigate={goTo} />

      <div className="presentation-counter" aria-hidden="true">{String(current + 1).padStart(2, "0")} / {String(chapterMeta.length).padStart(2, "0")}</div>
      <div className="click-hint" aria-hidden="true"><i /> clique para continuar</div>
      <div className="sr-live" aria-live="polite">Página {current + 1}: {chapterMeta[current].label}</div>
    </main>
  );
}
