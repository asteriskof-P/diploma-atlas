(()=>{
 const guide=document.getElementById('appGuide'),install=document.getElementById('install'),status=document.getElementById('ready');
 if(guide)guide.onclick=()=>location.assign('./guide.html');
 if(install)window.addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();install.hidden=false;install.onclick=async()=>{install.hidden=true;await ev.prompt()}});
 document.addEventListener('click',async ev=>{
  const el=ev.target.closest('[data-share]');if(!el)return;
  const url=new URL('./',location.href);url.searchParams.set('view','work');url.searchParams.set('id',el.dataset.share);
  try{await navigator.clipboard.writeText(url.href);el.textContent='링크 복사 완료';setTimeout(()=>el.textContent='작품 링크 복사',2200)}
  catch{window.prompt('작품 주소를 복사하세요',url.href)}
 });
 const report=s=>{if(status)status.textContent=s};
 if('serviceWorker' in navigator){
  const timeout=setTimeout(()=>report('오프라인 저장을 확인할 수 없습니다. 연결 상태를 확인해 주세요.'),20000);
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{clearTimeout(timeout);report('이 브라우저에서 지도와 검색을 오프라인으로 사용할 수 있습니다.')}).catch(()=>{clearTimeout(timeout);report('현재 브라우저에서는 온라인으로 이용해 주세요.')})
 }else report('현재 브라우저에서는 온라인으로 이용해 주세요.')
})();