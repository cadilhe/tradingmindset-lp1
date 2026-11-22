import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Shield,
  Lock,
  ArrowLeft,
  Printer,
  Mail,
  Building2,
  CheckCircle2,
  AlertTriangle,
  Server,
  Bell,
  Smartphone,
  ExternalLink,
} from "lucide-react";

const TITLE = "Política de Privacidade — Trading Mindset & Discipline Companion";
const DESCRIPTION =
  "Política de Privacidade oficial do aplicativo Trading Mindset & Discipline Companion (Trader PRO). Saiba como tratamos seus dados com privacidade por design, em conformidade com a LGPD e GDPR.";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: PrivacyPage,
});

export function PrivacyPage() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-background-deep text-foreground antialiased selection:bg-cyan/30 selection:text-cyan">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-all hover:border-cyan/40 hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>Voltar ao Hub</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-lg border border-cyan/40 bg-cyan/10 text-cyan">
              <Shield className="size-4" />
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider">
              Trading Mindset <b className="text-amber">PRO</b>
            </span>
          </div>

          <button
            onClick={handlePrint}
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card/60 px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-all hover:bg-card hover:text-foreground"
          >
            <Printer className="size-3.5" />
            <span className="hidden sm:inline">Imprimir / Salvar PDF</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
        {/* Document Header Card */}
        <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-10 backdrop-blur-sm">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan">
            <Lock className="size-3.5" /> Documento Legal Oficial
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Política de Privacidade
          </h1>
          <p className="mt-2 text-base text-cyan font-semibold">
            Trading Mindset & Discipline Companion (Trader PRO)
          </p>

          <div className="mt-6 flex flex-wrap gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <div>
              <span className="font-semibold text-foreground">Última atualização:</span>{" "}
              26 de Outubro de 2026
            </div>
            <div>
              <span className="font-semibold text-foreground">Desenvolvedor:</span>{" "}
              TradingPlan / KDG Labs
            </div>
            <div>
              <span className="font-semibold text-foreground">Contato:</span>{" "}
              <a
                href="mailto:contato@tradingplan.com.br"
                className="text-cyan underline hover:text-cyan/80"
              >
                contato@tradingplan.com.br
              </a>
            </div>
          </div>
        </div>

        {/* Policy Body */}
        <div className="mt-10 space-y-10 text-sm leading-relaxed text-muted-foreground">
          {/* 1. Visão Geral */}
          <section className="rounded-2xl border border-border bg-card/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan/15 text-xs font-bold text-cyan">
                1
              </span>
              Visão Geral e Privacidade por Design
            </h2>
            <p className="mt-4">
              O <strong>Trading Mindset & Discipline Companion</strong> (&ldquo;nós&rdquo;, &ldquo;nosso&rdquo; ou
              &ldquo;aplicativo&rdquo;) valoriza e respeita a privacidade de seus usuários. Esta
              Política de Privacidade descreve como tratamos as informações coletadas ou geradas
              durante a utilização do nosso aplicativo móvel (Android / iOS) e de sua versão web.
            </p>
            <div className="mt-4 rounded-xl border border-emerald/30 bg-emerald/10 p-4 text-emerald-200">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-emerald mt-0.5" />
                <p className="text-xs sm:text-sm text-foreground">
                  <strong>Compromisso Fundamental:</strong> Nós aplicamos{" "}
                  <strong>privacidade por design</strong>. Não vendemos, não alugamos e não
                  compartilhamos seus dados pessoais, operacionais ou comportamentais com corretoras,
                  bancos, empresas de publicidade ou quaisquer terceiros.
                </p>
              </div>
            </div>
          </section>

          {/* 2. Dados Coletados */}
          <section className="rounded-2xl border border-border bg-card/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan/15 text-xs font-bold text-cyan">
                2
              </span>
              Dados Coletados e Finalidades
            </h2>

            <div className="mt-6 space-y-6">
              <div className="rounded-xl border border-border bg-background-deep/50 p-5">
                <h3 className="font-bold text-foreground flex items-center gap-2">
                  <Smartphone className="size-4 text-cyan" /> 2.1. Dados Armazenados Localmente no
                  Dispositivo (Modo Offline)
                </h3>
                <p className="mt-2 text-xs leading-relaxed">
                  Por padrão, a maior parte das informações operacionais do aplicativo é armazenada
                  estritamente no armazenamento local do seu próprio aparelho (
                  <code className="text-cyan font-mono text-[11px]">AsyncStorage</code> /{" "}
                  <code className="text-cyan font-mono text-[11px]">FileSystem</code>):
                </p>
                <ul className="mt-3 space-y-1.5 list-disc pl-5 text-xs">
                  <li>
                    <strong>Checklists Operacionais:</strong> Respostas aos checklists de Pré-Market,
                    Sniper Entry e Pós-Market;
                  </li>
                  <li>
                    <strong>Scores de Disciplina:</strong> Cálculo de aderência ao plano operacional
                    (0 a 100%) e histórico de consistência diária;
                  </li>
                  <li>
                    <strong>Cartas do Tarot Trader:</strong> Leituras diárias, diagnósticos
                    comportamentais e histórico de até 90 dias;
                  </li>
                  <li>
                    <strong>Regras Personalizadas:</strong> Princípios operacionais e parâmetros de
                    risco definidos individualmente pelo usuário;
                  </li>
                  <li>
                    <strong>Cache de Áudios:</strong> Faixas de mentalidade e ondas binaurais baixadas
                    para reprodução sem conexão à internet.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-background-deep/50 p-5">
                <h3 className="font-bold text-foreground flex items-center gap-2">
                  <Server className="size-4 text-amber" /> 2.2. Dados de Autenticação e Nuvem
                  (Usuários PRO / Registrados)
                </h3>
                <p className="mt-2 text-xs leading-relaxed">
                  Para os usuários que optam por autenticar-se e ativar a sincronização em nuvem:
                </p>
                <ul className="mt-3 space-y-1.5 list-disc pl-5 text-xs">
                  <li>
                    <strong>E-mail e Senha Criptografada:</strong> Utilizados exclusivamente para
                    criação de conta, login e validação do nível de acesso (Free, PRO ou Superadmin)
                    através de infraestrutura segura Supabase;
                  </li>
                  <li>
                    <strong>Identificador Único (UUID):</strong> Para associar seu plano e dados
                    sincronizados à sua conta de forma unívoca;
                  </li>
                  <li>
                    <strong>Registro de Assinatura/Licença:</strong> Status da assinatura
                    (ativo/inativo) e validade, vinculados ao seu e-mail de compra na plataforma de
                    pagamento (ex: Kiwify ou Hotmart).
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-background-deep/50 p-5">
                <h3 className="font-bold text-foreground flex items-center gap-2">
                  <AlertTriangle className="size-4 text-muted-foreground" /> 2.3. Informações
                  Técnicas e de Diagnóstico
                </h3>
                <p className="mt-2 text-xs leading-relaxed">
                  Podemos receber dados técnicos anônimos de desempenho e relatórios agregados de
                  falhas (crash reports) fornecidos pelas lojas oficiais (Google Play Console e Apple
                  App Store Connect) exclusivamente para fins de correção de instabilidades e
                  melhoria contínua da experiência de uso.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Permissões de Dispositivo */}
          <section className="rounded-2xl border border-border bg-card/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan/15 text-xs font-bold text-cyan">
                3
              </span>
              Permissões de Dispositivo Solicitadas
            </h2>
            <p className="mt-4">
              O aplicativo solicita apenas as permissões estritamente necessárias para o funcionamento
              de suas ferramentas práticas:
            </p>

            <div className="mt-6 overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-card/60 text-foreground font-semibold">
                  <tr>
                    <th className="p-3 sm:p-4">Permissão Android</th>
                    <th className="p-3 sm:p-4">Finalidade Específica no App</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="p-3 sm:p-4 font-mono text-cyan">POST_NOTIFICATIONS</td>
                    <td className="p-3 sm:p-4">
                      Envio de lembretes operacionais programados (abertura/fechamento de mercado) e
                      notificações de notícias macroeconômicas de alto impacto (Payroll, CPI, Copom).
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-mono text-cyan">SCHEDULE_EXACT_ALARM</td>
                    <td className="p-3 sm:p-4">
                      Garantir que os alertas de notícias macro soem com precisão no minuto exato antes
                      do evento, permitindo que o trader proteja posições a tempo.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-mono text-cyan">RECEIVE_BOOT_COMPLETED</td>
                    <td className="p-3 sm:p-4">
                      Restaurar os alarmes e lembretes previamente configurados pelo usuário após o
                      aparelho ser reiniciado.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-mono text-cyan">
                      FOREGROUND_SERVICE & MEDIA_PLAYBACK
                    </td>
                    <td className="p-3 sm:p-4">
                      Permitir a reprodução contínua de áudios de mentalidade, meditações guiadas e
                      frequências binaurais com a tela desligada ou em segundo plano.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-mono text-cyan">VIBRATE</td>
                    <td className="p-3 sm:p-4">
                      Feedback tátil suave durante a técnica de respiração guiada 4-7-8 no S.O.S
                      Anti-Tilt e nas confirmações de checklist.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4 font-mono text-cyan">MODIFY_AUDIO_SETTINGS</td>
                    <td className="p-3 sm:p-4">
                      Ajuste de volume e roteamento acústico para reprodução ideal em fones de ouvido.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-xl border border-border bg-card/60 p-4 text-xs">
              <strong className="text-foreground">Declaração de Não-Acesso:</strong> O aplicativo{" "}
              <span className="text-profit font-semibold">NÃO solicita nem acessa</span> microfone,
              câmera, lista de contatos, localização GPS, SMS nem galeria de fotos.
            </div>
          </section>

          {/* 4. Compartilhamento com Terceiros */}
          <section className="rounded-2xl border border-border bg-card/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan/15 text-xs font-bold text-cyan">
                4
              </span>
              Compartilhamento de Dados com Terceiros
            </h2>
            <p className="mt-4">
              Não comercializamos nem compartilhamos dados com corretores ou parceiros de publicidade.
              Os únicos serviços de infraestrutura utilizados são:
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>
                <strong>Supabase Inc.:</strong> Provedor de infraestrutura de nuvem, autenticação
                criptografada e banco de dados PostgreSQL com políticas estritas de isolamento
                (Row-Level Security);
              </li>
              <li>
                <strong>Google Play / Apple App Store:</strong> Plataformas oficiais de distribuição
                dos pacotes de instalação e verificação de integridade do app.
              </li>
            </ul>
          </section>

          {/* 5. Segurança da Informação */}
          <section className="rounded-2xl border border-border bg-card/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan/15 text-xs font-bold text-cyan">
                5
              </span>
              Segurança da Informação
            </h2>
            <p className="mt-4">
              Adotamos medidas técnicas e organizacionais rígidas para resguardar seus dados:
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>
                Comunicação protegida por criptografia de ponta a ponta em trânsito via protocolo{" "}
                <strong>HTTPS / TLS 1.3</strong>;
              </li>
              <li>
                Senhas protegidas com algoritmos criptográficos robustos de hash (nunca armazenadas
                em texto simples);
              </li>
              <li>
                Políticas de <strong>Row Level Security (RLS)</strong> no banco de dados, impedindo
                que qualquer usuário consulte ou modifique registros pertencentes a outro usuário.
              </li>
            </ul>
          </section>

          {/* 6. Direitos do Usuário (LGPD e GDPR) */}
          <section className="rounded-2xl border border-border bg-card/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan/15 text-xs font-bold text-cyan">
                6
              </span>
              Seus Direitos (LGPD e GDPR)
            </h2>
            <p className="mt-4">
              Em total conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)
              e o Regulamento Geral de Proteção de Dados (GDPR), você tem direito a:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-background-deep/40 p-4">
                <span className="font-bold text-foreground">✓ Confirmação e Acesso</span>
                <p className="mt-1 text-xs">
                  Saber se realizamos tratamento de seus dados e solicitar cópia integral das
                  informações vinculadas à sua conta.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background-deep/40 p-4">
                <span className="font-bold text-foreground">✓ Correção de Dados</span>
                <p className="mt-1 text-xs">
                  Solicitar a atualização ou correção de dados pessoais incompletos, inexatos ou
                  desatualizados.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background-deep/40 p-4">
                <span className="font-bold text-foreground">✓ Exclusão de Conta e Dados</span>
                <p className="mt-1 text-xs">
                  Exigir a eliminação completa e irrevogável de sua conta e de todos os dados
                  armazenados na nuvem a qualquer momento.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background-deep/40 p-4">
                <span className="font-bold text-foreground">✓ Revogação de Permissões</span>
                <p className="mt-1 text-xs">
                  Revogar permissões de notificações ou alarmes diretamente pelas configurações do
                  sistema operacional do seu aparelho.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-cyan/30 bg-cyan/5 p-4 text-xs">
              <span className="font-bold text-cyan">Como solicitar a exclusão de dados:</span>
              <p className="mt-1">
                Basta enviar um e-mail para{" "}
                <a
                  href="mailto:contato@tradingplan.com.br"
                  className="font-semibold text-cyan underline hover:text-cyan/80"
                >
                  contato@tradingplan.com.br
                </a>{" "}
                com o assunto &ldquo;Exclusão de Dados — Trading Mindset&rdquo; informando o e-mail
                cadastrado. O expurgo completo em nossos servidores é processado em até 15 dias
                corridos.
              </p>
            </div>
          </section>

          {/* 7. Retenção e Exclusão */}
          <section className="rounded-2xl border border-border bg-card/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan/15 text-xs font-bold text-cyan">
                7
              </span>
              Retenção e Descarte de Dados
            </h2>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>
                <strong>Dados Locais:</strong> Persistem no dispositivo do usuário e podem ser
                apagados a qualquer instante limpando o armazenamento do app ou desinstalando-o;
              </li>
              <li>
                <strong>Dados em Nuvem:</strong> Mantidos enquanto a conta estiver ativa. Mediante
                solicitação de encerramento, todos os registros correlacionados são definitivamente
                apagados.
              </li>
            </ul>
          </section>

          {/* 8. Menores de Idade */}
          <section className="rounded-2xl border border-border bg-card/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan/15 text-xs font-bold text-cyan">
                8
              </span>
              Proteção de Menores
            </h2>
            <p className="mt-4">
              O aplicativo é voltado para a disciplina operacional de traders nos mercados
              financeiros e destina-se estritamente a indivíduos com idade igual ou superior a{" "}
              <strong>18 anos</strong>. Não coletamos intencionalmente dados de menores de idade.
            </p>
          </section>

          {/* 9. Alterações */}
          <section className="rounded-2xl border border-border bg-card/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan/15 text-xs font-bold text-cyan">
                9
              </span>
              Atualizações desta Política
            </h2>
            <p className="mt-4">
              Podemos revisar esta Política de Privacidade para acompanhar novas funcionalidades do
              aplicativo ou atualizações regulatórias. Notificações sobre alterações materiais serão
              destacadas na versão atualizada do aplicativo ou em nosso site oficial.
            </p>
          </section>

          {/* 10. Contato e Encarregado */}
          <section className="rounded-2xl border border-cyan/40 bg-card/50 p-6 sm:p-8 shadow-glow-cyan">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="grid size-7 place-items-center rounded-lg bg-cyan text-xs font-bold text-primary-foreground">
                10
              </span>
              Canal de Atendimento e Encarregado (DPO)
            </h2>
            <p className="mt-4">
              Para esclarecer dúvidas, exercer seus direitos da LGPD ou enviar sugestões sobre a
              privacidade de nossos serviços:
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-border bg-background-deep/60 p-4">
                <Mail className="size-5 text-cyan shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-muted-foreground">E-mail Oficial</span>
                  <a
                    href="mailto:contato@tradingplan.com.br"
                    className="block text-sm font-bold text-foreground hover:text-cyan"
                  >
                    contato@tradingplan.com.br
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border bg-background-deep/60 p-4">
                <Building2 className="size-5 text-cyan shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-muted-foreground">Desenvolvedor & Portal</span>
                  <a
                    href="https://tradingplan.com.br"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm font-bold text-foreground hover:text-cyan"
                  >
                    tradingplan.com.br <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer actions */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground print:hidden">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-semibold text-foreground hover:text-cyan"
          >
            <ArrowLeft className="size-4" /> Voltar à Página Principal
          </Link>
          <p>© 2026 Trading Mindset & Discipline Companion. Todos os direitos reservados.</p>
        </div>
      </main>
    </div>
  );
}
