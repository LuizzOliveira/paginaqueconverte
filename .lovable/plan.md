

# Redesign Estrategico da Landing Page - CRO + UX/UI

## Resumo

Redesign completo focado no novo posicionamento: profissionais liberais de alto padrao que perdem tempo sendo FAQ no WhatsApp. A pagina sera enxugada, com copy afiada e foco em conversao.

---

## 1. Hero Section - Nova primeira dobra

**Arquivo:** `src/components/HeroSection.tsx`

- Remover a imagem do banner atual (`hero-banner.png`)
- Aplicar a nova copy:
  - Tag: "PARE DE PERDER TEMPO NO WHATSAPP" (com icone de alerta)
  - Headline: "Seu cliente nao e curioso. O seu link atual que o deixa confuso."
  - Sub-headline sobre duvidas nao respondidas matando vendas
  - CTA principal: "Quero filtrar meus clientes" (botao hero com WhatsApp)
  - CTA secundario: "Ver como funciona" (scroll para secao de problemas)
- Manter os numeros de prova social ("+30 profissionais", "7 dias", "100% satisfacao") mas reposicionar abaixo dos CTAs
- Layout mais limpo: apenas texto + CTAs + numeros, sem imagem

---

## 2. Nova Secao de Dores (substituindo ProblemSection + BenefitsSection)

**Arquivo:** `src/components/ProblemSection.tsx` - reescrever completamente

- Layout em 3 cards minimalistas (ao inves dos 4+6 cards atuais)
- As 3 dores reais:
  1. **Linktree confuso** - "Seu link da bio e um cemiterio de links. O cliente clica, se perde e desiste."
  2. **Tempo perdido no WhatsApp** - "Voce responde 'qual o preco?' 20 vezes por dia. Isso nao e vender, e servir de FAQ."
  3. **Falta de autoridade visual** - "Seu concorrente tem site profissional. Voce tem um perfil no Instagram. Quem o cliente escolhe?"
- Design: cards com icone, titulo curto, descricao de 2 linhas, fundo glass-card com borda sutil
- Transicao no final: "A solucao? Uma pagina que faz o trabalho pesado por voce."

**Arquivo:** `src/components/BenefitsSection.tsx` - remover conteudo (ja esta vazio, manter retornando null ou remover do Index)

---

## 3. Secao Sobre Mim - Foco em autoridade

**Arquivo:** `src/components/AboutSection.tsx`

- Layout em 2 colunas (foto + texto) ao inves de coluna unica
- Coluna esquerda: placeholder para foto profissional (usar a `luiz-photo.jpeg` existente com moldura premium)
- Nova copy posicionando como parceiro estrategico:
  - "Nao sou designer. Sou o cara que transforma seu link da bio em uma maquina de filtragem de clientes."
  - Highlights: "Estrategista de Conversao", "Entregas em 7 dias", "Especialista em profissionais liberais", "Tecnologia com IA"
- CTA: "Vamos conversar sobre seu negocio"

---

## 4. Ajustes nas secoes mantidas

**Arquivo:** `src/pages/Index.tsx`
- Remover `BenefitsSection` da pagina (ou manter retornando null)
- Remover `UrgencySection` (ja retorna null)
- Fluxo final: Hero -> Problemas (3 cards) -> Projetos -> Como Funciona -> Depoimentos -> Sobre Mim -> FAQ -> CTA

**Arquivo:** `src/components/Header.tsx`
- Atualizar link "Por que ter um site?" para "O Problema" apontando para `#problemas`
- Atualizar CTA do header para "Filtrar meus clientes"

**Arquivo:** `src/components/CTASection.tsx`
- Atualizar copy para alinhar com novo tom:
  - Headline: "Pronto para parar de ser FAQ no WhatsApp?"
  - Sub: "Me conte sobre seu negocio em 2 minutos e receba uma proposta personalizada."
  - CTA: "Quero filtrar meus clientes"

**Arquivo:** `src/components/FAQSection.tsx`
- Ajustar primeira pergunta para refletir o novo posicionamento
- Adicionar pergunta: "Isso funciona para minha area?" com resposta mencionando advogados, medicos, corretores

---

## Detalhes tecnicos

- Todos os componentes continuam usando `framer-motion` para animacoes de entrada
- Design system mantido: dark mode, cores douradas (primary), glass-card, gradient-text
- Nenhuma dependencia nova necessaria
- Arquivos afetados: `HeroSection.tsx`, `ProblemSection.tsx`, `AboutSection.tsx`, `CTASection.tsx`, `Header.tsx`, `Index.tsx`, `FAQSection.tsx`
- `BenefitsSection.tsx` sera esvaziado (retornar null)

