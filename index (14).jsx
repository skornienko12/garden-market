import {Link} from 'react-router-dom';
import s from './Footer.module.css';
export default function Footer(){return <footer className={s.footer}><div className="container"><div className={s.top}><div><h2>greenhouse.</h2><p>Make room for nature.</p></div><div><h3>Shop</h3><Link to="/categories">Categories</Link><Link to="/products">All products</Link><Link to="/sales">Sale</Link></div><div><h3>Project</h3><p>Garden supplies · educational store</p><p>Demo orders only; no real payments.</p></div></div><div className={s.bottom}>© 2026 Greenhouse · React practice project</div></div></footer>}
