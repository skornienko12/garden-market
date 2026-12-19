import {configureStore} from '@reduxjs/toolkit';
import cart from './cartSlice';
import catalog from './catalogSlice';
export const store=configureStore({reducer:{cart,catalog}});
store.subscribe(()=>{try{localStorage.setItem('garden-cart',JSON.stringify(store.getState().cart.items));}catch{/* optional storage */}});
