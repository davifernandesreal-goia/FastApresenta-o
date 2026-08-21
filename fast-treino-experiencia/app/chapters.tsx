"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

export const chapterMeta = [
  { id: "inicio", label: "Início", kicker: "Playbook interativo" },
  { id: "mercado", label: "O mercado mudou", kicker: "Mudança de categoria" },
  { id: "sistema", label: "Sistema operacional", kicker: "Jornada automatizada" },
  { id: "rotacao", label: "A cada 3 minutos", kicker: "Alta rotação" },
  { id: "receita", label: "Receita em tempo real", kicker: "Simulador operacional" },
  { id: "tecnologia", label: "Ecossistema digital", kicker: "Tecnologia integrada" },
  { id: "expansao", label: "Expansão", kicker: "Mercado aberto" },
  { id: "formatos", label: "Cinco formatos", kicker: "Plataforma escalável" },
  { id: "container", label: "Container", kicker: "Modelo 01 • 40 m²" },
  { id: "mini-fast", label: "Mini Fast", kicker: "Modelo 02 • 100 m²" },
  { id: "compacto", label: "Compacto", kicker: "Modelo 03 • 300 m²" },
  { id: "standard", label: "Standard", kicker: "Modelo 04 • 400 m²" },
  { id: "max-top", label: "Max Top", kicker: "Modelo 05 • 500 m²" },
  { id: "mundo-real", label: "Mundo real", kicker: "Estrutura e operação" },
  { id: "franquia", label: "Solicitar franquia", kicker: "Próximo passo" },
];

type ModelSpec = {
  slug: string;
  name: string;
  area: string;
  stations: string;
  equipment: string;
  attendance: string;
  revenue: number;
  investment: number;
  perStation: string;
  accent: string;
  description: string;
  tags: string[];
  images: { src: string; label: string; clip: string; alt: string }[];
};

export const models: ModelSpec[] = [
  {
    slug: "container", name: "Container", area: "40 m²", stations: "8 estações", equipment: "8",
    attendance: "14.400", revenue: 286560, investment: 485000, perStation: "1",
    accent: "Plug and play", description: "O formato mais compacto da plataforma. Instalação rápida, operação enxuta e oito estações conectadas.",
    tags: ["Operação compacta", "Alta eficiência", "Implantação rápida"],
    images: [
      { src: "/assets/container-perspective.webp", label: "Fachada", clip: "container", alt: "Perspectiva do Container Fast Treino" },
      { src: "/assets/container-top.webp", label: "Estações", clip: "container-top", alt: "Vista superior das oito estações do Container" },
    ],
  },
  {
    slug: "mini-fast", name: "Mini Fast", area: "100 m²", stations: "12 estações", equipment: "12",
    attendance: "14.400", revenue: 286560, investment: 670000, perStation: "1",
    accent: "Compacto e inteligente", description: "Uma unidade independente com recepção, lockers, banheiros e doze estações organizadas em circuito.",
    tags: ["Unidade autônoma", "Fluxo guiado", "Alto retorno"],
    images: [{ src: "/assets/mini-fast.webp", label: "Planta", clip: "plan", alt: "Vista superior do Mini Fast" }],
  },
  {
    slug: "compacto", name: "Compacto", area: "300 m²", stations: "12 boxes", equipment: "24",
    attendance: "28.800", revenue: 573120, investment: 1135000, perStation: "2",
    accent: "Escala de bairro", description: "Arquitetura premium com dois equipamentos por estação e capacidade ampliada para mercados locais.",
    tags: ["24 equipamentos", "Alta eficiência", "Pronto para expansão"],
    images: [{ src: "/assets/compacto.webp", label: "Planta", clip: "plan", alt: "Vista superior do modelo Compacto" }],
  },
  {
    slug: "standard", name: "Standard", area: "400 m²", stations: "12 boxes", equipment: "48",
    attendance: "57.600", revenue: 1146240, investment: 1765000, perStation: "4",
    accent: "Alta capacidade", description: "Mais equipamentos por estação, maior capacidade operacional e estrutura preparada para grande fluxo.",
    tags: ["Grande porte", "Mais escala", "Fluxo contínuo"],
    images: [{ src: "/assets/standard.webp", label: "Planta", clip: "standard", alt: "Vista superior do modelo Standard" }],
  },
  {
    slug: "max-top", name: "Max Top", area: "500 m²", stations: "12 boxes", equipment: "72",
    attendance: "86.400", revenue: 1719360, investment: 2395000, perStation: "6",
    accent: "Flagship premium", description: "A maior arquitetura Fast Treino: experiência premium, máxima capacidade e alto potencial operacional.",
    tags: ["Modelo flagship", "Maior arquitetura", "Performance máxima"],
    images: [
      { src: "/assets/max-top-exterior.webp", label: "Fachada", clip: "max", alt: "Fachada do Max Top" },
      { src: "/assets/max-top-plan.webp", label: "Planta", clip: "max-plan", alt: "Vista superior do Max Top" },
    ],
  },
];

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const chapterClass = (active: boolean, extra = "") => `chapter ${extra} ${active ? "is-active" : ""}`;

type BasicProps = { active: boolean };
type NavigateProps = BasicProps & { onNavigate: (index: number) => void };

export function CoverChapter({ active }: NavigateProps) {
  return (
    <section className={chapterClass(active, "cover-chapter cover-slide")} aria-hidden={!active} inert={!active}>
      <div className="cover-left">
        <div className="cover-brand-lockup reveal cover-logo-anim" aria-label="Fast Treino">
          <img
            className="cover-official-logo"
            src="/assets/fast-treino-logo.png"
            alt="Fast Treino"
            draggable={false}
          />
        </div>
        <div className="cover-copy-block">
          <p className="cover-playbook reveal cover-copy-1">Playbook</p>
          <span className="cover-rule reveal cover-copy-2" />
          <h1 className="cover-title reveal cover-copy-3">Fast Treino</h1>
          <p className="cover-subtitle reveal cover-copy-4">O futuro do fitness</p>
          <span className="cover-rule cover-rule-long reveal cover-copy-5" />
          <p className="cover-footer-copy reveal cover-copy-6">Principais pilares do negócio</p>
        </div>
      </div>
      <div className="cover-visual">
        <div className="cover-city" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="cover-red-halo" aria-hidden="true" />
        <img className="cover-render reveal cover-render-anim" src="/assets/container-cover-final.webp" alt="Container Fast Treino com oito estações" draggable={false} />
        <div className="cover-reflection" aria-hidden="true" />
        <span className="cover-light-sweep" aria-hidden="true" />
      </div>
    </section>
  );
}

type MarketGlyphName = "clock" | "timer" | "chart" | "money" | "scan" | "world";

function MarketGlyph({ name }: { name: MarketGlyphName }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {name === "clock" && <><circle cx="24" cy="25" r="15" {...common}/><path d="M24 16v10l7 4M19 5h10M24 5v5" {...common}/></>}
      {name === "timer" && <><circle cx="24" cy="27" r="14" {...common}/><path d="M24 18v10l6-4M19 6h10M24 6v6M35 15l3-3" {...common}/></>}
      {name === "chart" && <><path d="M8 39V11M8 39h33M13 33l8-9 7 4 11-15" {...common}/><path d="M34 13h5v5" {...common}/></>}
      {name === "money" && <><circle cx="22" cy="23" r="14" {...common}/><path d="M22 14v18M27 17c-2-3-9-3-9 1 0 6 10 3 10 9 0 4-8 5-12 1M34 35h8M38 31l4 4-4 4" {...common}/></>}
      {name === "scan" && <><path d="M7 17V8h9M32 8h9v9M41 31v9h-9M16 40H7v-9" {...common}/><circle cx="24" cy="21" r="6" {...common}/><path d="M13 36c2-6 6-9 11-9s9 3 11 9" {...common}/></>}
      {name === "world" && <><path d="M7 38h34M11 34l8-9 7 5 12-17M33 13h5v5" {...common}/><path d="M10 38v-6M18 38v-9M26 38v-5M34 38v-13" {...common}/></>}
    </svg>
  );
}

const marketMetrics: { icon: MarketGlyphName; top: string; bottom: string }[] = [
  { icon: "clock", top: "Novo aluno a cada", bottom: "3 minutos" },
  { icon: "timer", top: "Treino completo em apenas", bottom: "36 minutos" },
  { icon: "chart", top: "Alta rotatividade e escalabilidade", bottom: "Real" },
  { icon: "money", top: "Baixo custo operacional", bottom: "Automatização" },
  { icon: "scan", top: "Tecnologia, dados e inteligência", bottom: "A favor do negócio" },
  { icon: "world", top: "O modelo de academia mais avançado", bottom: "Do mundo" },
];

export function MarketChapter({ active }: BasicProps) {
  return (
    <section className={chapterClass(active, "market-chapter market-slide")} aria-hidden={!active} inert={!active}>
      <div className="market-noise" aria-hidden="true" />

      <header className="market-headline">
        <p className="market-title-top">O mercado</p>
        <h2>Mudou</h2>
        <span className="market-title-rule" />
        <p className="market-declaration">O fitness tradicional está<br/><strong>ultrapassado.</strong></p>
      </header>

      <div className="market-transition-copy">
        <b>Fast Treino</b>
        <span>É o futuro.</span>
        <i aria-hidden="true" />
      </div>

      <div className="market-demolition">
        <img className="market-gym-intact" src="/assets/market-gym-intact.webp" alt="Academia tradicional antes da transformação" draggable={false}/>
        <img className="market-gym-destroyed" src="/assets/market-gym-destroyed.webp" alt="Academia tradicional em colapso" draggable={false}/>
        <img className="market-dust-layer" src="/assets/market-dust.webp" alt="" aria-hidden="true" draggable={false}/>
        <article className="market-traditional-copy">
          <h3>Academia tradicional</h3>
          <ul>
            <li>Altos custos</li><li>Baixa rotatividade</li><li>Filas e espera</li><li>Gestão complexa</li><li>Dependência de equipe</li>
          </ul>
        </article>
      </div>

      <div className="market-graph" aria-hidden="true">
        <svg viewBox="0 0 260 150" preserveAspectRatio="none"><path className="market-grid-line" d="M0 125H260M0 95H260M0 65H260M0 35H260M30 0V150M75 0V150M120 0V150M165 0V150M210 0V150"/><path className="market-growth-line" d="M4 132 28 119 49 125 70 87 91 101 117 71 140 81 166 42 188 58 224 15 255 25"/></svg>
      </div>

      <div className="market-future">
        <div className="future-aura" aria-hidden="true" />
        <img src="/assets/max-top-cutout.webp" alt="Academia Fast Treino Max Top" draggable={false}/>
        <div className="future-reflection" aria-hidden="true" />
      </div>

      <div className="market-metrics">
        {marketMetrics.map((metric, index) => (
          <article key={metric.bottom} style={{ "--metric": index } as CSSProperties}>
            <MarketGlyph name={metric.icon}/>
            <span>{metric.top}</span>
            <strong>{metric.bottom}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

type SystemGlyphName = "face" | "qr" | "play" | "chart" | "phone" | "clock" | "money" | "gear" | "users" | "cycle";

function SystemGlyph({ name }: { name: SystemGlyphName }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.1, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {name === "face" && <><path d="M7 17V8h9M32 8h9v9M41 31v9h-9M16 40H7v-9" {...common}/><circle cx="24" cy="21" r="6" {...common}/><path d="M14 36c2-6 6-9 10-9s8 3 10 9" {...common}/></>}
      {name === "qr" && <><path d="M8 8h12v12H8zM28 8h12v12H28zM8 28h12v12H8zM29 29h4v4h-4zM36 28v5h4v7h-7v-4h-5" {...common}/><path d="M12 12h4v4h-4zM32 12h4v4h-4zM12 32h4v4h-4z" {...common}/></>}
      {name === "play" && <><circle cx="24" cy="24" r="17" {...common}/><path d="m20 16 12 8-12 8z" {...common}/></>}
      {name === "chart" && <><path d="M8 39V11M8 39h33M14 34v-8h6v8M25 34V18h6v16M36 34V11h6v23" {...common}/></>}
      {name === "phone" && <><rect x="14" y="5" width="20" height="38" rx="3" {...common}/><path d="M20 10h8M21 37h6" {...common}/></>}
      {name === "clock" && <><circle cx="24" cy="24" r="17" {...common}/><path d="M24 14v11l7 4" {...common}/></>}
      {name === "money" && <><circle cx="24" cy="24" r="17" {...common}/><path d="M24 13v22M30 17c-3-4-12-3-12 2 0 7 13 3 13 10 0 5-10 6-15 1" {...common}/></>}
      {name === "gear" && <><circle cx="24" cy="24" r="7" {...common}/><path d="m24 6 3 5 6 1 1 6 5 3-2 6 2 6-5 3-1 6-6 1-3 5-3-5-6-1-1-6-5-3 2-6-2-6 5-3 1-6 6-1z" {...common}/></>}
      {name === "users" && <><circle cx="19" cy="19" r="6" {...common}/><circle cx="32" cy="21" r="4" {...common}/><path d="M8 38c1-8 5-12 11-12s10 4 11 12M29 28c6 0 9 4 10 10" {...common}/></>}
      {name === "cycle" && <><path d="M37 17a15 15 0 0 0-25-3l-3 4M11 12v6h6M11 31a15 15 0 0 0 25 3l3-4M37 36v-6h-6" {...common}/></>}
    </svg>
  );
}

const systemFlow: { title: string; detail: string; icon: SystemGlyphName }[] = [
  { title: "Acesso", detail: "Reconhecimento facial", icon: "face" },
  { title: "Check-in", detail: "Liberação automática", icon: "qr" },
  { title: "Treino", detail: "36 minutos otimizados", icon: "play" },
  { title: "Check-out", detail: "Registro automático", icon: "chart" },
  { title: "App", detail: "Acompanhamento e resultados", icon: "phone" },
];

const systemBenefits: { title: string; detail: string; icon: SystemGlyphName }[] = [
  { title: "Alta rotatividade", detail: "Novo usuário a cada 3 minutos.", icon: "clock" },
  { title: "Baixo custo operacional", detail: "Estrutura enxuta. Máxima eficiência.", icon: "money" },
  { title: "Tecnologia integrada", detail: "Automação completa do ecossistema.", icon: "gear" },
  { title: "Acesso inteligente", detail: "Reconhecimento e liberação automática.", icon: "face" },
  { title: "App proprietário", detail: "Experiência digital completa para o aluno.", icon: "phone" },
  { title: "Escalável", detail: "Modelo replicável. Expansão ilimitada.", icon: "chart" },
];

const systemContainerFrames = [
  "/assets/system-container-00-closed.webp",
  "/assets/system-container-01-opening.webp",
  "/assets/system-container-02-opening.webp",
  "/assets/system-container-03-opening.webp",
  "/assets/system-container-04-opening.webp",
  "/assets/container-cover-final.webp",
];

export function SystemChapter({ active }: BasicProps) {
  const [containerFrame, setContainerFrame] = useState(0);

  useEffect(() => {
    systemContainerFrames.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, []);

  useEffect(() => {
    setContainerFrame(0);
    if (!active) return;

    const timers = systemContainerFrames.slice(1).map((_, index) =>
      window.setTimeout(() => setContainerFrame(index + 1), 850 + index * 480),
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [active]);

  return (
    <section className={chapterClass(active, "system-chapter system-slide")} aria-hidden={!active} inert={!active}>
      <header className="system-headline">
        <p>O mercado mudou</p>
        <span />
        <h2>Não é uma academia.<br/>É um <strong>sistema<br/>operacional fitness.</strong></h2>
        <small>Uma plataforma completa que combina tecnologia,<br/>automação e eficiência para entregar o melhor<br/>treino em <b>36 minutos.</b></small>
      </header>

      <div className="system-benefits">
        {systemBenefits.map((benefit, index) => (
          <article key={benefit.title} style={{ "--benefit": index } as CSSProperties}>
            <SystemGlyph name={benefit.icon}/>
            <div><b>{benefit.title}</b><span>{benefit.detail}</span></div>
          </article>
        ))}
      </div>

      <div className="system-flow">
        <h3>Fluxo operacional</h3>
        <div>
          {systemFlow.map((step, index) => (
            <article key={step.title} style={{ "--flow": index } as CSSProperties}>
              <SystemGlyph name={step.icon}/>
              <b>{step.title}</b><span>{step.detail}</span>
              {index < systemFlow.length - 1 && <i aria-hidden="true">→</i>}
            </article>
          ))}
        </div>
      </div>

      <div className="system-stage">
        <div className="system-aura" aria-hidden="true"/>
        <img
          className="system-container-sequence"
          src={systemContainerFrames[containerFrame]}
          alt="Container Fast Treino abrindo sua cobertura"
          draggable={false}
        />
        <span className="system-scan" aria-hidden="true"/>
        <div className="system-floor-reflection" aria-hidden="true"/>
      </div>

      <div className="system-metrics">
        <strong>Métricas<br/>do sistema</strong>
        <article><SystemGlyph name="users"/><span>Usuários / dia<b>Até 480</b></span></article>
        <article><SystemGlyph name="clock"/><span>Duração média<b>36 min</b></span></article>
        <article><SystemGlyph name="cycle"/><span>Novo usuário<b>A cada 3 min</b></span></article>
        <article><SystemGlyph name="money"/><span>Custo operacional<b>Até 60% menor</b></span></article>
        <article><SystemGlyph name="chart"/><span>Margem potencial<b>Até 70%</b></span></article>
      </div>
    </section>
  );
}

export function ClockChapter({ active }: BasicProps) {
  const [seconds, setSeconds] = useState(180);
  const [showArrival, setShowArrival] = useState(false);

  useEffect(() => {
    setSeconds(180);
    setShowArrival(false);
    if (!active) return;

    let notificationTimer: number | undefined;
    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          setShowArrival(true);
          if (notificationTimer) window.clearTimeout(notificationTimer);
          notificationTimer = window.setTimeout(() => setShowArrival(false), 1600);
          return 180;
        }
        return value - 1;
      });
    }, 50);

    return () => {
      window.clearInterval(timer);
      if (notificationTimer) window.clearTimeout(notificationTimer);
    };
  }, [active]);

  const formatted = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const circumference = 565.5;
  const offset = circumference * (1 - seconds / 180);

  return (
    <section className={chapterClass(active, "clock-chapter rotation-slide")} aria-hidden={!active} inert={!active}>
      <header className="rotation-headline">
        <p>Uma nova oportunidade</p>
        <h2>A cada <strong>3 minutos</strong></h2>
        <span />
        <small>Modelo de operação inteligente que gera alta rotatividade,<br/>baixo custo operacional e máxima eficiência.</small>
      </header>

      <div className="rotation-stats">
        <article style={{ "--stat": 0 } as CSSProperties}>
          <SystemGlyph name="users"/>
          <div><small>Alta rotatividade</small><strong>20</strong><span>usuários por hora</span></div>
        </article>
        <article style={{ "--stat": 1 } as CSSProperties}>
          <SystemGlyph name="gear"/>
          <div><small>Funciona sozinha</small><strong>100%</strong><span>automatizada</span></div>
        </article>
        <article style={{ "--stat": 2 } as CSSProperties}>
          <SystemGlyph name="money"/>
          <div><small>Baixo custo operacional</small><strong>Até 60%</strong><span>menos custo</span></div>
        </article>
      </div>

      <div className={`rotation-hud ${showArrival ? "arrival" : ""}`}>
        <div className="rotation-clock">
          <svg viewBox="0 0 220 220" aria-hidden="true"><circle className="clock-track" cx="110" cy="110" r="90" /><circle className="clock-progress" cx="110" cy="110" r="90" style={{ strokeDasharray: circumference, strokeDashoffset: offset }} /></svg>
          <div><strong>{formatted}</strong><span>minutos</span></div>
        </div>
        <article>
          <b>1 novo usuário</b>
          <strong>a cada 3 minutos</strong>
          <span>Fluxo contínuo.<br/>Resultados constantes.</span>
        </article>
      </div>

      {showArrival && (
        <div className="rotation-arrival-notice" role="status" aria-live="polite">
          <SystemGlyph name="users"/>
          <div><b>Novo usuário liberado</b><span>Próximo ciclo iniciado automaticamente</span></div>
          <i aria-hidden="true">+1</i>
        </div>
      )}

      <div className="rotation-container">
        <div className="rotation-glow" aria-hidden="true"/>
        <img src="/assets/rotation-container-people.webp" alt="Container Fast Treino com usuários entrando e saindo" draggable={false}/>
        <div className="rotation-user-pulse" aria-hidden="true"><i/><i/><i/><span>+1</span></div>
      </div>

      <div className="rotation-process">
        <span className="rotation-flow-beam" aria-hidden="true"/>
        {[
          { icon: "face" as SystemGlyphName, title: "Reconhecimento facial", detail: "Acesso liberado em 1 segundo" },
          { icon: "qr" as SystemGlyphName, title: "Entrada inteligente", detail: "Fluxo contínuo sem filas" },
          { icon: "play" as SystemGlyphName, title: "Treino de 36 minutos", detail: "Estações guiadas e otimizadas" },
          { icon: "chart" as SystemGlyphName, title: "Resultados comprovados", detail: "Performance, saúde e bem-estar" },
          { icon: "cycle" as SystemGlyphName, title: "Saída automática", detail: "Pronto para o próximo" },
        ].map((step, index) => (
          <article key={step.title} style={{ "--step": index } as CSSProperties}>
            <SystemGlyph name={step.icon}/>
            <div><b>{step.title}</b><span>{step.detail}</span></div>
            {index < 4 && <i aria-hidden="true">→</i>}
          </article>
        ))}
      </div>
    </section>
  );
}

export function RevenueChapter({ active }: BasicProps) {
  const [accesses, setAccesses] = useState(480);
  const [ticket, setTicket] = useState(19.9);
  const [days, setDays] = useState(30);
  const monthly = Math.round(accesses * ticket * days);
  const factors = [0.32, 0.48, 0.63, 0.81, 1];
  return (
    <section className={chapterClass(active, "revenue-chapter")} aria-hidden={!active} inert={!active}>
      <div className="chapter-heading">
        <p className="eyebrow reveal d1">Modelo de alta rotação</p>
        <h2 className="section-title reveal d2"><span>{ticket.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span> de cada vez.</h2>
        <p className="lede reveal d3">Ajuste os indicadores e acompanhe a projeção mensal em tempo real.</p>
      </div>
      <div className="revenue-grid reveal d3">
        <div className="control-panel">
          <label><span>Acessos por dia <b>{accesses}</b></span><input type="range" min="120" max="960" step="20" value={accesses} onChange={(event) => setAccesses(Number(event.target.value))} /></label>
          <label><span>Ticket por acesso <b>R$ {ticket.toFixed(2).replace(".", ",")}</b></span><input type="range" min="9.9" max="39.9" step="1" value={ticket} onChange={(event) => setTicket(Number(event.target.value))} /></label>
          <label><span>Dias de operação <b>{days}</b></span><input type="range" min="20" max="31" value={days} onChange={(event) => setDays(Number(event.target.value))} /></label>
          <div className="live-total"><small>Receita operacional projetada</small><strong>{money(monthly)}</strong><span>Simulação ilustrativa com os parâmetros selecionados.</span></div>
        </div>
        <div className="chart-panel">
          <div className="live-badge"><i /> Receita em tempo real</div>
          <div className="bar-chart">
            {factors.map((factor, index) => <div className="bar-column" key={factor}><span style={{ height: `${factor * 100}%` }}><b>{money(monthly * factor)}</b></span><small>Mês {index * 3 + 1}</small></div>)}
          </div>
          <div className="chart-foot"><span><b>{accesses}</b> acessos/dia</span><span><b>{days}</b> dias</span><span><b>{money(ticket)}</b> ticket</span></div>
        </div>
      </div>
    </section>
  );
}

const ecosystem = [
  { title: "Reconhecimento facial", subtitle: "Acesso rápido e seguro", metric: "100%", label: "automatizado", screen: "ACESSO LIBERADO", detail: "Identidade verificada em tempo real" },
  { title: "Telas de treino", subtitle: "Orientação e cadência", metric: "00:36", label: "próxima troca", screen: "SUPINO HORIZONTAL", detail: "Execução visual • estação 01" },
  { title: "Performance", subtitle: "Evolução e frequência", metric: "92%", label: "índice geral", screen: "SEU PROGRESSO", detail: "56 treinos concluídos" },
  { title: "App Fast Treino", subtitle: "Jornada completa", metric: "26", label: "passes restantes", screen: "OLÁ, NICOLAS", detail: "Mais treino, mais progresso" },
];

export function EcosystemChapter({ active }: BasicProps) {
  const [selected, setSelected] = useState(0);
  const item = ecosystem[selected];
  return (
    <section className={chapterClass(active, "ecosystem-chapter")} aria-hidden={!active} inert={!active}>
      <div className="chapter-heading">
        <p className="eyebrow reveal d1">Ecossistema digital</p>
        <h2 className="section-title reveal d2">Tecnologia no lugar <span>da burocracia.</span></h2>
      </div>
      <div className="ecosystem-layout reveal d3">
        <div className="eco-nodes left-nodes">
          {ecosystem.slice(0, 2).map((node, index) => <button key={node.title} onClick={() => setSelected(index)} className={selected === index ? "active" : ""}><i>0{index + 1}</i><span><b>{node.title}</b><small>{node.subtitle}</small></span></button>)}
        </div>
        <div className="phone-shell">
          <span className="phone-speaker" />
          <div className="phone-screen" key={item.title}>
            <div className="phone-head"><i>FT</i><span>12:47</span></div>
            <small>{item.screen}</small><h3>{item.metric}</h3><b>{item.label}</b><p>{item.detail}</p>
            <div className="phone-chart"><span /><span /><span /><span /><span /><span /></div>
            <div className="phone-actions"><i>⌂</i><i>◷</i><i className="active">◆</i><i>▦</i></div>
          </div>
        </div>
        <div className="eco-nodes right-nodes">
          {ecosystem.slice(2).map((node, index) => <button key={node.title} onClick={() => setSelected(index + 2)} className={selected === index + 2 ? "active" : ""}><i>0{index + 3}</i><span><b>{node.title}</b><small>{node.subtitle}</small></span></button>)}
        </div>
      </div>
      <div className="cloud-row reveal d4"><span>Smartwatch</span><i /> <span>Tablet</span><i /> <b>Dados 100% na nuvem</b><i /> <span>Dashboard</span><i /> <span>App</span></div>
    </section>
  );
}

const regions = [
  { name: "Norte", states: "AC • AM • AP • PA • RO • RR • TO", x: 30, y: 22 },
  { name: "Nordeste", states: "AL • BA • CE • MA • PB • PE • PI • RN • SE", x: 66, y: 35 },
  { name: "Centro-Oeste", states: "DF • GO • MT • MS", x: 47, y: 52 },
  { name: "Sudeste", states: "ES • MG • RJ • SP", x: 63, y: 69 },
  { name: "Sul", states: "PR • RS • SC", x: 48, y: 84 },
];

export function ExpansionChapter({ active }: BasicProps) {
  const [selected, setSelected] = useState(3);
  const region = regions[selected];
  return (
    <section className={chapterClass(active, "expansion-chapter")} aria-hidden={!active} inert={!active}>
      <div className="copy-column">
        <p className="eyebrow reveal d1">Expansão</p>
        <h2 className="section-title reveal d2">O que ainda não existe <span>na maioria das cidades.</span></h2>
        <p className="lede reveal d3">Selecione uma região para iniciar uma leitura de mercado.</p>
        <div className="region-detail reveal d4" key={region.name}><small>Região selecionada</small><h3>{region.name}</h3><p>{region.states}</p><button className="text-button">Analisar potencial <b>→</b></button></div>
      </div>
      <div className="territory-panel reveal d3">
        <div className="territory-map">
          <div className="map-shape" aria-hidden="true" />
          {regions.map((item, index) => <button key={item.name} style={{ left: `${item.x}%`, top: `${item.y}%` }} onClick={() => setSelected(index)} className={selected === index ? "active" : ""}><i /><span>{item.name}</span></button>)}
        </div>
        <div className="opportunity-cards"><article><strong>94%</strong><span>das cidades ainda não têm Fast Treino</span></article><article><strong>+4.000</strong><span>cidades com mercado potencial</span></article></div>
        <div className="expansion-flow"><span><b>01</b> Identificamos</span><i>→</i><span><b>02</b> Analisamos</span><i>→</i><span><b>03</b> Implantamos</span><i>→</i><span><b>04</b> Lideramos</span></div>
      </div>
    </section>
  );
}

export function FormatsChapter({ active, onNavigate }: NavigateProps) {
  const [modelIndex, setModelIndex] = useState(0);
  const model = models[modelIndex];
  const image = model.images[0];
  return (
    <section className={chapterClass(active, "models-chapter")} aria-hidden={!active} inert={!active}>
      <div className="chapter-heading compact-heading"><p className="eyebrow reveal d1">Uma plataforma</p><h2 className="section-title reveal d2">Cinco <span>formatos.</span></h2></div>
      <div className="model-explorer reveal d3">
        <div className="model-tabs" role="tablist" aria-label="Modelos Fast Treino">
          {models.map((item, index) => <button key={item.name} className={index === modelIndex ? "active" : ""} onClick={() => setModelIndex(index)} role="tab" aria-selected={index === modelIndex}><small>0{index + 1}</small><b>{item.name}</b><span>{item.area}</span></button>)}
        </div>
        <div className="model-studio">
          <div className="model-copy" key={`${model.name}-copy`}><span className="status-pill">{model.accent}</span><h3>{model.name}</h3><p>{model.area} <i>•</i> {model.equipment} equipamentos</p><button className="text-button" onClick={() => onNavigate(modelIndex + 8)}>Explorar modelo <b>→</b></button></div>
          <div className="model-image-wrap" key={image.src}><img className={`model-image clip-${image.clip}`} src={image.src} alt={image.alt} draggable={false} /><span className="scan-line" /></div>
        </div>
      </div>
    </section>
  );
}

const hotspotLabels = ["Entrada digital", "Fluxo guiado", "Estações", "Telas de treino", "Saída inteligente"];

export function ModelChapter({ active, model, number }: BasicProps & { model: ModelSpec; number: number }) {
  const [view, setView] = useState(0);
  const [hotspot, setHotspot] = useState(2);
  const image = model.images[Math.min(view, model.images.length - 1)];
  return (
    <section className={chapterClass(active, "model-detail-chapter")} aria-hidden={!active} inert={!active}>
      <div className="model-detail-copy reveal d1">
        <p className="eyebrow">Modelo {String(number).padStart(2, "0")}</p>
        <h2 className="model-name">{model.name}</h2>
        <div className="area-line"><strong>{model.area}</strong><span>{model.accent}</span></div>
        <p className="model-description">{model.description}</p>
        <div className="tag-row">{model.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {model.images.length > 1 && <div className="view-toggle">{model.images.map((item, index) => <button key={item.label} onClick={() => setView(index)} className={view === index ? "active" : ""}>{item.label}</button>)}</div>}
      </div>
      <div className="model-detail-visual reveal d2">
        <div className="inspection-label"><i /> Arraste o olhar • clique nos pontos</div>
        <img key={image.src} className={`detail-render clip-${image.clip}`} src={image.src} alt={image.alt} draggable={false} />
        <div className="detail-hotspots">
          {hotspotLabels.map((label, index) => <button key={label} className={hotspot === index ? "active" : ""} style={{ "--x": `${14 + index * 18}%`, "--y": `${index % 2 ? 66 : 40}%` } as CSSProperties} onClick={() => setHotspot(index)} aria-label={label}><i /> <span>{label}</span></button>)}
        </div>
        <div className="hotspot-detail" key={hotspot}><small>Ponto {hotspot + 1}</small><b>{hotspotLabels[hotspot]}</b><span>Parte integrada da experiência operacional {model.name}.</span></div>
      </div>
      <div className="model-stats reveal d4">
        <article><small>Atendimentos/mês</small><strong>{model.attendance}</strong></article>
        <article><small>Aparelhos por estação</small><strong>{model.perStation}</strong></article>
        <article><small>Receita operacional</small><strong>{money(model.revenue)}<i>/mês</i></strong></article>
        <article><small>Investimento</small><strong>{money(model.investment)}</strong></article>
      </div>
    </section>
  );
}

export function ProofChapter({ active }: BasicProps) {
  return (
    <section className={chapterClass(active, "proof-chapter")} aria-hidden={!active} inert={!active}>
      <div className="copy-column">
        <p className="eyebrow reveal d1">Estrutura operacional</p>
        <h2 className="section-title reveal d2">Preparado para o <span>mundo real.</span></h2>
        <p className="lede reveal d3">Arquitetura, fluxo, equipamentos e tecnologia pensados como um único sistema.</p>
        <div className="proof-list reveal d4"><span><i>01</i><b>Estrutura</b> Cinco formatos para diferentes mercados.</span><span><i>02</i><b>Operação</b> Jornada guiada e automatizada.</span><span><i>03</i><b>Tecnologia</b> Acesso, telas, dados e performance.</span></div>
      </div>
      <div className="render-gallery reveal d3">
        <figure className="gallery-main"><img className="clip-max" src="/assets/max-top-exterior.webp" alt="Fachada Max Top" /><figcaption>Max Top • 500 m²</figcaption></figure>
        <figure><img className="clip-container" src="/assets/container-perspective.webp" alt="Container Fast Treino" /><figcaption>Container • 40 m²</figcaption></figure>
        <figure><img className="clip-standard" src="/assets/standard.webp" alt="Standard Fast Treino" /><figcaption>Standard • 400 m²</figcaption></figure>
      </div>
      <div className="proof-stats reveal d5"><article><strong>Até R$ 1,7M</strong><span>receita operacional/mês</span></article><article><strong>86.400</strong><span>atendimentos/mês</span></article><article><strong>72</strong><span>equipamentos</span></article></div>
    </section>
  );
}

export function CtaChapter({ active, onNavigate }: NavigateProps) {
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const model = models[selected];
  const message = `Olá! Conheci a experiência Fast Treino e tenho interesse em receber informações sobre a franquia e o modelo ${model.name} (${model.area}).`;
  const whatsapp = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); }
  };
  return (
    <section className={chapterClass(active, "cta-chapter")} aria-hidden={!active} inert={!active}>
      <div className="cta-copy">
        <p className="eyebrow reveal d1">O futuro do fitness já começou</p>
        <h2 className="display reveal d2">Faça parte da <span>primeira geração.</span></h2>
        <p className="lede reveal d3">Escolha o formato de interesse e leve uma mensagem pronta para o WhatsApp.</p>
        <div className="cta-models reveal d4">{models.map((item, index) => <button key={item.name} onClick={() => setSelected(index)} className={selected === index ? "active" : ""}><b>{item.name}</b><span>{item.area}</span></button>)}</div>
        <div className="message-preview reveal d5"><small>Mensagem pronta</small><p>{message}</p><button onClick={copy}>{copied ? "Mensagem copiada" : "Copiar mensagem"}</button></div>
        <div className="action-row reveal d5"><a className="primary-button whatsapp-button" href={whatsapp} target="_blank" rel="noreferrer">Solicitar franquia pelo WhatsApp <b>↗</b></a><button className="text-button" onClick={() => onNavigate(0)}>Recomeçar experiência</button></div>
      </div>
      <div className="cta-visual reveal d3">
        <div className="cta-glow" />
        <img className={`clip-${model.images[0].clip}`} src={model.images[0].src} alt={`Modelo selecionado: ${model.name}`} draggable={false} />
        <div className="selection-card"><small>Modelo selecionado</small><strong>{model.name}</strong><span>{model.area} • a partir de {money(model.investment)}</span></div>
      </div>
    </section>
  );
}
