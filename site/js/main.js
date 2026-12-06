{
  const year=document.getElementById('y');
  if(year)year.textContent=new Date().getFullYear();

  const copy=document.getElementById('copy');
  if(copy){
    const out=document.getElementById('copied');
    copy.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText('contact@veronicarato.com');if(out)out.textContent='Adresse copiée.'}
      catch(e){if(out)out.textContent='Copie impossible ici, sélectionnez l’adresse à la main.'}
    });
  }

  const filter=document.getElementById('filter');
  if(filter){
    const items=document.querySelectorAll('#article-list [data-theme]');
    const buttons=[...filter.querySelectorAll('button[data-theme]')];
    buttons.forEach(b=>b.addEventListener('click',()=>{
      buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));
      const t=b.dataset.theme;
      items.forEach(i=>{i.hidden=t!=='all'&&i.dataset.theme!==t});
    }));
  }
}
