import {useMemo,useState} from 'react';
import {priceOf,hasDiscount} from '../../store/cartSlice';
import ProductCard from '../ProductCard';
import s from './ProductList.module.css';
export default function ProductList({products,showFilters=true,onlySale=false}){
 const [search,setSearch]=useState(''),[min,setMin]=useState(''),[max,setMax]=useState(''),[discount,setDiscount]=useState(false),[sort,setSort]=useState('default');
 const visible=useMemo(()=>{
  const list=products.filter(p=>p.title.toLowerCase().includes(search.toLowerCase())&&(!onlySale&&!discount||hasDiscount(p))&&(min===''||priceOf(p)>=Number(min))&&(max===''||priceOf(p)<=Number(max)));
  if(sort==='asc')list.sort((a,b)=>priceOf(a)-priceOf(b));if(sort==='desc')list.sort((a,b)=>priceOf(b)-priceOf(a));if(sort==='name')list.sort((a,b)=>a.title.localeCompare(b.title));return list;
 },[products,search,min,max,discount,sort,onlySale]);
 return <>{showFilters&&<div className={s.filters}><label>Search<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Product name"/></label>
 <label>From $<input type="number" min="0" value={min} onChange={e=>setMin(e.target.value)} placeholder="0"/></label>
 <label>To $<input type="number" min="0" value={max} onChange={e=>setMax(e.target.value)} placeholder="Any"/></label>
 {!onlySale&&<label className={s.check}><input type="checkbox" checked={discount} onChange={e=>setDiscount(e.target.checked)}/> Discounted</label>}
 <label>Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Default</option><option value="asc">Price: low to high</option><option value="desc">Price: high to low</option><option value="name">Name</option></select></label></div>}
 {showFilters&&<p className={s.count}>{visible.length} products</p>}{visible.length?<div className={s.grid}>{visible.map(product=><ProductCard key={product.id} product={product}/>)}</div>:<p className={s.empty}>No products match your filters.</p>}</>
}
