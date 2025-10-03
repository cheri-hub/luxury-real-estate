import { properties } from '@/data/properties';
import { PropertyCard } from '@/components/PropertyCard';

export const metadata = {
  title: 'Portfólio de Imóveis de Luxo'
};

export default function PropertiesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h1 className="font-display text-4xl md:text-5xl font-semibold mb-12">Portfólio</h1>
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {properties.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
