'use client';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {Menu,X,ArrowUpRight} from 'lucide-react';
import {brandName} from '@/lib/data';
export default function Header(){
  const [menu,setMenu]=useState(false);
  const pathname=usePathname();
  const nav=[
    {href:'/',label:'Discover'},
    {href:'/#products',label:'New Arrivals'},
    {href:'/#brand',label:'Our Story'},
    {href:'/#brands',label:'Brands'},
    {href:'/shop/kaonarbrand',label:'Journal'},
    {href:'/seller',label:'For Sellers'}
  ];
  return <>
    <div className="announcement">THAILAND — NEW SEASON EDIT <ArrowUpRight size={12}/></div>
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="logo" aria-label={`${brandName} home`} onClick={()=>setMenu(false)}>
          <Image src="/kaonarbrand-logo.png" alt={brandName} width={1009} height={445}/>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(n=><Link className={pathname===n.href?'active':''} key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <div className="nav-actions">
          <Link className="seller-link" href="/seller">SELL ON {brandName} <ArrowUpRight size={14}/></Link>

          <button className="icon-btn menu-btn" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>
            {menu?<X size={22}/>:<Menu size={22}/>}
          </button>
        </div>
      </div>
      {menu&&<nav className="mobile-nav" aria-label="Mobile navigation">
        {nav.map(n=><Link key={n.href} href={n.href} onClick={()=>setMenu(false)}>{n.label} <ArrowUpRight size={16}/></Link>)}
      </nav>}
    </header>
  </>
}
