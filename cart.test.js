import test from 'node:test';
import assert from 'node:assert/strict';
import reducer,{add,increment,decrement,remove,clear,priceOf,totalOf,quantityOf,hasDiscount} from '../src/store/cartSlice.js';
const p={id:1,title:'Example',price:50,discont_price:30};
test('discount and final price',()=>{
 assert.equal(priceOf(p),30);assert.equal(hasDiscount(p),true);assert.equal(priceOf({...p,discont_price:null}),50);
});
test('cart quantity and totals',()=>{
 let state=reducer({items:[]},add({product:p,quantity:2}));
 state=reducer(state,increment(1));assert.equal(quantityOf(state.items),3);assert.equal(totalOf(state.items),90);
 state=reducer(state,decrement(1));assert.equal(totalOf(state.items),60);
 state=reducer(state,remove(1));assert.equal(state.items.length,0);
 state=reducer(state,add({product:p}));state=reducer(state,clear());assert.equal(state.items.length,0);
});
