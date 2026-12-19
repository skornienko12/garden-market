import {Link} from 'react-router-dom';
import s from './NotFoundPage.module.css';
export default function NotFoundPage(){return <div className={'container '+s.page}><h1>404</h1><p>Page not found.</p><Link className="button" to="/">Back to homepage</Link></div>}
