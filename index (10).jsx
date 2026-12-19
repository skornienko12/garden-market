import {Link} from 'react-router-dom';
import s from './Breadcrumb.module.css';
export default function Breadcrumb({items=[]}){return <nav aria-label="Breadcrumb" className={s.nav}><Link to="/">Home</Link>{items.map((item,i)=><span key={i}> / {item.to?<Link to={item.to}>{item.label}</Link>:<strong>{item.label}</strong>}</span>)}</nav>}
