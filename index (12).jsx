import {Link} from 'react-router-dom';
import {useDispatch,useSelector} from 'react-redux';
import {imageUrl} from '../../api';
import {add,priceOf,hasDiscount} from '../../store/cartSlice';
import s from './ProductCard.module.css';
export default function ProductCard({product}){
 const dispatch=useDispatch(),inCart=useSelector(state=>state.cart.items.some(x=>x.product.id===product.id));
 const discount=hasDiscount(product),price=priceOf(product);
 return <article className={s.card}>
  <Link to={'/products/'+product.id} className={s.image}><img src={imageUrl(product.image)} alt={product.title} loading="lazy"/>{discount&&<span className={s.sale}>−{Math.round(100*(1-price/Number(product.price)))}%</span>}</Link>
  <div className={s.body}><Link className={s.title} to={'/products/'+product.id}>{product.title}</Link><div className={s.prices}><strong>${price.toFixed(2)}</strong>{discount&&<del>${Number(product.price).toFixed(2)}</del>}</div>
  <button className="button" onClick={()=>dispatch(add({product}))}>{inCart?'Add another':'Add to cart'}</button></div>
 </article>
}
