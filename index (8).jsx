import {NavLink,Link} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {useState} from 'react';
import {quantityOf} from '../../store/cartSlice';
import s from './Header.module.css';
export default function Header(){
 const count=useSelector(state=>quantityOf(state.cart.items));
 const [open,setOpen]=useState(false);
 const links=[['/','Main Page'],['/categories','Categories'],['/products','All products'],['/sales','All sales']];
 return <header className={s.header}><div className={'container '+s.inner}>
  <Link to="/" className={s.logo}><span className={s.leaf}>✳</span>greenhouse<span className={s.dot}>.</span></Link>
  <button className={s.menu} onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">☰</button>
  <nav className={open?s.open:''}>{links.map(([to,text])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setOpen(false)}>{text}</NavLink>)}</nav>
  <Link className={s.cart} to="/cart" aria-label={'Cart, '+count+' items'}><span>Cart</span><strong>{count}</strong></Link>
 </div></header>;
}
