"use client";

import AstroAssociationTemplate from "@/components/ui/astro-association-template";

// Quando criar o link de checkout (Kiwify, Hotmart, Cakto, etc.), cole aqui:
const CHECKOUT_URL = "https://pay.cakto.com.br/psgmmr8_1438280";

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
        { label: "Roteiro", target: "nights" },
        { label: "Sobre Ian", target: "about" },
        { label: "Acesso", target: "join" },
      ]}
      navCta="R$ 9,90"
      onNavCta={handleCheckout}
      hero={{
        wordmark: "DARK",
        issue: "ED. 01",
        title: "PÁGINAS DE\nCORTES VIRAIS",
        blurb:
          "O manual prático de R$ 9,90 para construir, escalar e monetizar páginas sem aparecer no Instagram, TikTok, YouTube Shorts e Facebook — usando edição rápida, constância estratégica e produção em massa.",
        credit: "Por Ian Vitor de Oliveira Santos • Web Designer & Dev",
        primaryCta: "Quero o PDF por R$ 9,90",
        secondaryCta: "Ver o que tem dentro",
        hint: "Clique nas partículas · ",
      }}
      mission={{
        bandTitle: "CONSTÂNCIA\nVIRA ESCALA",
        kicker: "O MÉTODO POR TRÁS DAS PÁGINAS",
        meta: [
          "SEM PRECISAR APARECER",
          "EDIÇÃO RÁPIDA EM LOTE",
          "4 PLATAFORMAS INTEGRADAS",
        ],
        title: "Cada nicho tem seu ritmo. O que muda o jogo é a execução.",
        body:
          "Desenvolvendo ferramentas para acelerar a edição e automatizar postagens de vídeo em escala, acompanhei dezenas de perfis reais saindo do zero. Dentro do manual, você descobre a curva exata de crescimento, o ritmo ideal de publicação e como transformar vídeos de terceiros em audiência própria e monetizável.",
        stats: [
          { value: "4", label: "Plataformas (IG, TikTok, Shorts e FB)" },
          { value: "17", label: "Páginas diretas ao ponto em PDF" },
          { value: "100%", label: "Sem precisar mostrar o rosto" },
        ],
      }}
      projectsCopy={{
        title: "DO ZERO\nÀ ESCALA",
        issue: "2027",
        ribbonText:
          "CÓDIGO DARK · INSTAGRAM · TIKTOK · YOUTUBE SHORTS · FACEBOOK · CORTES VIRAIS ·",
        body:
          "Um guia completo, direto ao ponto e validado com dados de mercado para você montar sua operação de cortes ainda hoje.",
        heading: "O que você domina dentro do manual",
      }}
      projects={[
        {
          code: "MOD 01",
          title: "Mercado Dark & Dados Reais",
          summary:
            "Por que vídeos curtos lideram o retorno digital e como páginas sem rosto transformam cortes de terceiros em audiência própria.",
          detail:
            "Entenda o cenário atual nas 4 redes com dados de mercado e descubra como divulgar influenciadores, YouTubers e artistas enquanto constrói um ativo monetizável.",
          status: "open",
          progress: 1,
          goal: "Capítulos 1 & 2 • Fundamentos validados",
          cta: "Garantir acesso",
        },
        {
          code: "MOD 02",
          title: "Raio-X das 4 Plataformas",
          summary:
            "Regras atualizadas de monetização para TikTok Creator Rewards, YouTube Shorts, Instagram e Facebook.",
          detail:
            "Veja os requisitos exatos de elegibilidade de cada rede, o que qualifica uma visualização e como evitar bloqueios por conteúdo duplicado ou marca d'água.",
          status: "open",
          progress: 1,
          goal: "Capítulo 3 • Regras atualizadas",
          cta: "Garantir acesso",
        },
        {
          code: "MOD 03",
          title: "Engenharia & Edição em Lote",
          summary:
            "Ganchos nos primeiros segundos, zona segura de legendas e linha de montagem para editar dezenas de cortes de uma vez.",
          detail:
            "Saia do processo artesanal lento. Aprenda a minerar trechos fortes, usar templates modulares e distribuir o mesmo corte limpo nas 4 redes.",
          status: "open",
          progress: 1,
          goal: "Capítulos 4, 5 & 6 • Produção rápida",
          cta: "Garantir acesso",
        },
        {
          code: "MOD 04",
          title: "Lucro Além das Views + Bônus",
          summary:
            "5 formas de monetizar páginas pequenas desde o início e acesso prioritário às novidades que estou desenvolvendo.",
          detail:
            "Descubra como lucrar com produtos de ticket baixo, afiliados, divulgação para criadores e gestão de cortes — além de ficar na lista discreta de acesso antecipado da HypeClips.",
          status: "ongoing",
          progress: 0.92,
          goal: "Capítulos 7, 8 & 9 • Execução",
          cta: "Quero o manual",
        },
      ]}
      onContribute={() => handleCheckout()}
      nightsTag="ROTEIRO DE 30 DIAS"
      nightsTitle="Do primeiro corte à escala."
      nights={[
        {
          date: "2026-12-10",
          time: "Semana 1",
          title: "Fundação, Nicho & Calibração do Perfil",
          place: "IG, TikTok, Shorts & FB",
          kind: "Execução",
          target: "Configuração + primeiros cortes",
          going: 142,
        },
        {
          date: "2026-12-17",
          time: "Semana 2",
          title: "Análise de Retenção & Bio Estratégica",
          place: "Otimização de Ganchos",
          kind: "Execução",
          target: "Ajuste fino de alcance",
          going: 118,
        },
        {
          date: "2026-12-24",
          time: "Semana 3–4",
          title: "Linha de Montagem em Lote",
          place: "Produção Massiva",
          kind: "Escala",
          target: "Distribuição multiplataforma",
          going: 96,
        },
        {
          date: "2027-01-01",
          time: "Bônus",
          title: "Acesso Antecipado — Ferramenta de Cortes",
          place: "HypeClips (Pré-lançamento)",
          kind: "Bônus",
          target: "Exclusivo para alunos",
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
        role: "Desenvolvedor • Web Designer • Criador do Código Dark",
        title: "Ian Vitor de Oliveira Santos",
        body:
          "Sou Web Designer e desenvolvedor focado em criar ferramentas práticas que resolvem gargalos reais de produção digital. Minha experiência com páginas dark nasceu construindo soluções para acelerar a edição e viabilizar postagens de vídeo em massa — testando perfis reais até transformar todo esse aprendizado neste manual e no projeto HypeClips.",
        highlights: [
          { value: "4 Redes", label: "IG, TikTok, Shorts & FB" },
          { value: "Escala", label: "Edição e postagem rápida" },
          { value: "100%", label: "Método testado na prática" },
        ],
        photos: [
          { src: "/images/ian-1.jpg", alt: "Ian Vitor de Oliveira Santos", caption: "Ian Vitor • Web Designer & Dev" },
          { src: "/images/ian-2.jpg", alt: "Ian Vitor — Automação e Código", caption: "Código, Automação & Escala" },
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
            "Regras atualizadas das 4 plataformas",
            "Checklist de ganchos e produção em lote",
          ],
        },
        {
          name: "Bônus Lista Antecipada",
          price: "Incluso",
          period: "para alunos",
          blurb: "Convite discreto em primeira mão para testar a ferramenta HypeClips.",
          perks: [
            "Aviso antecipado no lançamento",
            "Condição especial para quem tem o guia",
            "Cartão digital de membro fundador",
          ],
        },
      ]}
      join={{
        tag: "GARANTA SEU ACESSO",
        title: "Garanta o Código Dark por R$ 9,90.",
        body:
          "Preencha seu nome e e-mail abaixo para gerar seu Cartão de Membro Fundador e seguir para o pagamento seguro na Cakto (acesso imediato ao PDF após a confirmação).",
        namePlaceholder: "Seu nome completo",
        emailPlaceholder: "seu@email.com",
        button: "Ir para pagamento (R$ 9,90)",
        success:
          "Cartão gerado, {name}! Redirecionando você para o checkout seguro na Cakto...",
      }}
      onJoin={() => {
        window.open(CHECKOUT_URL, "_blank", "noopener,noreferrer");
      }}
      footer={{
        bandTitle: "CÓDIGO\nDARK",
        tagline:
          "Código Dark — O Manual Prático das Páginas de Cortes Virais. Construído para quem quer resultado real sem aparecer.",
        credit:
          "Desenvolvido por Ian Vitor de Oliveira Santos • ianvitorwebdesigner.com.br",
        links: [
          { label: "Site Oficial (Ian Vitor)", href: "https://ianvitorwebdesigner.com.br" },
          { label: "Método", href: "#mission" },
          { label: "Módulos", href: "#projects" },
          { label: "Roteiro", href: "#nights" },
        ],
      }}
    />
  );
}
