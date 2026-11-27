import { Check, ShieldCheck, Star } from "lucide-react";
import { Reveal, SectionTitle } from "./Reveal";
import { CHECKOUT_URL } from "@/lib/offer";

const BENEFITS = [
  "Catálogo completo com +20 áudios e frequências binaurais",
  "Biblioteca completa com 20 estratégias operacionais e checklists interativos",
  "App Mobile 100% Offline (Zero conexão necessária, dados seguros no celular)",
  "Plataforma Web dedicada para sua estação de trading (ProfitChart e TradingView)",
  "Tarot Trader com histórico de diagnósticos e arquétipos comportamentais",
  "S.O.S Anti-Tilt imediato com protocolo de respiração 4-7-8",
  "Acesso a todas as novas cartas e atualizações futuras",
];

export function Pricing() {
  return (
    <section id="planos" className="hero-glow relative py-20 sm:py-28">
      <div className="section-shell">
        <Reveal>
          <SectionTitle
            eyebrow="Transparência & Acesso PRO"
            title="Planos Flexíveis e Acesso Trader PRO"
            subtitle="Escolha a modalidade ideal para a sua jornada e blinde o seu operacional hoje mesmo."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="animate-pulse-glow glass-card relative mx-auto mt-14 max-w-2xl rounded-3xl border-amber/40 p-7 sm:p-10">
            <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-accent-foreground">
              <Star className="size-3.5" /> Lote Fundador
            </span>

            <h3 className="text-center text-lg font-extrabold uppercase tracking-wider">
              Plano Trader PRO
            </h3>

            <div className="mt-6 text-center">
              <p className="text-2xl font-extrabold leading-tight sm:text-3xl text-gradient-gold">
                Planos Mensal, Anual e Vitalício
              </p>
              <p className="mt-2 text-sm font-semibold text-foreground/90">
                Consulte as condições promocionais no aplicativo e na plataforma
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                Disponível para início imediato. Desbloqueio seguro e integrado via Google Play e Plataforma Web.
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-foreground/90">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-amber/15 text-amber">
                    <Check className="size-3.5" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 flex items-center justify-center rounded-2xl bg-accent px-6 py-4 text-center text-sm font-extrabold uppercase tracking-wide text-accent-foreground transition-transform hover:scale-[1.015] active:scale-95 sm:text-base"
            >
              Quero desbloquear meu acesso PRO agora
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Processamento seguro • Liberação imediata • 7 dias de garantia incondicional
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="glass-card mx-auto mt-10 flex max-w-2xl items-start gap-4 rounded-2xl border-amber/25 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-amber/15 text-amber shadow-glow-amber">
              <ShieldCheck className="size-6" />
            </span>
            <div>
              <h4 className="text-base font-extrabold">Garantia blindada de 7 dias</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Teste por 7 dias. Se não transformar sua disciplina nas telas, devolvemos 100% do
                valor com 1 clique.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
