"use client";

import AstroAssociationTemplate from "@/components/ui/astro-association-template";

// Quando criar o link de checkout (Kiwify, Hotmart, Cakto, etc.), cole aqui:
const CHECKOUT_URL = "";

export default function Home() {
  const handleCheckout = () => {
    if (CHECKOUT_URL) {
      window.open(CHECKOUT_URL, "_blank", "noopener,noreferrer");
      return;
    }
    const el = document.querySelector('[data-section="join"]');
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AstroAssociationTemplate
      brand="CÓDIGO DARK"
      defaultTheme="dark"
      palette="nebula"
      paletteSwitcher={true}
      seed={2027}
      skyDate="2027-01-01"
      nav={[
        { label: "Método", target: "mission" },
        { label: "Módulos", target: "projects" },
        { label: "Roteiro 2027", target: "nights" },
        { label: "Sobre Ian", target: "about" },
        { label: "Garantir R$ 9,90", target: "join" },
      ]}
      navCta="Garantir por R$ 9,90"
      onNavCta={handleCheckout}
      hero={{
        wordmark: "DARK",
        issue: "EDIÇÃO PRÉ-LANÇAMENTO • HYPECLIPS 01/01/2027",
        title: "PÁGINAS DE\nCORTES VIRAIS",
        blurb:
          "O manual prático de R$ 9,90 para sair do zero aos primeiros milhares de seguidores no Instagram, TikTok, YouTube Shorts e Facebook sem aparecer — usando constância matemática, edição em massa e a base que antecede a HypeClips.",
        credit: "Por Ian Vitor de Oliveira Santos • Criador da HypeClips",
        primaryCta: "Quero o PDF por R$ 9,90",
        secondaryCta: "Ver cronograma 2027",
        hint: "Clique nas partículas · ",
      }}
      mission={{
        bandTitle: "CONSTÂNCIA\nVIRA ESCALA",
        kicker: "A CURVA REAL DE CRESCIMENTO",
        meta: [
          "0 → 1K EM 5–7 DIAS",
          "1K → 2K EM 2–3 DIAS",
          "4 PLATAFORMAS INTEGRADAS",
        ],
        title: "Cada nicho tem seu ritmo. A constância é o que destrava o algoritmo.",
        body:
          "Desenvolvendo ferramentas para acelerar edição e automatizar postagens massivas, acompanhei perfis reais saindo do zero. Quando você publica com consistência usando vídeos de terceiros de forma estratégica — promovendo influenciadores, YouTubers e artistas — a curva deixa de ser lenta e vira bola de neve. Tudo validado com dados de mercado (DataReportal, HubSpot, Wyzowl, Buffer e Sprout Social).",
        stats: [
          { value: "5–7d", label: "Média de 0 a 1.000 seguidores" },
          { value: "2–3d", label: "Média de 1.000 a 2.000 seguidores" },
          { value: "R$ 9,90", label: "Manual completo em PDF (17 págs)" },
        ],
      }}
      projectsCopy={{
        title: "DO ZERO\nÀ ESCALA",
        issue: "2026/27",
        ribbonText:
          "CÓDIGO DARK · INSTAGRAM · TIKTOK · YOUTUBE SHORTS · FACEBOOK · HYPECLIPS 01/01/2027 ·",
        body:
          "Um guia direto ao ponto, sem enrolação, estruturado para você montar sua linha de produção de cortes hoje e estar pronto para a automação total em janeiro.",
        heading: "O que você domina dentro do manual",
      }}
      projects={[
        {
          code: "MOD 01",
          title: "Mercado Dark & Dados Reais",
          summary:
            "Por que vídeos curtos lideram o ROI digital e como páginas sem rosto transformam cortes de terceiros em audiência própria.",
          detail:
            "Com base em DataReportal (150M+ de usuários sociais no Brasil), HubSpot (formato #1 de ROI) e Wyzowl (>60% usando IA para escalar vídeo), você entende o valor mútuo de divulgar influenciadores, YouTubers e cantores enquanto constrói um ativo monetizável.",
          status: "open",
          progress: 1,
          goal: "Capítulos 1 & 2 • Validado com fontes",
          cta: "Garantir acesso",
        },
        {
          code: "MOD 02",
          title: "Raio-X das 4 Plataformas",
          summary:
            "Regras atualizadas de monetização para TikTok Creator Rewards, YouTube Shorts (alerta Fev/2027), Instagram e Facebook CMP.",
          detail:
            "Aprenda os requisitos exatos: vídeos >60s no TikTok Creator Rewards, a nova régua de 20M de views no YouTube Shorts a partir de 01/02/2027, e a política de originalidade da Meta contra vídeos com marca d'água.",
          status: "open",
          progress: 1,
          goal: "Capítulo 3 • Comparativo completo",
          cta: "Garantir acesso",
        },
        {
          code: "MOD 03",
          title: "Engenharia & Edição em Lote",
          summary:
            "Ganchos nos 3 primeiros segundos, zona segura de legendas e fluxo de linha de montagem para editar 15–30 cortes de uma vez.",
          detail:
            "Saia do artesanal lento. Veja como minerar picos de retenção, aplicar templates modulares e distribuir o mesmo corte limpo nas 4 redes multiplicando por 4x a chance de viralizar.",
          status: "open",
          progress: 1,
          goal: "Capítulos 4, 5 & 6 • Escala massiva",
          cta: "Garantir acesso",
        },
        {
          code: "MOD 04",
          title: "Lucro Além das Views + HypeClips",
          summary:
            "5 formas de monetizar já nos primeiros 1.000 seguidores e preparação para o pré-lançamento da HypeClips em 01/01/2027.",
          detail:
            "Descubra como lucrar com produtos de ticket baixo (como este modelo), afiliados, divulgação para artistas/podcasts, gestão B2B e como garantir prioridade na HypeClips para gerar cortes virais automáticos.",
          status: "ongoing",
          progress: 0.92,
          goal: "Pré-lançamento HypeClips: 01/01/2027",
          cta: "Entrar na lista VIP",
        },
      ]}
      onContribute={() => handleCheckout()}
      nightsTag="ROTEIRO DE EXECUÇÃO & PRÉ-LANÇAMENTO"
      nightsTitle="Sua jornada até a HypeClips."
      nights={[
        {
          date: "2026-12-10",
          time: "Semana 1",
          title: "Fundação & Primeiros 1.000 Seguidores",
          place: "IG, TikTok, Shorts & FB",
          kind: "Execução",
          target: "Meta: 0 → 1K em 5–7 dias",
          going: 142,
        },
        {
          date: "2026-12-17",
          time: "Semana 2",
          title: "Aceleração de Retenção & Bio Lucrativa",
          place: "Análise de Ganchos",
          kind: "Execução",
          target: "Meta: 1K → 2K em 2–3 dias",
          going: 118,
        },
        {
          date: "2026-12-24",
          time: "Semana 3–4",
          title: "Linha de Montagem em Lote (15–30 cortes)",
          place: "Produção Massiva",
          kind: "Escala",
          target: "60 publicações/semana",
          going: 96,
        },
        {
          date: "2027-01-01",
          time: "00:00",
          title: "Pré-Lançamento Oficial: HypeClips",
          place: "Cortes Automáticos & Virais",
          kind: "HypeClips",
          target: "Acesso antecipado para leitores",
          seats: 500,
          going: 384,
        },
      ]}
      about={{
        tag: "SOBRE O CRIADOR",
        meta: [
          "IAN VITOR DE OLIVEIRA SANTOS",
          "WEB DESIGNER & DEV",
          "IANVITORWEBDESIGNER.COM.BR",
        ],
        role: "Desenvolvedor • Web Designer • Criador da HypeClips",
        title: "Ian Vitor de Oliveira Santos",
        body:
          "Sou Web Designer e desenvolvedor focado em criar ferramentas práticas que resolvem gargalos reais de produção digital. Minha experiência principal com páginas dark nasceu construindo automações para acelerar a edição e viabilizar postagens de vídeo em massa — testando perfis do zero no campo de batalha até transformar esse aprendizado na HypeClips.",
        highlights: [
          { value: "HypeClips", label: "Pré-lançamento 01/01/2027" },
          { value: "4 Redes", label: "IG, TikTok, Shorts & FB" },
          { value: "100%", label: "Foco em velocidade e escala" },
        ],
        ctaLabel: "Visitar ianvitorwebdesigner.com.br",
        ctaHref: "https://ianvitorwebdesigner.com.br",
      }}
      tiers={[
        {
          name: "Manual Código Dark (PDF)",
          price: "R$ 9,90",
          period: "pagamento único",
          blurb: "Acesso imediato ao PDF completo com 17 páginas diagramadas.",
          featured: true,
          perks: [
            "PDF completo + Plano de Ação 30 Dias",
            "Regras 2026/2027 das 4 plataformas",
            "Checklist de ganchos e produção em lote",
          ],
        },
        {
          name: "Lista VIP HypeClips 2027",
          price: "Incluso",
          period: "01/01/2027",
          blurb: "Prioridade de acesso no pré-lançamento da ferramenta de cortes.",
          perks: [
            "Aviso em primeira mão no dia 01/01/2027",
            "Condição especial de pré-lançamento",
            "Cartão digital de membro fundador",
          ],
        },
      ]}
      join={{
        tag: "GARANTA SEU ACESSO",
        title: "Gere seu cartão e garanta o Código Dark.",
        body:
          "O link oficial de pagamento está sendo finalizado — preencha seu nome e e-mail abaixo para gerar seu Cartão de Membro Fundador e entrar na lista de aviso imediato do PDF (R$ 9,90) e do pré-lançamento da HypeClips.",
        namePlaceholder: "Seu nome completo",
        emailPlaceholder: "seu@email.com",
        button: "Gerar cartão e reservar vaga",
        success:
          "Tudo certo, {name}! Seu cartão de membro foi gerado e sua reserva para o Código Dark + HypeClips (01/01/2027) está confirmada.",
      }}
      footer={{
        bandTitle: "HYPECLIPS\n01 · 01 · 27",
        tagline:
          "Código Dark — O Manual Prático das Páginas de Cortes Virais. Construído para quem quer resultado real sem aparecer.",
        credit:
          "Desenvolvido por Ian Vitor de Oliveira Santos • ianvitorwebdesigner.com.br",
        links: [
          { label: "Site Oficial (Ian Vitor)", href: "https://ianvitorwebdesigner.com.br" },
          { label: "Método", href: "#mission" },
          { label: "Módulos", href: "#projects" },
          { label: "Pré-lançamento 2027", href: "#nights" },
        ],
      }}
    />
  );
}
