import {useEffect} from 'react';
import {useParams} from 'react-router-dom';
import {useSelector,useDispatch} from 'react-redux';
import {loadProducts,loadCategory} from '../../store/catalogSlice';
import Breadcrumb from '../../components/Breadcrumb';
import Status from '../../components/Status';
import ProductList from '../../components/ProductList';
import s from './CatalogPage.module.css';
export default function CatalogPage({sale=false}){
 const {id}=useParams(),dispatch=useDispatch();
 const state=useSelector(store=>id?store.catalog.category:store.catalog.products);
 useEffect(()=>{if(id)dispatch(loadCategory(id));},[id,dispatch]);
 const title=id?state.data?.category?.title||'Category':sale?'All sales':'All products';
 return <section className={'container '+s.page}><Breadcrumb items={id?[{label:'Categories',to:'/categories'},{label:title}]:[{label:title}]}/><h1 className="section-title">{title}</h1>
 <Status state={state} onRetry={()=>dispatch(id?loadCategory(id):loadProducts())}>{data=><ProductList key={id||String(sale)} products={id?data.data:data} onlySale={sale}/>}</Status></section>;
}
