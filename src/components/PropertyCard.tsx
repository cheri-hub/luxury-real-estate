import Image from 'next/image';
import Link from 'next/link';
import { Property } from '@/data/properties';
import { clsx } from 'clsx';

// Ícones simples inline (poderia migrar para componente próprio ou lib de ícones)
const IconBed = () => (<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75V9a2.25 2.25 0 0 1 2.25-2.25h3A2.25 2.25 0 0 1 9.75 9v2.25h4.5V9a2.25 2.25 0 0 1 2.25-2.25h3A2.25 2.25 0 0 1 21.75 9v9.75M2.25 18.75h19.5M2.25 18.75v-1.5A2.25 2.25 0 0 1 4.5 15h15a2.25 2.25 0 0 1 2.25 2.25v1.5"/></svg>);
const IconGarage = () => (<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 19.5V8.25L12 4.5l9 3.75V19.5M7.5 19.5V15A1.5 1.5 0 0 1 9 13.5h6A1.5 1.5 0 0 1 16.5 15v4.5"/></svg>);
const IconArea = () => (<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75h16.5v16.5H3.75zM9 9h6v6H9z"/></svg>);

export const PropertyCard = ({ property }: { property: Property }) => {
  const purposeLabel = property.purpose === 'locacao' ? 'Locação' : 'Venda';
  return (
  <div className="border border-neutral-800 rounded-lg bg-neutral-950/60 flex flex-col w-full h-full group hover:border-gold transition">
      {/* Imagem + badge */}
      <div className="relative w-full aspect-[16/9] overflow-hidden rounded-t-lg">
        <Image src={property.images[0]} alt={property.title} fill className="object-cover object-center group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className={clsx('absolute top-2 left-2 text-xs font-medium px-3 py-1 rounded-sm tracking-wide', 'bg-gold text-black')}>{purposeLabel}</span>
        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
          {property.images.slice(0,5).map((_,i)=>(
            <span key={i} className={clsx('w-2 h-2 rounded-full border border-white/40', i===0 ? 'bg-white' : 'bg-white/10')} />
          ))}
        </div>
        {/* Setas (placeholder estático) */}
        <button className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 grid place-items-center bg-black/40 hover:bg-black/70 rounded-full text-white text-xs">‹</button>
        <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 grid place-items-center bg-black/40 hover:bg-black/70 rounded-full text-white text-xs">›</button>
      </div>
      {/* Conteúdo */}
  <div className="flex flex-col flex-1 p-5 gap-4">
        <header className="space-y-1">
          <h3 className="font-display text-lg md:text-xl font-semibold leading-snug">{property.title}</h3>
          <p className="text-xs uppercase tracking-wide text-neutral-400">{property.location}</p>
          {property.condo && (
            <p className="text-xs text-gold/90">Condomínio: <span className="underline decoration-dotted underline-offset-2">{property.condo}</span></p>
          )}
          {property.code && <p className="text-[11px] text-neutral-500">Código: {property.code}</p>}
        </header>
        <ul className="flex flex-wrap gap-4 text-[13px] text-neutral-300">
          <li className="flex items-center gap-1"><IconBed /> {property.bedrooms} quartos</li>
          {property.garages !== undefined && <li className="flex items-center gap-1"><IconGarage /> {property.garages} vaga{property.garages>1?'s':''}</li>}
          {property.internalArea && <li className="flex items-center gap-1"><IconArea /> {property.internalArea.toLocaleString('pt-BR')} m² <span className="text-[10px] ml-0.5 text-neutral-500">Interna</span></li>}
          {property.externalArea && <li className="flex items-center gap-1"><IconArea /> {property.externalArea.toLocaleString('pt-BR')} m² <span className="text-[10px] ml-0.5 text-neutral-500">Externa</span></li>}
        </ul>
        <div className="mt-auto flex items-center justify-between">
          <div className="text-sm">
            <p className="text-neutral-400 mb-0.5">{purposeLabel === 'Locação' ? 'Aluguel:' : 'Valor:'}</p>
            <p className="text-gold font-semibold text-xl">R$ {property.price.toLocaleString('pt-BR')}</p>
          </div>
          <Link href={`/properties/${property.slug}`} className="px-5 py-2.5 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/60 shadow">
            Ver Mais
          </Link>
        </div>
      </div>
    </div>
  );
};
