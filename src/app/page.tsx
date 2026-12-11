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

      <section className="brand-story" id="brand">
        <div className="story-hero">
          <div className="story-photo" />
          <div className="story-shade" />
          <div className="story-copy">
            <p className="eyebrow">KAONARBRAND / OUR STORY</p>
            <h2>A PASSION FOR STYLE,<br /><em>A VISION OF OUR OWN.</em></h2>
          </div>
        </div>
        <article className="story-article">
          <p className="story-lead">Every brand has a story, and ours began with something simple — a genuine love for fashion and the freedom of expressing ourselves through the way we dress.</p>
          <p>For our founder, clothing has always been more than just something to wear. It is a way to express personality, reflect individuality, and communicate a sense of identity without saying a word. The excitement of putting together an outfit, discovering new styles, and finding the right pieces has always been part of everyday life.</p>
          <p>With a natural attraction to streetwear and an appreciation for minimal aesthetics, our personal style has always existed somewhere between the two. We are drawn to the character and attitude of street culture, while finding beauty in simplicity, clean silhouettes, and understated details.</p>
          <p>Over the years, we have explored and experienced various clothing brands, discovering different approaches to design, materials, fits, and quality. Each experience has shaped our perspective on fashion and helped us understand what we truly look for in the clothes we wear.</p>
          <p>And somewhere along that journey, a thought began to grow.</p>
          <p>What if we could create something of our own? Something that reflects our personal taste, our lifestyle, and the way we see fashion.</p>
          <p>That idea became the beginning of our brand.</p>

          <section className="story-chapter">
            <h3>OUR APPROACH TO FASHION</h3>
            <p>We believe that great clothing doesn&apos;t always have to be complicated. Sometimes, the simplest pieces are the ones that make the strongest impression.</p>
            <p>Our design direction is built around the balance between streetwear and minimalism — combining everyday functionality with a distinctive sense of style. We focus on clean designs, thoughtful details, comfortable fits, and pieces that can easily become part of your everyday wardrobe.</p>
            <p>Rather than following every passing trend, we want to create clothing that feels relevant beyond a single season. Pieces that are easy to wear, easy to style, and versatile enough to fit different personalities and lifestyles.</p>
            <p>For us, fashion is not about wearing something just because it is popular. It is about finding what feels right for you and making it your own.</p>
          </section>

          <section className="story-chapter">
            <h3>QUALITY SHOULD BE ACCESSIBLE</h3>
            <p>One thing we have always believed in is that good quality should not be limited to a high price.</p>
            <p>Throughout our journey of exploring different brands, we came to appreciate the importance of materials, construction, fit, and the little details that make a difference. These are the things we want to bring into our own collections.</p>
            <p>Our goal is to create products that offer a balance of quality, design, and accessibility. We pay attention to what goes into each piece while keeping our pricing reasonable, so that good design and quality clothing can be enjoyed by more people.</p>
            <p>We are not here to make fashion feel exclusive. We want to make it more accessible without compromising what matters.</p>
          </section>

          <section className="story-chapter">
            <h3>MADE FOR THE EVERYDAY</h3>
            <p>At the end of the day, we create what we genuinely love to wear.</p>
            <p>Our brand is for those who appreciate simplicity but still want to stand out. For those who enjoy streetwear but prefer a cleaner, more understated approach. And for anyone who believes that personal style should be effortless, comfortable, and true to who they are.</p>
            <p>This is more than just a clothing brand. It is an ongoing expression of our passion for fashion, our personal perspective, and our desire to create something meaningful.</p>
            <p>A brand built from personal taste, shaped by experience, and driven by the belief that great style should be for everyone.</p>
            <p className="story-ending">This is our story. And this is only the beginning.</p>
          </section>
        </article>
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
