import { useEffect, useState } from 'react'

/* ====== عدّل البيانات دي ====== */
const BRAND = 'VANTA'
const INSTAGRAM_USER = 'vanta_911'
const CURRENCY = 'EGP'
/* ============================== */

const INSTAGRAM = `https://www.instagram.com/${INSTAGRAM_USER}/`
const ORDER = `https://ig.me/m/${INSTAGRAM_USER}` // بيفتح رسالة مباشرة على إنستجرام

const products = [
  { name: 'Porsche GT3 RS – Crest', price: 299, img: 'porsche-crest' },
  { name: 'Porsche GT3 RS – Specs', price: 299, img: 'porsche-gt3rs' },
  { name: 'Dodge Challenger SRT Hellcat', price: 299, img: 'challenger' },
  { name: 'Lamine Yamal', price: 299, img: 'yamal' },
  { name: 'Batman – Who Are You?', price: 299, img: 'batman' },
  { name: 'Café – قهوة تظبط يومك', price: 299, img: 'cafe' },
]

const features = [
  { t: 'Premium Quality', icon: 'diamond' },
  { t: 'Easy Ordering on Instagram', icon: 'chat' },
  { t: 'Cars · Football · Culture', icon: 'grid' },
  { t: 'Perfect Gift Idea', icon: 'gift' },
]

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="arr" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

const Insta = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" /></svg>
)

function Logo({ big = false }) {
  return (
    <span className={`logo ${big ? 'big' : ''}`}>
      <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 10l26 46 26-46M20 10l12 22 12-22" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" /></svg>
      <b>{BRAND}</b>
    </span>
  )
}

function Icon({ name }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {name === 'diamond' && <path {...p} d="M12 8h24l8 11-20 22L4 19zM4 19h40M17 8l-5 11 12 22M31 8l5 11-12 22" />}
      {name === 'chat' && <path {...p} d="M8 10h32a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H22l-9 7v-7H8a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2zM15 20h18M15 27h11" />}
      {name === 'grid' && <path {...p} d="M8 8h13v13H8zM27 8h13v13H27zM8 27h13v13H8zM27 27h13v13H27z" />}
      {name === 'gift' && <path {...p} d="M7 18h34v8H7zM10 26h28v16H10zM24 18v24M24 18c-5 0-10-2-9-7 1-4 7-3 9 7zm0 0c5 0 10-2 9-7-1-4-7-3-9 7z" />}
    </svg>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className="nav">
        <a href="#top" aria-label={BRAND}><Logo /></a>
        <nav>
          <a href="#top" className="on">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">Contact</a>
        </nav>
        <a className="ig" href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><Insta /></a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Premium Posters</p>
            <h1>MORE THAN<span>JUST A POSTER</span></h1>
            <p className="tag">Art. Passion. Lifestyle.</p>
            <a className="btn" href="#shop">Shop Now <Arrow /></a>
          </div>
          <div className="hero-img">
            <img src="/img/porsche-crest.jpg" alt="Framed Porsche GT3 RS poster" />
          </div>
        </section>

        <section id="shop" className="collection">
          <div className="head">
            <i /><div><p className="eyebrow">Our Collection</p><h2>POSTERS</h2></div><i />
            <a className="viewall" href={INSTAGRAM} target="_blank" rel="noreferrer">View All <Arrow /></a>
          </div>
          <div className="grid">
            {products.map((p) => (
              <article className="card" key={p.name}>
                <button className="frame" onClick={() => setOpen(p)} aria-label={`View ${p.name} larger`}>
                  <img src={`/img/${p.img}.jpg`} alt={`${p.name} poster`} loading="lazy" />
                </button>
                <h3>{p.name}</h3>
                <p className="price">{CURRENCY} {p.price}</p>
                <a className="btn small" href={ORDER} target="_blank" rel="noreferrer"><Insta /> Order on Instagram</a>
              </article>
            ))}
          </div>

          <ul className="features">
            {features.map((f) => (
              <li key={f.t}><Icon name={f.icon} /><span>{f.t}</span></li>
            ))}
          </ul>
        </section>

        <section id="about" className="cta">
          <Logo big />
          <hr />
          <div className="cta-text">
            <h2>Bring Your Walls to Life</h2>
            <p>Shop now and add a touch of passion to your space.</p>
          </div>
          <a className="btn" href={ORDER} target="_blank" rel="noreferrer">Order Now <Arrow /></a>
        </section>
      </main>

      <footer>
        <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><Insta /></a>
        <p>{BRAND} &nbsp;·&nbsp; Art &nbsp;·&nbsp; Passion &nbsp;·&nbsp; Lifestyle</p>
        <small>© {new Date().getFullYear()} {BRAND}</small>
      </footer>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.name} onClick={() => setOpen(null)}>
          <button className="close" aria-label="Close">×</button>
          <img src={`/img/${open.img}.jpg`} alt={open.name} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  )
}
