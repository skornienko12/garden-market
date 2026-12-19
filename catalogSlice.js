import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import {api} from '../api/index.js';
export const loadCategories=createAsyncThunk('catalog/categories',()=>api.categories());
export const loadProducts=createAsyncThunk('catalog/products',()=>api.products());
export const loadCategory=createAsyncThunk('catalog/category',id=>api.category(id));
export const loadProduct=createAsyncThunk('catalog/product',id=>api.product(id));
const initial=()=>({data:null,status:'idle',error:null,requestId:null});
const slice=createSlice({name:'catalog',initialState:{categories:initial(),products:initial(),category:initial(),product:initial()},reducers:{},extraReducers:builder=>{
 for(const [key,thunk] of Object.entries({categories:loadCategories,products:loadProducts,category:loadCategory,product:loadProduct})){
  builder.addCase(thunk.pending,(state,action)=>{state[key]={data:null,status:'loading',error:null,requestId:action.meta.requestId};});
  builder.addCase(thunk.fulfilled,(state,action)=>{if(state[key].requestId===action.meta.requestId)state[key]={...state[key],data:action.payload,status:'success'};});
  builder.addCase(thunk.rejected,(state,action)=>{if(state[key].requestId===action.meta.requestId)state[key]={...state[key],status:'error',error:action.error.message};});
 }
}});
export default slice.reducer;
