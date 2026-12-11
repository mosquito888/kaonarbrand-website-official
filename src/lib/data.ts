export type Category = 'All' | 'Monk Quarters' | 'Tuidui' | 'Baby Tee' | 'Jersey';
export type Store = { slug: string; name: string; thaiName: string; tagline: string; description: string; banner: string; color: string; followers: string };
export type Product = { id: string; name: string; storeSlug: string; category: Exclude<Category,'All'>; price: number; compareAt?: number; photo: string; tag?: string; color: string; shopeeUrl: string };
export const brandName = 'KAONARBRAND';
export const thaiBrandName = 'ก้าวหน้าแบรนด์';
export const shopUrl = 'https://shopee.co.th/kaonarbrand';
export const stores: Store[] = [
  {
    "slug": "kaonarbrand",
    "name": brandName,
    "thaiName": thaiBrandName,
    "tagline": "KAONARBRAND COLLECTIONS",
    "description": "Explore Tuidui, Baby Tee, Monk Quarters and Jersey collections from ก้าวหน้าแบรนด์ (KAONARBRAND) on Shopee.",
    "banner": "https://down-th.img.susercontent.com/file/th-11134207-81ztj-mu1j0dz8jc3n8d",
    "color": "#f2efe8",
    "followers": "86"
  }
];
export const products: Product[] = [
  {
    "id": "47572532005",
    "name": "T-Shirt – Monk Quarters",
    "storeSlug": "kaonarbrand",
    "category": "Monk Quarters",
    "price": 356,
    "photo": "https://down-th.img.susercontent.com/file/th-11134207-81ztg-mw6ltbu77oqt22",
    "color": "Black",
    "shopeeUrl": "https://shopee.co.th/product/1873436721/47572532005"
  },
  {
    "id": "53418855271",
    "name": "T-Shirt – Dark Navy",
    "storeSlug": "kaonarbrand",
    "category": "Tuidui",
    "price": 212,
    "photo": "https://down-th.img.susercontent.com/file/th-11134207-81ztj-mu1j0dz8jc3n8d",
    "color": "Dark Navy",
    "shopeeUrl": "https://shopee.co.th/product/1873436721/53418855271"
  },
  {
    "id": "45415282023",
    "name": "Baby Tee – Nude Pink",
    "storeSlug": "kaonarbrand",
    "category": "Baby Tee",
    "price": 111,
    "photo": "https://down-th.img.susercontent.com/file/th-11134207-81ztq-mrd3o2zxt4as81",
    "color": "Nude Pink",
    "shopeeUrl": "https://shopee.co.th/product/1873436721/45415282023"
  },
  {
    "id": "52268577559",
    "name": "Football Jersey – Formula 1",
    "storeSlug": "kaonarbrand",
    "category": "Jersey",
    "price": 312,
    "photo": "https://down-th.img.susercontent.com/file/th-11134201-81ztg-mtpfrem6esxx86",
    "color": "Blue",
    "shopeeUrl": "https://shopee.co.th/product/1873436721/52268577559"
  },
  {
    "id": "50268849309",
    "name": "T-Shirt – Bronze Olive",
    "storeSlug": "kaonarbrand",
    "category": "Tuidui",
    "price": 212,
    "photo": "https://down-th.img.susercontent.com/file/th-11134207-81ztl-mu1j1r6qry8489",
    "color": "Bronze Olive",
    "shopeeUrl": "https://shopee.co.th/product/1873436721/50268849309"
  },
  {
    "id": "55868855339",
    "name": "T-Shirt – Mustard",
    "storeSlug": "kaonarbrand",
    "category": "Tuidui",
    "price": 212,
    "photo": "https://down-th.img.susercontent.com/file/th-11134207-81zto-mu1j1d7sjhmq77",
    "color": "Mustard",
    "shopeeUrl": "https://shopee.co.th/product/1873436721/55868855339"
  },
  {
    "id": "52965259867",
    "name": "Baby Tee – Beige",
    "storeSlug": "kaonarbrand",
    "category": "Baby Tee",
    "price": 111,
    "photo": "https://down-th.img.susercontent.com/file/th-11134207-81ztm-mrd3j7bypv5z21",
    "color": "Beige",
    "shopeeUrl": "https://shopee.co.th/product/1873436721/52965259867"
  },
  {
    "id": "42233184970",
    "name": "Baby Tee – Light Blue",
    "storeSlug": "kaonarbrand",
    "category": "Baby Tee",
    "price": 111,
    "photo": "https://down-th.img.susercontent.com/file/th-11134207-81zte-mrd3tf7quwwc50",
    "color": "Light Blue",
    "shopeeUrl": "https://shopee.co.th/product/1873436721/42233184970"
  }
];
export const categories: Category[] = ['All','Monk Quarters','Tuidui','Baby Tee','Jersey'];
export const thb = (value:number) => new Intl.NumberFormat('th-TH',{style:'currency',currency:'THB',maximumFractionDigits:0}).format(value);
export const getStore = (slug:string) => stores.find(s=>s.slug===slug);
