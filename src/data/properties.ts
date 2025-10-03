export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  location: string;
  price: number;
  area: number;
  bedrooms: number;
  images: string[];
  tags?: string[];
  purpose?: 'locacao' | 'venda'; // finalidade
  garages?: number;              // vagas
  code?: string;                 // código interno
  condo?: string;                // nome do condomínio
  internalArea?: number;         // área interna
  externalArea?: number;         // área externa
}

const base = 'https://images.unsplash.com';

export const properties: Property[] = [
  {
    id: '1',
    slug: 'cobertura-vista-mar',
    title: 'Cobertura Vista Mar',
    description: 'Cobertura triplex com vista panorâmica para o mar, área gourmet e piscina privativa.',
    location: 'Balneário Camboriú - SC',
    price: 12500000,
    area: 680,
    bedrooms: 5,
    images: [
      `${base}/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80`,
      `${base}/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80`,
      `${base}/photo-1586105251261-72a756497a12?auto=format&fit=crop&w=1200&q=80`
    ],
    tags: ['cobertura','mar','luxo'],
    purpose: 'venda',
    garages: 4,
    code: '33010',
    condo: 'Residencial Atlântico',
    internalArea: 500,
    externalArea: 180
  },
  {
    id: '2',
    slug: 'mansao-classica-jardins',
    title: 'Mansão Clássica nos Jardins',
    description: 'Residência clássica com jardins europeus, salão de festas e adega climatizada.',
    location: 'São Paulo - SP',
    price: 18000000,
    area: 1200,
    bedrooms: 7,
    images: [
      `${base}/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80`,
      `${base}/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80`,
      `${base}/photo-1617093727343-374698b1b08b?auto=format&fit=crop&w=1200&q=80`
    ],
    tags: ['mansao','classica'],
    purpose: 'venda',
    garages: 8,
    code: '55221',
    condo: 'Jardim Europa Club',
    internalArea: 950,
    externalArea: 250
  },
  {
    id: '3',
    slug: 'casa-contemporanea-lago',
    title: 'Casa Contemporânea no Lago',
    description: 'Arquitetura contemporânea integrada à natureza com pier e heliponto.',
    location: 'Brasília - DF',
    price: 9300000,
    area: 540,
    bedrooms: 4,
    images: [
      `${base}/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80`,
      `${base}/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1200&q=80`,
      `${base}/photo-1600607687939-ce8a6c25118f?auto=format&fit=crop&w=1200&q=80`
    ],
    tags: ['contemporanea','lago'],
    purpose: 'locacao',
    garages: 3,
    code: '78102',
    condo: 'Lago Premium',
    internalArea: 420,
    externalArea: 120
  }
];

export function filterByPrice(min?: number, max?: number) {
  return properties.filter(p => {
    if (min && p.price < min) return false;
    if (max && p.price > max) return false;
    return true;
  });
}
