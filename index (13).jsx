import {Link} from 'react-router-dom';
import {imageUrl} from '../../api';
import s from './CategoryCard.module.css';
export default function CategoryCard({category}){return <Link className={s.card} to={'/categories/'+category.id}><img src={imageUrl(category.image)} alt={category.title} loading="lazy"/><div><strong>{category.title}</strong><span>→</span></div></Link>}
