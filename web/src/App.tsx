import { BrowserRouter, Link, Route, Routes, useSearchParams } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import { Navbar } from './components/Navbar';
import { useStore } from './store/useStore';
import type { Product } from './types';

const products: Product[] = [
  { id: 'note', name: 'Nota', category: 'Escrita', price: 39, description: 'Organize ideias em cadernos com pesquisa por etiquetas.' },
  { id: 'frame', name: 'Prisma', category: 'Imagem', price: 89, description: 'Ajuste cores e exporte lotes de fotos para a web.' },
  { id: 'sound', name: 'Pulso', category: 'Áudio', price: 69, description: 'Corte gravações e combine faixas para o seu podcast.' },
].map(item => ({
  ...item, image: '', rating: 0, reviews: [],
  requirements: { os: ['Windows', 'macOS'], processor: '', memory: '', graphics: '', storage: '' },
}));
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function Catalog() {
  const [params] = useSearchParams();
  const query = params.get('q')?.trim().toLowerCase() ?? '';
  const { addToCart, theme } = useStore();
  const results = products.filter(p => [p.name, p.category, p.description].join(' ').toLowerCase().includes(query));
  return <>
    <h1 className="text-4xl font-bold mb-3">Ferramentas para criar</h1>
    <p className="mb-8">Catálogo de demonstração · Licenças individuais</p>
    {!results.length && <Link to="/" className="underline">Nenhum resultado. Ver todos os programas</Link>}
    <div className="grid gap-6 md:grid-cols-3">
      {results.map(p => <article key={p.id} className="p-6 rounded-2xl border border-current/20 flex flex-col gap-4">
        <span className="text-xs tracking-widest uppercase">{p.category}</span>
        <h2 className="font-bold text-3xl">{p.name}</h2>
        <p className="grow">{p.description}</p>
        <strong>{money.format(p.price)}</strong>
        <button onClick={() => addToCart(p)} className={'rounded-xl p-3 text-white ' + (theme === 'purple' ? 'bg-purple-600' : 'bg-red-600')}>Adicionar ao carrinho</button>
      </article>)}
    </div>
  </>;
}

function Cart() {
  const { cart, updateQuantity, removeFromCart } = useStore();
  return <>
    <h1 className="text-4xl font-bold mb-8">Carrinho</h1>
    {!cart.length && <p>Seu carrinho está vazio.</p>}
    {cart.map(({ product: p, quantity }) => <div key={p.id} className="flex flex-wrap gap-4 items-center py-5 border-b">
      <strong className="grow">{p.name}</strong>
      <button aria-label={'Diminuir ' + p.name} disabled={quantity === 1} onClick={() => updateQuantity(p.id, quantity - 1)}>−</button>
      {quantity}
      <button aria-label={'Aumentar ' + p.name} onClick={() => updateQuantity(p.id, quantity + 1)}>+</button>
      <span>{money.format(quantity * p.price)}</span>
      <button onClick={() => removeFromCart(p.id)} className="underline">Remover</button>
    </div>)}
    <p className="my-6 text-xl font-bold">Total {money.format(cart.reduce((sum, item) => sum + item.quantity * item.product.price, 0))}</p>
    <Link to="/" className="underline">Voltar ao catálogo</Link>
  </>;
}

export default function App() {
  return <BrowserRouter><ThemeProvider>
    <Navbar />
    <main className="pt-32 px-6 pb-12 max-w-6xl mx-auto">
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </main>
  </ThemeProvider></BrowserRouter>;
}
