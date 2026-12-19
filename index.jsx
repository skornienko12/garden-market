import {Link} from 'react-router-dom';
import {useSelector,useDispatch} from 'react-redux';
import {loadCategories,loadProducts} from '../../store/catalogSlice';
import {hasDiscount} from '../../store/cartSlice';
import {imageUrl} from '../../api';
import Status from '../../components/Status';
import CategoryCard from '../../components/CategoryCard';
import ProductList from '../../components/ProductList';
import PromoForm from '../../components/PromoForm';
import s from './HomePage.module.css';
export default function HomePage(){
 const {categories,products}=useSelector(state=>state.catalog),dispatch=useDispatch();
 const heroImage=categories.data?.[0]?.image;
 return <div className="container">
  <section className={s.hero}><div className={s.heroCopy}><p className={s.kicker}>GROW SOMETHING GOOD</p><h1>Your garden.<br/>Your happy place.</h1><p>Discover plants, garden art and everything you need to bring your outdoor space to life.</p><Link className="button" to="/sales">Explore special offers →</Link></div>{heroImage&&<img className={s.heroImage} src={imageUrl(heroImage)} alt="Flowers in the garden"/>}</section>
  <section className="section"><div className={s.heading}><h2 className="section-title">Categories</h2><Link className="button-outline" to="/categories">All categories →</Link></div><Status state={categories} onRetry={()=>dispatch(loadCategories())}>{data=><div className={s.categories}>{data.slice(0,4).map(category=><CategoryCard key={category.id} category={category}/>)}</div>}</Status></section>
  <section className="section"><PromoForm/></section>
  <section className="section"><div className={s.heading}><h2 className="section-title">Sale</h2><Link className="button-outline" to="/sales">All sales →</Link></div><Status state={products} onRetry={()=>dispatch(loadProducts())}>{data=><ProductList products={data.filter(hasDiscount).slice(0,4)} showFilters={false}/>}</Status></section>
 </div>
}
