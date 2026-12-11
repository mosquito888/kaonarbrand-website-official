'use client';
import {createContext,useContext,useEffect,useMemo,useState} from 'react';
import {products} from '@/lib/data';
type CartContextType={items:Record<string,number>;add:(id:string)=>void;change:(id:string,n:number)=>void;remove:(id:string)=>void;clear:()=>void;open:boolean;setOpen:(b:boolean)=>void;count:number;total:number};
const Context=createContext<CartContextType|null>(null);
export function CartProvider({children}:{children:React.ReactNode}){
  const [items,setItems]=useState<Record<string,number>>({});
  const [open,setOpen]=useState(false);
  const [loaded,setLoaded]=useState(false);
  useEffect(()=>{try{const saved=localStorage.getItem('mode-cart-v1');if(saved){const value=JSON.parse(saved) as Record<string,number>;const valid=Object.fromEntries(Object.entries(value).filter(([id,qty])=>products.some(p=>p.id===id)&&Number.isInteger(qty)&&qty>0&&qty<1000));setItems(valid);}}catch{}setLoaded(true)},[]);
  useEffect(()=>{if(loaded)localStorage.setItem('mode-cart-v1',JSON.stringify(items))},[items,loaded]);
  const add=(id:string)=>{setItems(old=>({...old,[id]:(old[id]||0)+1}));setOpen(true)};
  const change=(id:string,n:number)=>setItems(old=>{const value=(old[id]||0)+n;const copy={...old};if(value<=0)delete copy[id];else copy[id]=Math.min(value,999);return copy});
  const remove=(id:string)=>setItems(old=>{const copy={...old};delete copy[id];return copy});
  const count=Object.values(items).reduce((a,b)=>a+b,0);
  const total=products.reduce((a,p)=>a+p.price*(items[p.id]||0),0);
  const value=useMemo(()=>({items,add,change,remove,clear:()=>setItems({}),open,setOpen,count,total}),[items,open,count,total]);
  return <Context.Provider value={value}>{children}</Context.Provider>
}
export function useCart(){const value=useContext(Context);if(!value)throw new Error('useCart requires CartProvider');return value}
