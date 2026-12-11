import Link from 'next/link';
import {ArrowRight,ArrowUpRight,BarChart3,Check,LayoutDashboard,Package,ShoppingBag,Store,TrendingUp} from 'lucide-react';
import {brandName,thaiBrandName} from '@/lib/data';
const metrics=[{label:'TOTAL REVENUE',value:'฿128,450',change:'+12.8%',Icon:TrendingUp},{label:'TOTAL ORDERS',value:'248',change:'+8.2%',Icon:ShoppingBag},{label:'ACTIVE PRODUCTS',value:'36',change:'ACTIVE',Icon:Package},{label:'STORE VISITS',value:'12.4K',change:'+24.1%',Icon:BarChart3}];
const orders=[{id:'#MD-2401',customer:'Nattaya S.',item:'Essential Boxy Tee',price:'฿790',status:'Completed'},{id:'#MD-2402',customer:'Krit P.',item:'Relaxed Cotton Shirt',price:'฿1,290',status:'Processing'},{id:'#MD-2403',customer:'Panita W.',item:'Retro Runner Sneakers',price:'฿3,290',status:'Shipped'},{id:'#MD-2404',customer:'Pongsakorn T.',item:'Minimal Shoulder Bag',price:'฿1,590',status:'Completed'}];
export default function Seller() {
  return (
    <main className="seller-page">
      <div className="container">
        <div className="seller-intro">
          <div>
            <p className="eyebrow">Seller Center / Overview</p>
            <h1>GOOD MORNING,<br/><span>STUDIO 01.</span></h1>
            <p>Here&apos;s what&apos;s happening with your store. All figures are demo data.</p>
          </div>
          <Link className="btn btn-dark" href="/shop/kaonarbrand"><Store size={17}/> VIEW STOREFRONT <ArrowUpRight size={17}/></Link>
        </div>
        <div className="store-banner">
          <div><small>{brandName} / STOREFRONT</small><b>{thaiBrandName} — kaonarbrand.local</b></div>
          <Check size={24}/>
        </div>
        <div className="metric-grid">
          {metrics.map(({label,value,change,Icon})=><div className="metric" key={label}><div><small>{label}</small><Icon size={20}/></div><b>{value}</b><span>{change}</span></div>)}
        </div>
        <div className="dashboard-grid">
          <section className="panel">
            <div className="panel-head"><div><p className="eyebrow">Store Performance</p><h2>SALES OVERVIEW</h2></div><span>LAST 7 DAYS</span></div>
            <div className="chart"><div className="chart-bars">{[42,58,47,72,62,86,100].map((height,i)=><div className="chart-group" key={i}><div className="chart-track"><div style={{height:`${height}%`}}/></div><small>{['MON','TUE','WED','THU','FRI','SAT','SUN'][i]}</small></div>)}</div></div>
          </section>
          <section className="panel">
            <div className="panel-head"><div><p className="eyebrow">Business Health</p><h2>YOUR STORE</h2></div><LayoutDashboard size={21}/></div>
            <div className="goal"><div><span>Monthly Goal</span><b>85%</b></div><div className="goal-track"><div/></div><p>You&apos;re making strong progress this month.</p></div>
            <div className="stat-line"><span>Average Order Value</span><b>฿1,340</b></div>
            <div className="stat-line"><span>Conversion Rate</span><b>3.8%</b></div>
            <div className="stat-line"><span>Store Status</span><strong>ACTIVE</strong></div>
          </section>
        </div>
        <section className="panel orders">
          <div className="panel-head"><div><p className="eyebrow">Latest Activity</p><h2>RECENT ORDERS</h2></div><span>DEMO DATA</span></div>
          <div className="table-scroll">
            <table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>PRODUCT</th><th>TOTAL</th><th>STATUS</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td><b>{o.id}</b></td><td>{o.customer}</td><td>{o.item}</td><td>{o.price}</td><td><span className={`status ${o.status.toLowerCase()}`}>{o.status}</span></td></tr>)}</tbody></table>
          </div>
        </section>
        <div className="seller-next">
          <div><p className="eyebrow">Next Season</p><h2>BUILD BEYOND THE MOCKUP.</h2><p>Authentication, inventory, payments, and real seller onboarding are the next layer.</p></div>
          <Link href="/" className="btn btn-outline">BACK TO MARKETPLACE <ArrowRight size={18}/></Link>
        </div>
      </div>
    </main>
  );
}
