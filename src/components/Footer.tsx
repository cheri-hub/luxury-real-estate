export const Footer = () => {
  return (
    <footer className="border-t border-neutral-800 mt-24">
      <div className="max-w-7xl mx-auto px-4 py-10 text-sm text-neutral-400 flex flex-col md:flex-row gap-6 md:items-center justify-between">
        <p>© {new Date().getFullYear()} Consultor de Imóveis de Luxo. Todos os direitos reservados.</p>
        <p className="opacity-70">Feito com Next.js & Tailwind.</p>
      </div>
    </footer>
  );
};
