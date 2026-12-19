import {useEffect} from 'react';
import {Routes,Route,useLocation} from 'react-router-dom';
import {useDispatch} from 'react-redux';
import {loadCategories,loadProducts} from './store/catalogSlice';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoriesPage from './pages/CategoriesPage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import NotFoundPage from './pages/NotFoundPage';
export default function App(){
 const dispatch=useDispatch(),location=useLocation();
 useEffect(()=>{dispatch(loadCategories());dispatch(loadProducts());},[dispatch]);
 useEffect(()=>{window.scrollTo(0,0);},[location.pathname]);
 return <><Header/><main><Routes>
  <Route path="/" element={<HomePage/>}/><Route path="/categories" element={<CategoriesPage/>}/>
  <Route path="/products" element={<CatalogPage/>}/><Route path="/categories/:id" element={<CatalogPage/>}/>
  <Route path="/sales" element={<CatalogPage sale/>}/><Route path="/products/:id" element={<ProductPage/>}/>
  <Route path="/cart" element={<CartPage/>}/><Route path="*" element={<NotFoundPage/>}/>
 </Routes></main><Footer/></>;
}
