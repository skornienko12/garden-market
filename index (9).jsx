import s from './Status.module.css';
export default function Status({state,onRetry,children}){
 if(state.status==='idle'||state.status==='loading')return <p className={s.loading} role="status">Loading…</p>;
 if(state.status==='error')return <div className={s.error} role="alert"><p>{state.error || 'Could not load data'}. Check that the backend is running on port 3333.</p>{onRetry&&<button className="button-outline" onClick={onRetry}>Try again</button>}</div>;
 return children(state.data);
}
