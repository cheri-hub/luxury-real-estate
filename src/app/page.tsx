import Image from 'next/image';
import Link from 'next/link';
import { properties } from '@/data/properties';
import { PropertyCard } from '@/components/PropertyCard';

export default function Home() {
  const destaque = properties.slice(0, 3);
  return (
    <div>
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <Image
          src={destaque[0].images[0]}
          alt={destaque[0].title}
          fill
          priority
          className="object-cover object-center opacity-60"
        />
        <div className="relative z-10 text-center max-w-3xl px-4">
          <h1 className="font-display text-5xl md:text-6xl mb-6 font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gold to-yellow-200">
            Exclusividade em Imóveis de Alto Padrão
          </h1>
          <p className="text-lg md:text-xl text-neutral-200 mb-8">
            Consultoria personalizada para aquisição e venda de propriedades únicas.
          </p>
          <Link href="/properties" className="px-8 py-4 bg-gold text-black font-medium tracking-wide hover:opacity-90 transition rounded-md shadow-lg">
            Ver Portfólio Completo
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Destaques</h2>
          <Link href="/properties" className="text-gold hover:underline">Ver todos</Link>
        </div>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {destaque.map(p => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
