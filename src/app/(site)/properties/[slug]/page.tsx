import Image from 'next/image';
import { properties } from '@/data/properties';
import Link from 'next/link';

interface Props { params: { slug: string } }

export function generateStaticParams() {
  return properties.map(p => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props) {
  const property = properties.find(p => p.slug === params.slug);
  return {
    title: property ? `${property.title} | Imóvel de Luxo` : 'Imóvel'
  };
}

export default function PropertyDetail({ params }: Props) {
  const property = properties.find(p => p.slug === params.slug);
  if (!property) {
    return <div className="p-16">Imóvel não encontrado.</div>;
  }
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link href="/properties" className="text-gold hover:underline mb-8 inline-block">← Voltar</Link>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {property.images.slice(0,6).map((img,i)=>(
              <div key={i} className="relative aspect-[4/3] rounded overflow-hidden">
                <Image src={img} alt={property.title} fill className="object-cover hover:scale-105 transition-transform" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <h1 className="font-display text-4xl font-semibold mb-6">{property.title}</h1>
          <p className="text-neutral-300 mb-6 leading-relaxed">{property.description}</p>
          <ul className="space-y-2 text-sm text-neutral-300 mb-8">
            <li><strong className="text-neutral-100">Localização:</strong> {property.location}</li>
            <li><strong className="text-neutral-100">Preço:</strong> R$ {property.price.toLocaleString('pt-BR')}</li>
            <li><strong className="text-neutral-100">Área:</strong> {property.area} m²</li>
            <li><strong className="text-neutral-100">Dormitórios:</strong> {property.bedrooms}</li>
          </ul>
          <div className="p-6 border border-neutral-800 rounded-lg bg-neutral-900/40">
            <h2 className="font-display text-2xl mb-4">Entre em Contato</h2>
            <p className="text-neutral-300 mb-4">Solicite visita ou mais detalhes deste imóvel exclusivo.</p>
            <a href={`https://wa.me/55XXXXXXXXXXX?text=Tenho%20interesse%20no%20imóvel%20${encodeURIComponent(property.title)}`} target="_blank" className="inline-block bg-gold text-black px-6 py-3 rounded-md font-medium hover:opacity-90">WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  );
}
