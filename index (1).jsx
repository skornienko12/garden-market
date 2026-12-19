import {useEffect,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {useParams,Link} from 'react-router-dom';
import {loadProduct} from '../../store/catalogSlice';
import {add,priceOf,hasDiscount} from '../../store/cartSlice';
import {imageUrl} from '../../api';
import Status from '../../components/Status';
import Breadcrumb from '../../components/Breadcrumb';
import s from './ProductPage.module.css';
export default function ProductPage(){
 const {id}=useParams(),dispatch=useDispatch(),state=useSelector(store=>store.catalog.product);
 const [qty,setQty]=useState(1),[added,setAdded]=useState(false);
 useEffect(()=>{dispatch(loadProduct(id));setQty(1);setAdded(false);},[id,dispatch]);
 return <div className="container"><Breadcrumb items={[{label:'All products',to:'/products'},{label:state.data?.title||'Product'}]}/>
 <Status state={state} onRetry={()=>dispatch(loadProduct(id))}>{product=><div className={s.layout}><img className={s.image} src={imageUrl(product.image)} alt={product.title}/>
 <div className={s.info}><h1>{product.title}</h1><div className={s.price}><strong>${priceOf(product).toFixed(2)}</strong>{hasDiscount(product)&&<del>${Number(product.price).toFixed(2)}</del>}</div><div className={s.actions}><div className={s.counter}><button aria-label="Decrease quantity" disabled={qty<=1} onClick={()=>setQty(qty-1)}>−</button><span>{qty}</span><button aria-label="Increase quantity" disabled={qty>=99} onClick={()=>setQty(qty+1)}>+</button></div><button className="button" onClick={()=>{dispatch(add({product,quantity:qty}));setAdded(true);}}>Add to cart</button></div>{added&&<p className="success" role="status">Added to cart. <Link to="/cart">View cart →</Link></p>}<h2>Description</h2><p className={s.description}>{product.description}</p></div></div>}</Status></div>
}
