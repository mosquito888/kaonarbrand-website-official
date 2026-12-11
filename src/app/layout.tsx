import type {Metadata} from 'next';
import './globals.css';
import {CartProvider} from '@/components/cart-context';
import Header from '@/components/header';
import CartDrawer from '@/components/cart-drawer';
import Footer from '@/components/footer';
import {brandName,thaiBrandName} from '@/lib/data';
export const metadata:Metadata={title:`${thaiBrandName} — ${brandName}`,description:'A curated marketplace for independent Thai fashion labels and considered everyday wear.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><CartProvider><Header/>{children}<Footer/><CartDrawer/></CartProvider></body></html>}
