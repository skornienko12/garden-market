import {useForm} from 'react-hook-form';
import {useState} from 'react';
import {api} from '../../api';
import s from './PromoForm.module.css';
export default function PromoForm(){
 const {register,handleSubmit,reset,formState:{errors,isSubmitting}}=useForm();
 const [status,setStatus]=useState(null);
 async function submit(data){setStatus(null);try{const result=await api.sale(data);if(result.status!=='OK')throw new Error('Request rejected');setStatus({ok:true,message:'Your coupon request has been received.'});reset();}catch(e){setStatus({ok:false,message:e.message});}}
 return <section className={s.panel}><div><p>Welcome offer</p><h2>5% off your first order</h2><p>Send a request using the form. Demo only.</p></div><form onSubmit={handleSubmit(submit)} noValidate>
 <input aria-label="Name" placeholder="Name" {...register('name',{required:'Enter your name',minLength:{value:2,message:'At least 2 characters'}})}/>{errors.name&&<small>{errors.name.message}</small>}
 <input aria-label="Phone" placeholder="Phone" type="tel" {...register('phone',{required:'Enter phone',pattern:{value:/^[+0-9 ()-]{7,20}$/,message:'Enter a valid phone'}})}/>{errors.phone&&<small>{errors.phone.message}</small>}
 <input aria-label="Email" placeholder="Email" type="email" {...register('email',{required:'Enter email',pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:'Enter a valid email'}})}/>{errors.email&&<small>{errors.email.message}</small>}
 <button disabled={isSubmitting}>{isSubmitting?'Sending…':'Get a discount'}</button>{status&&<p role="status" className={status.ok?s.ok:s.bad}>{status.message}</p>}
 </form></section>
}
