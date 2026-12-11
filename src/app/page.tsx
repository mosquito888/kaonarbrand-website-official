import Link from 'next/link';
import {ArrowDownRight,ArrowUpRight,Check,Heart,Store,Truck} from 'lucide-react';
import ProductGrid from '@/components/product-grid';
import {products,stores,shopUrl} from '@/lib/data';
export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-img" />
        <div className="hero-shade" />
        <div className="container hero-inner">
          <div className="hero-label">Autumn / Winter 2026 — Volume 03</div>
          <h1>EVERYDAY<br /><em>STATE OF</em><br />MIND.</h1>
          <p>Considered clothing for modern life. Independent labels, enduring forms, and pieces made to move with you.</p>
          <Link className="btn btn-lime" href="#products">VIEW NEW ARRIVALS <ArrowUpRight size={18} /></Link>
          <div className="hero-bottom"><span>01 / 03 — JAPANESE INFLUENCE</span><span>SCROLL TO DISCOVER ↓</span></div>
        </div>
      </section>

      <div className="benefits">
        <div className="container benefits-inner">
          <div><Check size={16} /> CURATED INDEPENDENT LABELS</div>
          <div><Truck size={16} /> DIRECT FROM THE MAKER</div>
          <div><Heart size={16} /> STYLE WITH A STORY</div>
        </div>
      </div>

      <section className="container intro">
        <div>
          <p className="eyebrow">The Mode Edit / Issue 03</p>
          <h2 className="display-heading">FORM, FUNCTION,<br /><span>AND FEELING.</span></h2>
        </div>
        <div>
          <p>A marketplace shaped around the ideas of Japanese daily wear and vintage Americana. Familiar, individual, and made for repetition.</p>
          <Link className="under-link" href="#products">EXPLORE THE EDIT <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="container editorial-grid">
        <Link className="editorial-card edit-one" href="#products">
          <div>
            <small>01 / DAILY UNIFORM</small>
            <h2>PURE<br />FORM.</h2>
            <span>CLOTHING <ArrowUpRight size={18} /></span>
          </div>
        </Link>
        <Link className="editorial-card edit-two" href="#products">
          <div>
            <small>02 / STREET STUDIES</small>
            <h2>NEW<br />CLASSICS.</h2>
            <span>STREETWEAR <ArrowUpRight size={18} /></span>
          </div>
        </Link>
      </section>

      <section className="container collection" id="products">
        <div className="section-row">
          <div>
            <p className="eyebrow">Current Selection / {products.length} Pieces</p>
            <h2 className="display-heading">THE <span>DISCOVERY EDIT.</span></h2>
          </div>
          <p>Fresh perspectives from independent studios.<br />Selected for everyday rotation.</p>
        </div>
        <ProductGrid items={products} />
        <p>Prices from Shopee as of 11 December 2026. Final prices may vary.</p>
        <a className="under-link" href={shopUrl} target="_blank" rel="noopener noreferrer">VIEW ALL PRODUCTS ON SHOPEE <ArrowUpRight size={17}/></a>
      </section>

      <section className="brand-story">
        <div className="story-photo" />
        <div className="story-copy">
          <p className="eyebrow">Mode Journal / Profile 08</p>
          <h2>OBJECTS<br />WITH<br /><em>INTENT.</em></h2>
          <p>Meet the independent makers shaping dress through restraint, utility, and close attention to the everyday.</p>
          <Link className="btn btn-lime" href="#brands">MEET THE LABELS <ArrowUpRight size={18} /></Link>
        </div>
      </section>

      <section className="container brands-section" id="brands">
        <div className="section-row">
          <div>
            <p className="eyebrow">The Independent Directory</p>
            <h2 className="display-heading">LABELS <span>TO KNOW.</span></h2>
          </div>
          <p>Distinct ideas from a community<br />of emerging creators.</p>
        </div>
        <div className="brand-grid">
          {stores.map((store) => (
            <Link className="brand-card" key={store.slug} href={`/shop/${store.slug}`}>
              <div className="brand-image">
                <img src={store.banner} alt={`${store.name} collection`} loading="lazy" />
              </div>
              <div className="brand-title">
                <div><small>INDEPENDENT LABEL</small><h3>{store.name}</h3></div>
                <ArrowUpRight size={21} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="seller-cta">
        <div className="container seller-cta-grid">
          <div>
            <p className="eyebrow">Mode for Creators</p>
            <h2>YOUR STORE.<br />YOUR <span>VISION.</span></h2>
            <p>Build an independent storefront, present a focused collection, and reach a community that values your point of view.</p>
            <Link className="btn btn-dark" href="/seller">OPEN SELLER CENTER <ArrowUpRight size={18} /></Link>
          </div>
          <div className="seller-art">
            <Store size={90} strokeWidth={1} />
            <strong>KAONARBRAND CREATOR / 001</strong>
            <div>余白</div>
          </div>
        </div>
      </section>
      <div className="container last-line">INDEPENDENT BY DESIGN <ArrowDownRight size={15} /></div>
    </main>
  );
}
