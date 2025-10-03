import { filterByPrice } from '@/data/properties';

describe('filterByPrice', () => {
  it('retorna todos quando sem limites', () => {
    const all = filterByPrice();
    expect(all.length).toBeGreaterThanOrEqual(3);
  });
  it('filtra por mínimo', () => {
    const filtered = filterByPrice(10000000);
    expect(filtered.every(p => p.price >= 10000000)).toBe(true);
  });
  it('filtra por intervalo', () => {
    const filtered = filterByPrice(9000000, 13000000);
    expect(filtered.every(p => p.price >= 9000000 && p.price <= 13000000)).toBe(true);
  });
});
