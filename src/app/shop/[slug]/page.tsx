import {notFound} from 'next/navigation';
import Link from 'next/link';
import {ArrowUpRight,Check,Instagram} from 'lucide-react';
import {getStore,products,stores} from '@/lib/data';
import ProductGrid from '@/components/product-grid';
export function generateStaticParams(){return stores.map(s=>({slug:s.slug}))}
export default async function Storefront({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const store=getStore(slug);
  if(!store)notFound();
  const listed=products.filter(p=>p.storeSlug===slug);
  return (
    <main>
      <section className="store-hero">
        <img src={store.banner} alt={`${store.name} campaign`} />
        <div className="store-hero-shade" />
        <div className="container store-hero-inner">
          <small>Independent Brand / Thailand — 2026</small>
          <h1>{store.name}</h1>
          <p>{store.thaiName}</p>
          <p>{store.tagline}</p>
        </div>
      </section>
      <div className="container store-stats">
        <span><Check size={16}/> SHOPEE STORE</span>
        <span>{listed.length} CURATED PIECES</span>
        <span>{store.followers} COMMUNITY</span>
      </div>
      <section className="container store-about">
        <div>
          <p className="eyebrow">Label Journal / About</p>
          <h2 className="display-heading">MADE TO <span>BE YOURS.</span></h2>
        </div>
        <div>
          <p>{store.description}</p>
          <span className="store-social"><Instagram size={17}/> INDEPENDENT LABEL</span>
        </div>
      </section>
      <section className="container collection store-collection">
        <div className="section-row">
          <div>
            <p className="eyebrow">Season Selection / {listed.length} Pieces</p>
            <h2 className="display-heading">THE <span>COLLECTION.</span></h2>
          </div>
          <Link href="/" className="under-link">BACK TO MARKETPLACE <ArrowUpRight size={17}/></Link>
        </div>
        <ProductGrid items={listed} filterable={true}/>
      </section>
    </main>
  );
}
