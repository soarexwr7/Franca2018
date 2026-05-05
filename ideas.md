# Design Brainstorm - MangoTech

## Contexto
MangoTech é uma empresa de soluções em TI que oferece serviços de informatização, cloud, infraestrutura e desenvolvimento. O site precisa transmitir profissionalismo, confiabilidade e modernidade, enquanto mantém uma abordagem acessível e clara para potenciais clientes.

---

## Abordagem 1: Minimalismo Corporativo Contemporâneo
**Design Movement:** Swiss Design + Modernismo Digital  
**Probabilidade:** 0.08

### Core Principles
- Tipografia hierárquica com contraste forte (sans-serif bold para títulos, light para corpo)
- Espaçamento generoso e breathing room em torno de elementos
- Paleta monocromática com um único accent color (laranja/coral)
- Layouts assimétricos que criam movimento visual

### Color Philosophy
- **Fundo:** Branco puro com sutis texturas de gradiente (0-2% de cinza)
- **Primário:** Azul profundo (#1A3A52) para confiança e tecnologia
- **Accent:** Laranja vibrante (#FF6B35) para CTAs e destaques
- **Texto:** Cinza escuro (#2D3436) para leitura confortável
- **Intenção Emocional:** Profissionalismo com energia

### Layout Paradigm
- Hero section com imagem de fundo assimétrica (70% esquerda, 30% direita)
- Grid de serviços em 2x3 com cards que fluem naturalmente
- Calculadora como seção destacada com fundo em gradiente sutil
- Cases em layout de timeline diagonal

### Signature Elements
1. **Linhas geométricas:** Divisores angulados entre seções (45°)
2. **Ícones customizados:** Minimalistas com stroke de 2px
3. **Tipografia em destaque:** Números grandes para complexidade/valor

### Interaction Philosophy
- Hover effects sutis (elevação de 4px, mudança de cor)
- Transições suaves (300ms) em todos os elementos interativos
- Feedback visual claro em formulários e calculadora

### Animation
- Fade-in ao scroll com delay escalonado
- Hover: scale 1.05 + shadow expansion
- Calculadora: animação de barra de complexidade com números incrementando

### Typography System
- **Display:** Poppins Bold (700) para títulos principais
- **Heading:** Inter SemiBold (600) para seções
- **Body:** Inter Regular (400) para texto corrido
- **Accent:** Roboto Mono para números e valores técnicos

---

## Abordagem 2: Tech Forward com Gradientes Dinâmicos
**Design Movement:** Glassmorphism + Cyberpunk Corporativo  
**Probabilidade:** 0.07

### Core Principles
- Fundo com gradiente dinâmico (azul → roxo → preto)
- Cards com efeito glass (backdrop blur + transparência)
- Tipografia branca/clara com sombras de neon
- Movimento constante (animações de fundo)

### Color Philosophy
- **Fundo:** Gradiente: #0F1C3F → #1A0F3F → #0A0E27
- **Primário:** Ciano (#00D9FF) para tecnologia futurista
- **Accent:** Magenta (#FF00FF) para CTAs
- **Texto:** Branco com opacity variável
- **Intenção Emocional:** Inovação, velocidade, modernidade

### Layout Paradigm
- Hero com vídeo/animação de fundo
- Cards flutuantes com sombras de neon
- Calculadora com interface tipo sci-fi
- Cases em carrossel com transições suaves

### Signature Elements
1. **Efeito glow:** Sombras coloridas em elementos principais
2. **Linhas animadas:** Borders que se movem sutilmente
3. **Partículas:** Animação de fundo com elementos flutuantes

### Interaction Philosophy
- Cliques com feedback de ripple/onda
- Hover: glow intenso + movimento de elemento
- Transições com easing personalizado (cubic-bezier)

### Animation
- Partículas de fundo em movimento contínuo
- Hover: glow expansion + color shift
- Calculadora: animação de números em contagem regressiva

### Typography System
- **Display:** Space Mono Bold para impacto futurista
- **Heading:** Outfit SemiBold para modernidade
- **Body:** Outfit Regular para leitura
- **Accent:** Space Mono para valores técnicos

---

## Abordagem 3: Elegância Orgânica com Formas Naturais
**Design Movement:** Neomorphism + Organic Design  
**Probabilidade:** 0.06

### Core Principles
- Formas arredondadas e suaves (border-radius 20-40px)
- Paleta terrosa com toques de verde (natureza + tecnologia)
- Tipografia com serifa para elegância
- Layouts fluidos que imitam fluxo natural

### Color Philosophy
- **Fundo:** Bege claro (#F5F1E8) com textura sutil
- **Primário:** Verde floresta (#2D5016) para crescimento/confiança
- **Accent:** Ouro (#D4AF37) para destaque premium
- **Texto:** Marrom escuro (#3E2723) para warmth
- **Intenção Emocional:** Confiabilidade, crescimento, premium

### Layout Paradigm
- Hero com imagem orgânica (sem ângulos retos)
- Cards com sombras suaves (neumorphism)
- Calculadora em painel arredondado
- Cases em layout de bolhas/círculos

### Signature Elements
1. **Formas orgânicas:** Dividers com curvas naturais
2. **Texturas:** Padrões sutis de papel/linho
3. **Ícones botânicos:** Elementos visuais com inspiração natural

### Interaction Philosophy
- Hover: mudança sutil de cor + elevação suave
- Cliques com feedback de "pressão" (inset shadow)
- Transições lentas e fluidas (400ms)

### Animation
- Fade-in suave ao scroll
- Hover: scale 1.03 + shadow shift
- Calculadora: animação de barra com easing ease-out

### Typography System
- **Display:** Playfair Display Bold para elegância
- **Heading:** Lora SemiBold para sofisticação
- **Body:** Lora Regular para leitura confortável
- **Accent:** IBM Plex Mono para valores técnicos

---

## Decisão Final: **Abordagem 1 - Minimalismo Corporativo Contemporâneo**

Esta abordagem foi escolhida porque:
- ✅ Transmite profissionalismo e confiabilidade (essencial para TI)
- ✅ Mantém foco no conteúdo e funcionalidade (calculadora, cases)
- ✅ Escalável e limpo para múltiplas páginas de cases
- ✅ Acessibilidade superior (contraste alto, tipografia clara)
- ✅ Performance melhor (menos animações, menos gradientes)
- ✅ Alinha com expectativas de empresas B2B

### Design System Implementado
- **Tipografia:** Poppins (títulos) + Inter (corpo)
- **Cores:** Azul profundo + Laranja vibrante + Branco + Cinza
- **Espaçamento:** Sistema de 8px (8, 16, 24, 32, 48, 64px)
- **Componentes:** Cards, Buttons, Forms com design consistente
- **Animações:** Sutis e profissionais (300ms transitions)
