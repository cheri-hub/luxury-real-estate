export const metadata = { title: 'Contato' };

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <h1 className="font-display text-4xl font-semibold mb-8">Contato</h1>
      <p className="text-neutral-300 mb-8 leading-relaxed">
        Envie uma mensagem para atendimento personalizado sobre compra ou venda de imóveis de alto padrão.
      </p>
      <form className="space-y-6">
        <div>
          <label className="block mb-2 text-sm font-medium">Nome</label>
          <input required name="name" className="w-full bg-neutral-900/60 border border-neutral-800 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium">E-mail</label>
            <input type="email" required name="email" className="w-full bg-neutral-900/60 border border-neutral-800 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium">Mensagem</label>
          <textarea required name="message" rows={5} className="w-full bg-neutral-900/60 border border-neutral-800 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <button type="submit" className="bg-gold text-black px-8 py-3 rounded-md font-medium hover:opacity-90">Enviar</button>
      </form>
      <div className="mt-12 space-y-2 text-sm text-neutral-400">
        <p>WhatsApp: <a href="https://wa.me/55XXXXXXXXXXX" className="text-gold hover:underline">+55 (00) 00000-0000</a></p>
        <p>E-mail: <a href="mailto:contato@example.com" className="text-gold hover:underline">contato@example.com</a></p>
        <p>Instagram: <a href="https://instagram.com/SEUPERFIL" className="text-gold hover:underline">@SEUPERFIL</a></p>
      </div>
    </div>
  );
}
