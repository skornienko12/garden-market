import {createSlice} from '@reduxjs/toolkit';
export const priceOf = product => product.discont_price != null && Number(product.discont_price) < Number(product.price) ? Number(product.discont_price) : Number(product.price);
export const hasDiscount = product => priceOf(product) < Number(product.price);
export const totalOf = items => items.reduce((sum,item)=>sum+priceOf(item.product)*item.quantity,0);
export const quantityOf = items => items.reduce((sum,item)=>sum+item.quantity,0);
function loadCart() {
  try {
    const data=JSON.parse(globalThis.localStorage?.getItem('garden-cart') || '[]');
    return Array.isArray(data)?data.filter(x=>x.product&&Number.isInteger(x.quantity)&&x.quantity>0):[];
  } catch {return [];}
}
const cartSlice=createSlice({
 name:'cart',initialState:{items:loadCart()},reducers:{
  add(state,{payload:{product,quantity=1}}){
   if(!Number.isInteger(quantity)||quantity<1)return;
   const item=state.items.find(i=>i.product.id===product.id);
   if(item)item.quantity=Math.min(99,item.quantity+quantity);
   else state.items.push({product,quantity:Math.min(99,quantity)});
  },
  increment(state,{payload:id}){const item=state.items.find(i=>i.product.id===id);if(item)item.quantity=Math.min(99,item.quantity+1);},
  decrement(state,{payload:id}){const item=state.items.find(i=>i.product.id===id);if(item&&item.quantity>1)item.quantity--;else state.items=state.items.filter(i=>i.product.id!==id);},
  remove(state,{payload:id}){state.items=state.items.filter(i=>i.product.id!==id);},
  clear(state){state.items=[];}
 }
});
export const {add,increment,decrement,remove,clear}=cartSlice.actions;
export default cartSlice.reducer;
