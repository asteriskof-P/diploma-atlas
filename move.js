const link=document.getElementById('site');
const dest=new URL(link.href);
const params=new URLSearchParams(location.search);
for(const key of ['view','id','topic','with','q','areas']){
 if(params.has(key))dest.searchParams.set(key,params.get(key));
}
link.href=dest.href;
location.replace(link.href);
