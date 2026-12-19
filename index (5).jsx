import {useState} from 'react';
import {useSelector,useDispatch} from 'react-redux';
import {Link} from 'react-router-dom';
import {useForm} from 'react-hook-form';
import {increment,decrement,remove,clear,totalOf,priceOf,quantityOf} from '../../store/cartSlice';
import {api,imageUrl} from '../../api';
import Breadcrumb from '../../components/Breadcrumb';
import s from './CartPage.module.css';
export default function CartPage(){
 const items=useSelector(state=>state.cart.items),dispatch=useDispatch();
 const {register,handleSubmit,reset,formState:{errors,isSubmitting}}=useForm();
 const [status,setStatus]=useState(null);
 async function submit(data){setStatus(null);try{
 const result=await api.order({...data,items:items.map(x=>({id:x.product.id,quantity:x.quantity,price:priceOf(x.product)})),total:totalOf(items)});
 if(result.status!=='OK')throw new Error('Request rejected');dispatch(clear());reset();setStatus({ok:true,message:'Demo order submitted successfully.'});
 }catch(e){setStatus({ok:false,message:e.message});}}
 return <section className="container"><Breadcrumb items={[{label:'Shopping cart'}]}/><div className={s.heading}><h1 className="section-title">Shopping cart</h1><Link className="button-outline" to="/products">Continue shopping →</Link></div>
 {status&&<p role="status" className={status.ok?'success':'error'}>{status.message}</p>}
 {!items.length?<div className={s.empty}><h2>Your cart is empty</h2><Link className="button" to="/products">Explore products</Link></div>:<div className={s.layout}><div className={s.items}>
 {items.map(({product,quantity})=><article key={product.id} className={s.row}><Link to={'/products/'+product.id}><img src={imageUrl(product.image)} alt={product.title}/></Link><div className={s.details}><Link to={'/products/'+product.id}><strong>{product.title}</strong></Link><div className={s.controls}><button aria-label={'Decrease '+product.title} onClick={()=>dispatch(decrement(product.id))}>−</button><span>{quantity}</span><button aria-label={'Increase '+product.title} onClick={()=>dispatch(increment(product.id))}>+</button></div><span className={s.total}>${(priceOf(product)*quantity).toFixed(2)}</span></div><button className={s.remove} aria-label={'Remove '+product.title} onClick={()=>dispatch(remove(product.id))}>×</button></article>)}</div>
 <aside className={s.summary}><h2>Order details</h2><p className="muted">{quantityOf(items)} items</p><div className={s.totalLine}><span>Total</span><strong>${totalOf(items).toFixed(2)}</strong></div><form onSubmit={handleSubmit(submit)} noValidate>
 <label>Name<input {...register('name',{required:'Name required',minLength:{value:2,message:'Minimum 2 characters'}})}/></label>{errors.name&&<small>{errors.name.message}</small>}
 <label>Phone<input type="tel" {...register('phone',{required:'Phone required',pattern:{value:/^[+0-9 ()-]{7,20}$/,message:'Invalid phone'}})}/></label>{errors.phone&&<small>{errors.phone.message}</small>}
 <label>Email<input type="email" {...register('email',{required:'Email required',pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:'Invalid email'}})}/></label>{errors.email&&<small>{errors.email.message}</small>}
 <button disabled={isSubmitting} className="button">{isSubmitting?'Submitting…':'Submit demo order'}</button><p className="muted">No payment is processed.</p></form></aside></div>}
 </section>
}
