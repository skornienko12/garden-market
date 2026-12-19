import {useDispatch,useSelector} from 'react-redux';
import {loadCategories} from '../../store/catalogSlice';
import Status from '../../components/Status';
import Breadcrumb from '../../components/Breadcrumb';
import CategoryCard from '../../components/CategoryCard';
import s from './CategoriesPage.module.css';
export default function CategoriesPage(){const data=useSelector(state=>state.catalog.categories),dispatch=useDispatch();return <div className="container"><Breadcrumb items={[{label:'Categories'}]}/><h1 className="section-title">Categories</h1><Status state={data} onRetry={()=>dispatch(loadCategories())}>{list=><div className={s.grid}>{list.map(category=><CategoryCard key={category.id} category={category}/>)}</div>}</Status></div>}
