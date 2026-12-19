export const API_URL = (import.meta.env?.VITE_API_URL || 'http://localhost:3333').replace(/\/$/,'');
export const imageUrl = path => path ? (path.startsWith('http') ? path : API_URL + '/' + path.replace(/^\//,'')) : '';
async function request(path, options) {
  const response = await fetch(API_URL + path, {...options, signal: AbortSignal.timeout(10000)});
  if(!response.ok) throw new Error('Server error: ' + response.status);
  const data = await response.json();
  if(data?.status === 'ERR') throw new Error(data.message || 'Request failed');
  return data;
}
export const api = {
  categories:()=>request('/categories/all'),
  products:()=>request('/products/all'),
  category:id=>request('/categories/'+encodeURIComponent(id)),
  product:async id=>(await request('/products/'+encodeURIComponent(id)))[0],
  sale:body=>request('/sale/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),
  order:body=>request('/order/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),
};
