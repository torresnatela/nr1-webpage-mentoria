# Landing Page - Webinário NR1 Renovi Saúde

Landing page para venda do webinário sobre Análise de Riscos Psicossociais.

## Tecnologias

- Next.js 16
- React 19
- Tailwind CSS
- TypeScript

## Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Adicionar imagens

Copie as seguintes imagens para a pasta `public/`:

| Arquivo | Descrição |
|---------|-----------|
| `gabriel-torres.jpg` | Foto do Gabriel Torres (formato retrato, recomendado 600x800px) |
| `ana-paula.jpg` | Foto da Dra. Ana Paula (formato retrato, recomendado 600x800px) |
| `equipe-renovi.jpg` | Foto da equipe Renovi (formato paisagem, recomendado 1200x600px) |

**Nota:** Se as imagens não existirem, serão exibidos placeholders com as iniciais.

### 3. Executar em desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

### 4. Build para produção

```bash
npm run build
npm start
```

## Estrutura do Projeto

```
├── app/
│   ├── page.tsx          # Página principal (landing page)
│   ├── layout.tsx        # Layout global
│   └── globals.css       # Estilos globais
├── components/
│   ├── Header.tsx        # Navegação fixa
│   ├── Hero.tsx          # Seção principal com countdown
│   ├── Problem.tsx       # Problema/oportunidade de mercado
│   ├── Content.tsx       # Conteúdo do webinário
│   ├── Speakers.tsx      # Palestrantes
│   ├── Authority.tsx     # Autoridade da Renovi
│   ├── Pricing.tsx       # Card de preço
│   ├── FAQ.tsx           # Perguntas frequentes
│   └── Footer.tsx        # Rodapé
└── public/
    ├── logo-renovi-blue.svg
    └── logo-renovi-white.svg
```

## Próximas Etapas

- [ ] **FASE 2:** Integração com Stripe (PIX + Cartão)
- [ ] **FASE 3:** Envio de emails com Resend

## Informações do Webinário

- **Data:** 29 de Novembro de 2026
- **Horário:** 19:30 (Horário de Brasília)
- **Preço:** R$89,90 (PIX ou Cartão 1x)

## Contato

Renovi Saúde - [renovisaude.com.br](https://renovisaude.com.br)
