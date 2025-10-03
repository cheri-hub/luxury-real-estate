# Site do Consultor de Imóveis de Luxo

Projeto em Next.js 14 (App Router) + TypeScript + TailwindCSS.

## Funcionalidades
- Landing page com hero e destaques
- Listagem de imóveis (`/properties`)
- Página de detalhe dinâmica (`/properties/[slug]`)
- Página de contato (`/contact`)
- Componente de cartão de imóvel
- SEO básico via `metadata`
- Teste simples (Jest) para função de filtro por preço

## Estrutura Simplificada
```
src/app
  layout.tsx
  page.tsx
  (site)/properties/page.tsx
  (site)/properties/[slug]/page.tsx
  contact/page.tsx
src/components
  Navbar.tsx / Footer.tsx / PropertyCard.tsx
src/data
  properties.ts
```

## Rodando Localmente (Windows PowerShell)
Instale dependências:
```powershell
npm install
```
Execute em desenvolvimento:
```powershell
npm run dev
```
Acesse: http://localhost:3000

Build de produção:
```powershell
npm run build; npm start
```

Rodar testes:
```powershell
npm test
```

## Personalização
- Substitua os links de imagens (Unsplash) por fotos reais em `public/images/properties` e atualize `properties.ts`.
- Ajuste contatos reais (WhatsApp, email, Instagram) nas páginas de detalhe e contato.
- Adicione mais imóveis duplicando objetos no array `properties`.

## Próximos Passos (Sugeridos)
- Filtro avançado (preço, localização, quartos)
- CMS (ex: Strapi / Sanity) para gerenciar imóveis
- Otimização de imagens self-hosted
- Formulário com envio (API route + email / CRM)
- Sitemap e schema.org

## Licença
Uso interno do consultor. Adapte conforme necessário.
