
import { useState } from 'react';
import './App.css';

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
};

const products: Product[] = [
  { id: 1, name: 'Oversize Hoodie', price: 289000, category: 'Hoodie', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700' },
  { id: 2, name: 'Streetwear Jacket', price: 459000, category: 'Jacket', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700' },
  { id: 3, name: 'Classic T-Shirt', price: 149000, category: 'T-shirt', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700' },
  { id: 4, name: 'Urban Sweatshirt', price: 329000, category: 'Hoodie', image: 'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=700' },
  { id: 5, name: 'Cargo Pants', price: 349000, category: 'Pants', image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=700' },
  { id: 6, name: 'Minimal Jacket', price: 499000, category: 'Jacket', image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=700' },
];

export default function App() {
  const [page, setPage] = useState('Kiyimlar');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [category, setCategory] = useState('Barchasi');

  const money = (price: number) =>
    price.toLocaleString('uz-UZ') + ' so‘m';

  const toggleFavorite = (id: number) => {
    setFavorites(old =>
      old.includes(id) ? old.filter(x => x !== id) : [...old, id]
    );
  };

  const addCart = (id: number) => {
    setCart(old => [...old, id]);
  };

  const visibleProducts = products.filter(p => {
    const matchesPage =
      page === 'Sevimlilar' ? favorites.includes(p.id) :
      page === 'Kiyimlar' ? true : false;
    const matchesCategory =
      category === 'Barchasi' || p.category === category;
    return matchesPage && matchesCategory;
  });

  const cartProducts = products.filter(p => cart.includes(p.id));
  const total = cartProducts.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="app">
      <header className="header">
        <div>
          <div className="logo">CHOPON<span>.</span></div>
          <div className="subtitle">MEN'S STREETWEAR</div>
        </div>
        <button className="header-cart" onClick={() => setPage('Savatcha')}>
          ♡ <span>{cart.length}</span>
        </button>
      </header>

      <main>
        {page === 'Kiyimlar' && (
          <>
            <section className="hero">
              <div className="hero-label">YANGI KOLLEKSIYA 2026</div>
              <h1>O‘z uslubingni<br />yarat.</h1>
              <p>Har kuni o‘zingga xos bo‘l.</p>
              <button onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}>
                KOLLEKSIYANI KO‘R ↗
              </button>
            </section>
            <div className="section-heading" id="catalog">
              <div>
                <span className="eyebrow">CHOPON COLLECTION</span>
                <h2>Mahsulotlar</h2>
              </div>
              <span className="count">{products.length} TA MODEL</span>
            </div>
            <div className="filters">
              {['Barchasi', 'Hoodie', 'T-shirt', 'Jacket', 'Pants'].map(c => (
                <button key={c} className={category === c ? 'filter active' : 'filter'} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>
            <div className="products">
              {visibleProducts.map(p => (
                <ProductCard key={p.id} product={p} favorite={favorites.includes(p.id)} onLike={toggleFavorite} onOpen={setSelected} />
              ))}
            </div>
          </>
        )}

        {page === 'Sevimlilar' && (
          <>
            <div className="section-heading">
              <div><span className="eyebrow">SAVED ITEMS</span><h2>Sevimlilar</h2></div>
              <span className="count">{favorites.length} TA</span>
            </div>
            <div className="products">
              {visibleProducts.map(p => (
                <ProductCard key={p.id} product={p} favorite={true} onLike={toggleFavorite} onOpen={setSelected} />
              ))}
            </div>
            {favorites.length === 0 && <Empty icon="♡" title="Hozircha sevimlilar yo‘q" />}
          </>
        )}

        {page === 'Savatcha' && (
          <>
            <div className="section-heading"><div><span className="eyebrow">YOUR BAG</span><h2>Savatcha</h2></div></div>
            {cartProducts.map((p, i) => (
              <div className="cart-item" key={i}>
                <img src={p.image} />
                <div className="cart-info"><b>{p.name}</b><span>{money(p.price)}</span></div>
                <button onClick={() => setCart(old => { const a = [...old]; a.splice(i, 1); return a; })}>✕</button>
              </div>
            ))}
            {cart.length > 0 ? (
              <div className="checkout">
                <div className="total"><span>Jami:</span><b>{money(total)}</b></div>
                <button className="primary" onClick={() => setPage('Buyurtma')}>BUYURTMA BERISH ↗</button>
              </div>
            ) : <Empty icon="🛍" title="Savatchangiz hozircha bo‘sh" />}
          </>
        )}

        {page === 'Buyurtma' && (
          <div className="checkout-form">
            <span className="eyebrow">CHOPON ORDER</span>
            <h2>Buyurtma berish</h2>
            <p>Yetkazib berish uchun ma'lumotlaringizni kiriting.</p>
            <input placeholder="Ism va familiya" />
            <input placeholder="Telefon raqam" type="tel" />
            <textarea placeholder="Viloyat, shahar va to‘liq manzil" />
            <p>Buyurtma summasi: <b>{money(total)}</b></p>
            <button className="primary" onClick={() => alert('Buyurtma qabul qilish tizimi keyingi bosqichda ulanadi.')}>BUYURTMANI TASDIQLASH</button>
          </div>
        )}

        {page === 'Profil' && (
          <div className="profile">
            <div className="profile-avatar">C</div>
            <h2>CHOPON CLIENT</h2>
            <p>Rasmiy do‘kon mijozlari uchun</p>
            <div className="profile-row">♡ Sevimlilar <b>{favorites.length}</b></div>
            <div className="profile-row">🛍 Savatcha <b>{cart.length}</b></div>
            <div className="profile-row">📦 Yetkazib berish <b>O‘zbekiston</b></div>
          </div>
        )}
      </main>

      <nav className="bottom-nav">
        {[
          ['⌂', 'Kiyimlar'],
          ['♡', 'Sevimlilar'],
          ['▣', 'Savatcha'],
          ['◉', 'Profil'],
        ].map(([icon, name]) => (
          <button key={name} className={page === name ? 'nav-item chosen' : 'nav-item'} onClick={() => setPage(name)}>
            <span>{icon}</span>{name}
            {name === 'Savatcha' && cart.length > 0 && <i>{cart.length}</i>}
          </button>
        ))}
      </nav>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="product-modal" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>✕</button>
            <img src={selected.image} />
            <span className="eyebrow">{selected.category}</span>
            <h2>{selected.name}</h2>
            <h3>{money(selected.price)}</h3>
            <button className="primary" onClick={() => { addCart(selected.id); setSelected(null); }}>SAVATCHAGA QO‘SHISH</button>
            <button className="favorite-button" onClick={() => toggleFavorite(selected.id)}>
              {favorites.includes(selected.id) ? '♥ Sevimlilardan o‘chirish' : '♡ Sevimlilarga qo‘shish'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, favorite, onLike, onOpen }: {
  product: Product;
  favorite: boolean;
  onLike: (id: number) => void;
  onOpen: (product: Product) => void;
}) {
  return (
    <article className="product-card">
      <div className="product-image" onClick={() => onOpen(product)}>
        <img src={product.image} alt={product.name} />
        <button className={favorite ? 'like liked' : 'like'} onClick={e => { e.stopPropagation(); onLike(product.id); }}>
          {favorite ? '♥' : '♡'}
        </button>
      </div>
      <div className="product-info" onClick={() => onOpen(product)}>
        <span>{product.category}</span>
        <h3>{product.name}</h3>
        <b>{product.price.toLocaleString('uz-UZ')} so‘m</b>
      </div>
    </article>
  );
}

function Empty({ icon, title }: { icon: string; title: string }) {
  return <div className="empty"><span>{icon}</span><p>{title}</p></div>;
}
