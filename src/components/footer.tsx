import Link from 'next/link';
import {brandName,thaiBrandName} from '@/lib/data';
export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <Link href="/" className="footer-logo">{brandName}</Link>
            <p>{thaiBrandName}<br />Independent fashion.</p>
          </div>
          <div className="footer-columns">
            <div><strong>EXPLORE</strong><Link href="/#products">New Arrivals</Link><Link href="/#brands">Independent Labels</Link></div>
            <div><strong>FOR MAKERS</strong><Link href="/seller">Seller Center</Link><Link href="/shop/kaonarbrand">Storefront Preview</Link></div>
            <div><strong>ABOUT</strong><span>Thailand</span><span>Concept 2026</span></div>
          </div>
        </div>
        <div className="footer-line">
          <span>© 2026 {brandName}. DEMO PROJECT.</span>
          <span>SELECTED OBJECTS / DAILY LIFE</span>
        </div>
      </div>
    </footer>
  );
}
